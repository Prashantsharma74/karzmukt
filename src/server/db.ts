import { mkdirSync } from "fs";
import path from "path";
import { DatabaseSync } from "node:sqlite";

const globalForDb = globalThis as unknown as { __karzDb?: DatabaseSync };

const schema = `
CREATE TABLE IF NOT EXISTS cases (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  language TEXT NOT NULL,
  loan_kind TEXT NOT NULL,
  lender TEXT NOT NULL,
  loan_amount INTEGER NOT NULL,
  card_amount INTEGER NOT NULL,
  missed_payments INTEGER NOT NULL,
  missed_count INTEGER NOT NULL,
  harassment INTEGER NOT NULL,
  legal_notice INTEGER NOT NULL,
  cheque_bounce INTEGER NOT NULL,
  monthly_income INTEGER NOT NULL,
  note TEXT NOT NULL,
  consent INTEGER NOT NULL,
  status TEXT NOT NULL,
  client_update TEXT NOT NULL,
  internal_note TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS timeline (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  case_id TEXT NOT NULL,
  at TEXT NOT NULL,
  status TEXT NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL,
  FOREIGN KEY (case_id) REFERENCES cases(id)
);

CREATE INDEX IF NOT EXISTS timeline_case_id ON timeline(case_id);
CREATE INDEX IF NOT EXISTS cases_phone ON cases(phone);
`;

export function getDb() {
  if (globalForDb.__karzDb) return globalForDb.__karzDb;
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const database = new DatabaseSync(path.join(dir, "karz-mukt.db"));
  database.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
  database.exec(schema);
  globalForDb.__karzDb = database;
  return database;
}
