export type CaseStatus =
  | "received"
  | "under_review"
  | "documents"
  | "negotiation"
  | "offer"
  | "closed"
  | "paused";

export type LoanKind =
  | "personal"
  | "credit_card"
  | "business"
  | "vehicle"
  | "consumer"
  | "multiple"
  | "unknown";

export type Language = "hi" | "en";
export type CaseSource = "eligibility" | "callback";

export interface TimelineEvent {
  at: string;
  status: CaseStatus;
  title: string;
  detail: string;
}

export interface DebtCase {
  id: string;
  source: CaseSource;
  createdAt: string;
  updatedAt: string;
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
  status: CaseStatus;
  clientUpdate: string;
  internalNote: string;
  timeline: TimelineEvent[];
}

export interface PublicCase {
  id: string;
  createdAt: string;
  name: string;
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
  status: CaseStatus;
  clientUpdate: string;
  timeline: TimelineEvent[];
}

export const STATUSES: { id: CaseStatus; label: string; hint: string }[] = [
  {
    id: "received",
    label: "Case received",
    hint: "Your numbers are with the desk. An advisor reads them before anyone calls the lender.",
  },
  {
    id: "under_review",
    label: "Advisor review",
    hint: "We are checking whether a settlement, a revised EMI, or a written reply fits this file.",
  },
  {
    id: "documents",
    label: "Papers needed",
    hint: "We need a statement, notice, or income proof before a lender will discuss a figure.",
  },
  {
    id: "negotiation",
    label: "With the lender",
    hint: "The file is with the bank or NBFC. Their settlement desk decides the amount, not us.",
  },
  {
    id: "offer",
    label: "Figure shared",
    hint: "A settlement or restructuring figure is on the table. You decide whether to accept it.",
  },
  {
    id: "closed",
    label: "Closed",
    hint: "This matter is closed on our desk. Keep every letter the lender sends you.",
  },
  {
    id: "paused",
    label: "On hold",
    hint: "The file is paused until you share papers or a decision.",
  },
];

export function statusMeta(status: CaseStatus) {
  return STATUSES.find((item) => item.id === status) ?? STATUSES[0];
}

export function toPublicCase(item: DebtCase): PublicCase {
  return {
    id: item.id,
    createdAt: item.createdAt,
    name: item.name,
    city: item.city,
    language: item.language,
    loanKind: item.loanKind,
    lender: item.lender,
    loanAmount: item.loanAmount,
    cardAmount: item.cardAmount,
    missedPayments: item.missedPayments,
    missedCount: item.missedCount,
    harassment: item.harassment,
    legalNotice: item.legalNotice,
    chequeBounce: item.chequeBounce,
    status: item.status,
    clientUpdate: item.clientUpdate,
    timeline: item.timeline,
  };
}
