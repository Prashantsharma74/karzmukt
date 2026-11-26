"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { estimateSettlement, inr, parseAmount } from "@/lib/money";

export function Calculator({ compact = false }: { compact?: boolean }) {
  const [loan, setLoan] = useState("500000");
  const [card, setCard] = useState("80000");
  const [missed, setMissed] = useState(true);

  const loanAmount = parseAmount(loan);
  const cardAmount = parseAmount(card);
  const estimate = useMemo(
    () => estimateSettlement(loanAmount, cardAmount, missed),
    [loanAmount, cardAmount, missed],
  );

  const query = `/eligibility?loan=${loanAmount}&card=${cardAmount}&missed=${missed ? "1" : "0"}`;
  const band = estimate.mode === "settlement" ? Math.max(8, Math.round((estimate.high / estimate.total) * 100)) : 100;
  const [meter, setMeter] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMeter(band));
    return () => cancelAnimationFrame(frame);
  }, [band]);

  return (
    <div className={`paper-card hero-card p-5 text-ink md:p-6 ${compact ? "" : ""}`}>
      <p className="text-xs uppercase tracking-[0.18em] text-gold">Illustrative outcome</p>
      <h2 className="mt-2 font-display text-3xl leading-tight">What a closure might look like</h2>
      <p className="mt-2 text-sm leading-6 text-soft">
        Move the amounts. This is a teaching range for stressed unsecured dues, not a quote from your bank.
      </p>

      <label className="mt-5 block text-sm font-medium">
        Loan amount still due
        <input
          className="field"
          inputMode="numeric"
          value={loan ? inr(loanAmount).replace("₹", "₹ ") : ""}
          onChange={(event) => setLoan(event.target.value)}
        />
      </label>
      <input
        aria-label="Loan amount slider"
        type="range"
        min={0}
        max={2000000}
        step={10000}
        value={Math.min(loanAmount, 2000000)}
        onChange={(event) => setLoan(event.target.value)}
        className="mt-3 w-full"
      />

      <label className="mt-4 block text-sm font-medium">
        Credit card dues
        <input
          className="field"
          inputMode="numeric"
          value={card ? inr(cardAmount).replace("₹", "₹ ") : ""}
          onChange={(event) => setCard(event.target.value)}
        />
      </label>
      <input
        aria-label="Card amount slider"
        type="range"
        min={0}
        max={1000000}
        step={5000}
        value={Math.min(cardAmount, 1000000)}
        onChange={(event) => setCard(event.target.value)}
        className="mt-3 w-full"
      />

      <p className="mt-5 text-sm font-medium">Any EMI or card payment missed in the last 3 months?</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[
          { on: true, label: "Yes, payments slipped" },
          { on: false, label: "No, I am still paying" },
        ].map((option) => (
          <button
            key={option.label}
            type="button"
            onClick={() => setMissed(option.on)}
            className={`choice ${missed === option.on ? "is-on" : ""}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="outcome">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-gold-2">Book dues today</p>
            <p className="mt-1 font-display text-2xl">{inr(estimate.total)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.14em] text-gold-2">
              {estimate.mode === "settlement" ? "Illustrated settlement" : "Suggested path"}
            </p>
            <p className="mt-1 font-display text-2xl">
              {estimate.mode === "settlement" ? `${inr(estimate.low)} – ${inr(estimate.high)}` : "Revise EMI"}
            </p>
          </div>
        </div>
        <div className="meter" aria-hidden="true">
          <span style={{ width: `${meter}%` }} />
        </div>
        <p className="mt-3 text-sm leading-6 text-cream/80">
          {estimate.mode === "empty"
            ? "Add a loan or card amount to see the band."
            : estimate.mode === "restructure"
              ? "If payments are current, stretching the EMI is often cleaner than a settlement, which can mark the account on your credit report."
              : `Illustrated reduction ${inr(estimate.total - estimate.high)} – ${inr(estimate.total - estimate.low)}. Interest and penalties can still change the live outstanding before a lender answers.`}
        </p>
      </div>

      <Link
        href={query}
        className="btn btn-gold btn-block"
      >
        Continue with these numbers
      </Link>
    </div>
  );
}
