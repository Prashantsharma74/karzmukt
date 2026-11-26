import type { CaseSource, DebtCase, Language, LoanKind } from "./types";

const loanKinds = new Set<LoanKind>([
  "personal",
  "credit_card",
  "business",
  "vehicle",
  "consumer",
  "multiple",
  "unknown",
]);

export interface CaseInput {
  source: CaseSource;
  name: string;
  phone: string;
  email: string;
  city: string;
  language: Language;
  loanKind: LoanKind;
  lender: string;
  loanAmount: number;
  cardAmount: number;
  missedPayments: boolean;
  missedCount: number;
  harassment: boolean;
  legalNotice: boolean;
  chequeBounce: boolean;
  monthlyIncome: number;
  note: string;
  consent: boolean;
}

function text(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function money(value: unknown) {
  const n = typeof value === "number" ? value : Number(String(value ?? "").replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(Math.min(n, 50_00_00_000));
}

function flag(value: unknown) {
  return value === true || value === "true" || value === "yes" || value === 1;
}

export function validateCase(body: unknown): { ok: true; value: CaseInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Send the case details as JSON." };
  }
  const raw = body as Record<string, unknown>;
  const source: CaseSource = raw.source === "callback" ? "callback" : "eligibility";
  const name = text(raw.name, 80);
  const phone = text(raw.phone, 14).replace(/\D/g, "").slice(-10);
  const email = text(raw.email, 120).toLowerCase();
  const city = text(raw.city, 60);
  const language: Language = raw.language === "hi" ? "hi" : "en";
  const kindRaw = text(raw.loanKind, 32) as LoanKind;
  const loanKind: LoanKind = loanKinds.has(kindRaw) ? kindRaw : "unknown";
  const lender = text(raw.lender, 80);
  const loanAmount = money(raw.loanAmount);
  const cardAmount = money(raw.cardAmount);
  const missedPayments = flag(raw.missedPayments);
  const missedCount = Math.max(0, Math.min(120, Math.round(money(raw.missedCount))));
  const note = text(raw.note, 1000);

  if (name.length < 2) return { ok: false, error: "Enter your full name." };
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return { ok: false, error: "Enter a 10-digit Indian mobile number." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "That email does not look right." };
  }
  if (city.length < 2) return { ok: false, error: "Enter your city." };
  if (!flag(raw.consent)) {
    return { ok: false, error: "Please confirm the consent line before we open a file." };
  }
  if (source === "eligibility" && loanAmount + cardAmount < 1000) {
    return { ok: false, error: "Enter the loan or card amount still outstanding." };
  }

  return {
    ok: true,
    value: {
      source,
      name,
      phone,
      email,
      city,
      language,
      loanKind,
      lender,
      loanAmount,
      cardAmount,
      missedPayments,
      missedCount: missedPayments ? Math.max(missedCount, 1) : 0,
      harassment: flag(raw.harassment),
      legalNotice: flag(raw.legalNotice),
      chequeBounce: flag(raw.chequeBounce),
      monthlyIncome: money(raw.monthlyIncome),
      note,
      consent: true,
    },
  };
}

export function freshCase(id: string, input: CaseInput): DebtCase {
  const now = new Date().toISOString();
  return {
    id,
    ...input,
    createdAt: now,
    updatedAt: now,
    status: "received",
    clientUpdate:
      input.source === "callback"
        ? "Callback requested. An advisor will phone you on the number you gave."
        : "Case received. An advisor will read the file before suggesting a path.",
    internalNote: "",
    timeline: [
      {
        at: now,
        status: "received",
        title: "Case received",
        detail:
          input.source === "callback"
            ? "You asked for a callback. Keep this reference if you write to us again."
            : "Your numbers are in. Nothing has been sent to a lender yet.",
      },
    ],
  };
}
