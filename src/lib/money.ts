export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value || 0));
}

export function parseAmount(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return 0;
  return Number(digits);
}

export interface Estimate {
  total: number;
  mode: "empty" | "restructure" | "settlement";
  low: number;
  high: number;
}

/**
 * Illustrative band only. Lenders set real settlement figures.
 * Stressed unsecured accounts are often discussed around 35–60% of the book dues.
 */
export function estimateSettlement(
  loanAmount: number,
  cardAmount: number,
  missedPayments: boolean,
): Estimate {
  const total = Math.max(0, loanAmount) + Math.max(0, cardAmount);
  if (total <= 0) {
    return { total: 0, mode: "empty", low: 0, high: 0 };
  }
  if (!missedPayments) {
    return { total, mode: "restructure", low: total, high: total };
  }
  return {
    total,
    mode: "settlement",
    low: Math.round(total * 0.35),
    high: Math.round(total * 0.6),
  };
}
