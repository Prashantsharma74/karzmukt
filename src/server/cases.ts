import { existsSync, readFileSync } from "fs";
import path from "path";
import type { DatabaseSync } from "node:sqlite";
import { getDb } from "@/server/db";
import type { CaseSource, CaseStatus, DebtCase, Language, LoanKind, TimelineEvent } from "@/lib/types";
import { statusMeta } from "@/lib/types";
import type { CaseInput } from "@/lib/validate";
import { freshCase } from "@/lib/validate";

interface CaseRow {
  id: string;
  source: CaseSource;
  created_at: string;
  updated_at: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  language: Language;
  loan_kind: LoanKind;
  lender: string;
  loan_amount: number;
  card_amount: number;
  missed_payments: number;
  missed_count: number;
  harassment: number;
  legal_notice: number;
  cheque_bounce: number;
  monthly_income: number;
  note: string;
  consent: number;
  status: CaseStatus;
  client_update: string;
  internal_note: string;
}

interface EventRow {
  case_id: string;
  at: string;
  status: CaseStatus;
  title: string;
  detail: string;
}

let queue: Promise<unknown> = Promise.resolve();
let seeded = false;

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function daysAgo(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

function bit(value: boolean) {
  return value ? 1 : 0;
}

function sampleCase(): DebtCase {
  return {
    id: "KM-DEMO",
    source: "eligibility",
    createdAt: daysAgo(6),
    updatedAt: daysAgo(1),
    name: "Sample Case",
    phone: "9876543210",
    email: "",
    city: "Lucknow",
    language: "hi",
    loanKind: "personal",
    lender: "HDFC Bank",
    loanAmount: 485000,
    cardAmount: 120000,
    missedPayments: true,
    missedCount: 6,
    harassment: true,
    legalNotice: false,
    chequeBounce: false,
    monthlyIncome: 42000,
    note: "Sample file so you can try the tracker. It is not a real borrower.",
    consent: true,
    status: "negotiation",
    clientUpdate:
      "The hardship note is with the lender’s settlement desk. We are waiting on their figure. This is a sample update.",
    internalNote: "Demo file. Delete it once real cases start arriving.",
    timeline: [
      {
        at: daysAgo(6),
        status: "received",
        title: "Case received",
        detail: "Personal loan and card dues logged. No letter sent to the lender yet.",
      },
      {
        at: daysAgo(4),
        status: "under_review",
        title: "Advisor review",
        detail: "Settlement is a possible path because six EMIs are already unpaid. Score impact explained.",
      },
      {
        at: daysAgo(3),
        status: "documents",
        title: "Papers needed",
        detail: "Latest loan statement and card statement requested.",
      },
      {
        at: daysAgo(1),
        status: "negotiation",
        title: "With the lender",
        detail: "File shared with the bank’s settlement desk. Their figure is still pending.",
      },
    ],
  };
}

function eventsFor(database: DatabaseSync, caseId?: string) {
  const sql = caseId
    ? "SELECT case_id, at, status, title, detail FROM timeline WHERE case_id = ? ORDER BY id ASC"
    : "SELECT case_id, at, status, title, detail FROM timeline ORDER BY id ASC";
  const rows = (caseId ? database.prepare(sql).all(caseId) : database.prepare(sql).all()) as unknown as EventRow[];
  const grouped = new Map<string, TimelineEvent[]>();
  for (const row of rows) {
    const list = grouped.get(row.case_id) ?? [];
    list.push({ at: row.at, status: row.status, title: row.title, detail: row.detail });
    grouped.set(row.case_id, list);
  }
  return grouped;
}

function toCase(row: CaseRow, timeline: TimelineEvent[]): DebtCase {
  return {
    id: row.id,
    source: row.source,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    name: row.name,
    phone: row.phone,
    email: row.email,
    city: row.city,
    language: row.language,
    loanKind: row.loan_kind,
    lender: row.lender,
    loanAmount: row.loan_amount,
    cardAmount: row.card_amount,
    missedPayments: row.missed_payments === 1,
    missedCount: row.missed_count,
    harassment: row.harassment === 1,
    legalNotice: row.legal_notice === 1,
    chequeBounce: row.cheque_bounce === 1,
    monthlyIncome: row.monthly_income,
    note: row.note,
    consent: row.consent === 1,
    status: row.status,
    clientUpdate: row.client_update,
    internalNote: row.internal_note,
    timeline,
  };
}

function insertCase(database: DatabaseSync, item: DebtCase) {
  database
    .prepare(
      `INSERT INTO cases (
        id, source, created_at, updated_at, name, phone, email, city, language, loan_kind, lender,
        loan_amount, card_amount, missed_payments, missed_count, harassment, legal_notice, cheque_bounce,
        monthly_income, note, consent, status, client_update, internal_note
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      item.id,
      item.source,
      item.createdAt,
      item.updatedAt,
      item.name,
      item.phone,
      item.email,
      item.city,
      item.language,
      item.loanKind,
      item.lender,
      item.loanAmount,
      item.cardAmount,
      bit(item.missedPayments),
      item.missedCount,
      bit(item.harassment),
      bit(item.legalNotice),
      bit(item.chequeBounce),
      item.monthlyIncome,
      item.note,
      bit(item.consent),
      item.status,
      item.clientUpdate,
      item.internalNote,
    );
  const addEvent = database.prepare(
    "INSERT INTO timeline (case_id, at, status, title, detail) VALUES (?, ?, ?, ?, ?)",
  );
  for (const event of item.timeline) {
    addEvent.run(item.id, event.at, event.status, event.title, event.detail);
  }
}

function ready() {
  const database = getDb();
  if (seeded) return database;
  const count = database.prepare("SELECT COUNT(*) AS n FROM cases").get() as unknown as { n: number };
  if (count.n === 0) {
    const jsonPath = path.join(process.cwd(), "data", "cases.json");
    let imported = false;
    if (existsSync(jsonPath)) {
      let started = false;
      try {
        const parsed = JSON.parse(readFileSync(jsonPath, "utf8")) as DebtCase[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          database.exec("BEGIN");
          started = true;
          for (const item of parsed) insertCase(database, item);
          database.exec("COMMIT");
          imported = true;
        }
      } catch {
        if (started) database.exec("ROLLBACK");
      }
    }
    if (!imported) insertCase(database, sampleCase());
  }
  seeded = true;
  return database;
}

function makeId(database: DatabaseSync) {
  const rows = database.prepare("SELECT id FROM cases").all() as unknown as { id: string }[];
  const existing = new Set(rows.map((row) => row.id));
  for (let i = 0; i < 20; i += 1) {
    const id = `KM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!existing.has(id)) return id;
  }
  return `KM-${Date.now()}`;
}

export function listCases() {
  return enqueue(async () => {
    const database = ready();
    const rows = database.prepare("SELECT * FROM cases ORDER BY created_at DESC").all() as unknown as CaseRow[];
    const events = eventsFor(database);
    return rows.map((row) => toCase(row, events.get(row.id) ?? []));
  });
}

export function createCase(input: CaseInput) {
  return enqueue(async () => {
    const database = ready();
    const created = freshCase(makeId(database), input);
    database.exec("BEGIN");
    try {
      insertCase(database, created);
      database.exec("COMMIT");
    } catch (error) {
      database.exec("ROLLBACK");
      throw error;
    }
    return created;
  });
}

export function findPublic(id: string, phone: string) {
  return enqueue(async () => {
    const database = ready();
    const row = database
      .prepare("SELECT * FROM cases WHERE id = ? AND phone = ?")
      .get(id.trim().toUpperCase(), phone.replace(/\D/g, "").slice(-10)) as unknown as CaseRow | undefined;
    if (!row) return null;
    return toCase(row, eventsFor(database, row.id).get(row.id) ?? []);
  });
}

export function updateCase(
  id: string,
  patch: { status?: CaseStatus; clientUpdate?: string; internalNote?: string },
) {
  return enqueue(async () => {
    const database = ready();
    const cleanId = id.trim().toUpperCase();
    const row = database.prepare("SELECT * FROM cases WHERE id = ?").get(cleanId) as unknown as CaseRow | undefined;
    if (!row) return null;
    const current = toCase(row, eventsFor(database, cleanId).get(cleanId) ?? []);
    const now = new Date().toISOString();
    const nextStatus = patch.status ?? current.status;
    const clientUpdate = patch.clientUpdate !== undefined ? patch.clientUpdate.slice(0, 800) : current.clientUpdate;
    const internalNote = patch.internalNote !== undefined ? patch.internalNote.slice(0, 2000) : current.internalNote;
    const timeline = [...current.timeline];
    database.exec("BEGIN");
    try {
      database
        .prepare(
          "UPDATE cases SET status = ?, client_update = ?, internal_note = ?, updated_at = ? WHERE id = ?",
        )
        .run(nextStatus, clientUpdate, internalNote, now, cleanId);
      if (nextStatus !== current.status) {
        const meta = statusMeta(nextStatus);
        const detail = clientUpdate || meta.hint;
        database
          .prepare("INSERT INTO timeline (case_id, at, status, title, detail) VALUES (?, ?, ?, ?, ?)")
          .run(cleanId, now, nextStatus, meta.label, detail);
        timeline.push({ at: now, status: nextStatus, title: meta.label, detail });
      }
      database.exec("COMMIT");
    } catch (error) {
      database.exec("ROLLBACK");
      throw error;
    }
    return {
      ...current,
      status: nextStatus,
      clientUpdate,
      internalNote,
      timeline,
      updatedAt: now,
    };
  });
}
