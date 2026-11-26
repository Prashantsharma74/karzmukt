"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { lenders, loanKinds } from "@/lib/content";
import { estimateSettlement, inr, parseAmount } from "@/lib/money";
import type { PublicCase } from "@/lib/types";

const field = "field";

const steps = ["About you", "The debt", "The pressure", "Review"];

export function EligibilityForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [created, setCreated] = useState<PublicCase | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    language: "hi",
    loanKind: "personal",
    lender: "",
    loanAmount: params.get("loan") || "",
    cardAmount: params.get("card") || "",
    missedPayments: params.get("missed") !== "0",
    missedCount: params.get("missed") === "0" ? "0" : "3",
    harassment: false,
    legalNotice: false,
    chequeBounce: false,
    monthlyIncome: "",
    note: "",
    consent: false,
  });

  const estimate = useMemo(
    () =>
      estimateSettlement(parseAmount(form.loanAmount), parseAmount(form.cardAmount), form.missedPayments),
    [form.loanAmount, form.cardAmount, form.missedPayments],
  );

  function patch<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function next() {
    setError("");
    if (step === 0) {
      if (form.name.trim().length < 2) return setError("Enter your full name.");
      if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, ""))) {
        return setError("Enter a 10-digit mobile number starting with 6, 7, 8, or 9.");
      }
      if (form.city.trim().length < 2) return setError("Enter your city.");
    }
    if (step === 1 && parseAmount(form.loanAmount) + parseAmount(form.cardAmount) < 1000) {
      return setError("Enter the loan or card amount still outstanding.");
    }
    setStep((value) => Math.min(value + 1, steps.length - 1));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (!form.consent) {
      setError("Tick the consent line so we can open the file.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "eligibility",
          ...form,
          phone: form.phone.replace(/\D/g, "").slice(-10),
          loanAmount: parseAmount(form.loanAmount),
          cardAmount: parseAmount(form.cardAmount),
          missedCount: Number(form.missedCount || 0),
          monthlyIncome: parseAmount(form.monthlyIncome),
        }),
      });
      const data = (await response.json()) as { error?: string; case?: PublicCase };
      if (!response.ok || !data.case) {
        setError(data.error || "The file could not be opened.");
        return;
      }
      setCreated(data.case);
    } catch {
      setError("Network problem. Try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  if (created) {
    return (
      <div className="paper-card mx-auto max-w-xl rounded-3xl p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">File opened</p>
        <h1 className="mt-2 font-display text-4xl">Save this reference.</h1>
        <p className="ref-code">{created.id}</p>
        <p className="mt-4 text-sm leading-7 text-soft">
          {created.name.split(" ")[0]}, nothing has been sent to {created.lender || "a lender"} yet. Use this reference
          with mobile {form.phone.replace(/\D/g, "").slice(-10)} on the tracker. An advisor reads the file first.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/track?id=${created.id}&phone=${form.phone.replace(/\D/g, "").slice(-10)}`} className="btn btn-forest">
            Open the tracker
          </Link>
          <Link href="/" className="btn btn-quiet">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_280px]">
      <div className="paper-card rounded-3xl p-5 md:p-7">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Eligibility</p>
        <h1 className="mt-2 font-display text-4xl">Tell us the file, not the fear.</h1>
        <ol className="mt-5 grid grid-cols-4 gap-2">
          {steps.map((label, index) => (
            <li key={label} className={`rounded-xl px-2 py-2 text-center text-xs ${index === step ? "bg-forest text-cream" : "bg-cream text-soft"}`}>
              {label}
            </li>
          ))}
        </ol>

        {step === 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium sm:col-span-2">
              Full name
              <input className={field} value={form.name} onChange={(event) => patch("name", event.target.value)} />
            </label>
            <label className="text-sm font-medium">
              Mobile
              <input className={field} inputMode="numeric" value={form.phone} onChange={(event) => patch("phone", event.target.value)} placeholder="10-digit number" />
            </label>
            <label className="text-sm font-medium">
              City
              <input className={field} value={form.city} onChange={(event) => patch("city", event.target.value)} />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Email, if you want the reference there too
              <input className={field} type="email" value={form.email} onChange={(event) => patch("email", event.target.value)} />
            </label>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-medium">Language for the call</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  ["hi", "हिन्दी"],
                  ["en", "English"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => patch("language", id)}
                    className={`rounded-2xl border px-3 py-3 text-sm ${form.language === id ? "border-leaf bg-mint" : "border-line"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Main loan type
              <select className={field} value={form.loanKind} onChange={(event) => patch("loanKind", event.target.value)}>
                {loanKinds.map((kind) => (
                  <option key={kind.id} value={kind.id}>
                    {kind.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium">
              Lender
              <input className={field} list="lenders" value={form.lender} onChange={(event) => patch("lender", event.target.value)} placeholder="Bank or NBFC" />
              <datalist id="lenders">
                {lenders.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
            <label className="text-sm font-medium">
              Loan outstanding
              <input className={field} inputMode="numeric" value={form.loanAmount} onChange={(event) => patch("loanAmount", event.target.value.replace(/[^\d]/g, ""))} />
            </label>
            <label className="text-sm font-medium">
              Credit card outstanding
              <input className={field} inputMode="numeric" value={form.cardAmount} onChange={(event) => patch("cardAmount", event.target.value.replace(/[^\d]/g, ""))} />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Monthly income, take-home
              <input className={field} inputMode="numeric" value={form.monthlyIncome} onChange={(event) => patch("monthlyIncome", event.target.value.replace(/[^\d]/g, ""))} />
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-6 space-y-4">
            <Toggle
              label="Payments missed in the last 3 months"
              on={form.missedPayments}
              onChange={(on) => patch("missedPayments", on)}
            />
            {form.missedPayments ? (
              <label className="block text-sm font-medium">
                About how many EMIs or card bills?
                <input className={field} inputMode="numeric" value={form.missedCount} onChange={(event) => patch("missedCount", event.target.value.replace(/[^\d]/g, ""))} />
              </label>
            ) : null}
            <Toggle label="Recovery calls or visits feel abusive" on={form.harassment} onChange={(on) => patch("harassment", on)} />
            <Toggle label="A written legal or recall notice has arrived" on={form.legalNotice} onChange={(on) => patch("legalNotice", on)} />
            <Toggle label="A cheque-bounce or Section 138 matter is involved" on={form.chequeBounce} onChange={(on) => patch("chequeBounce", on)} />
            <label className="block text-sm font-medium">
              Anything the advisor should know
              <textarea className="field field-area" value={form.note} onChange={(event) => patch("note", event.target.value)} />
            </label>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-6 space-y-4 text-sm leading-6">
            <dl className="grid gap-3 rounded-2xl bg-cream p-4 sm:grid-cols-2">
              <Item label="Name" value={form.name} />
              <Item label="City" value={`${form.city} · ${form.language === "hi" ? "Hindi" : "English"}`} />
              <Item label="Lender" value={form.lender || "Not named yet"} />
              <Item label="Outstanding" value={inr(parseAmount(form.loanAmount) + parseAmount(form.cardAmount))} />
              <Item label="Missed payments" value={form.missedPayments ? `${form.missedCount || "1"}+` : "No"} />
              <Item
                label="Flags"
                value={
                  [form.harassment && "Harassment", form.legalNotice && "Notice", form.chequeBounce && "Cheque"]
                    .filter(Boolean)
                    .join(", ") || "None marked"
                }
              />
            </dl>
            <p className="text-soft">
              {estimate.mode === "settlement"
                ? `Illustrated settlement band ${inr(estimate.low)} – ${inr(estimate.high)}. This is not the lender’s offer.`
                : "Because payments look current, a revised EMI may fit better than a settlement. The advisor will still read the file."}
            </p>
            <label className="flex items-start gap-3 rounded-2xl border border-line p-4">
              <input
                type="checkbox"
                className="mt-1"
                checked={form.consent}
                onChange={(event) => patch("consent", event.target.checked)}
              />
              <span>
                I understand Karz Mukt is not a lender, a settlement is not guaranteed, and the details above are true.
                I agree to be contacted about this file.
              </span>
            </label>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            disabled={step === 0 || pending}
          >
            Back
          </button>
          {step < 3 ? (
            <button type="button" onClick={next} className="btn btn-forest">
              Continue
            </button>
          ) : (
            <button type="submit" disabled={pending} className="btn btn-gold">
              {pending ? "Opening…" : "Open my case"}
            </button>
          )}
        </div>
      </div>

      <aside className="h-fit rounded-3xl bg-forest p-5 text-sm leading-6 text-cream/80">
        <p className="text-xs uppercase tracking-[0.16em] text-gold-2">What happens next</p>
        <p className="mt-3 text-cream">You receive a reference such as KM-2026-1842.</p>
        <p className="mt-3">No one writes to your bank until you approve a written service note and the fee on it.</p>
        <p className="mt-3">Secured loans against a house or vehicle may be outside a simple settlement. We will say so.</p>
      </aside>
    </form>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-soft">{label}</dt>
      <dd className="mt-1 font-medium text-ink">{value}</dd>
    </div>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-line px-4 py-3">
      <p className="text-sm font-medium">{label}</p>
      <button
        type="button"
        onClick={() => onChange(!on)}
        className={`rounded-full px-3 py-1 text-xs font-semibold ${on ? "bg-leaf text-paper" : "bg-cream text-soft"}`}
        aria-pressed={on}
      >
        {on ? "Yes" : "No"}
      </button>
    </div>
  );
}
