"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { inr } from "@/lib/money";
import { statusMeta, type PublicCase } from "@/lib/types";

const field = "field";

const kindLabel: Record<string, string> = {
  personal: "Personal loan",
  credit_card: "Credit card",
  business: "Business loan",
  vehicle: "Vehicle loan",
  consumer: "Consumer / app loan",
  multiple: "More than one loan",
  unknown: "Loan",
};

export function Tracker() {
  const params = useSearchParams();
  const [id, setId] = useState(params.get("id") ?? "");
  const [phone, setPhone] = useState(params.get("phone") ?? "");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [file, setFile] = useState<PublicCase | null>(null);

  async function lookup(nextId: string, nextPhone: string) {
    setPending(true);
    setError("");
    try {
      const response = await fetch(
        `/api/cases/lookup?id=${encodeURIComponent(nextId)}&phone=${encodeURIComponent(nextPhone)}`,
      );
      const data = (await response.json()) as { error?: string; case?: PublicCase };
      if (!response.ok || !data.case) {
        setFile(null);
        setError(data.error || "Case not found.");
        return;
      }
      setFile(data.case);
    } catch {
      setError("Network problem. Try again.");
    } finally {
      setPending(false);
    }
  }

  useEffect(() => {
    const queryId = params.get("id");
    const queryPhone = params.get("phone");
    if (queryId && queryPhone) {
      void lookup(queryId, queryPhone);
    }
    // Run once for links that already carry the reference.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    void lookup(id, phone);
  }

  const meta = file ? statusMeta(file.status) : null;

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[320px_1fr]">
      <form onSubmit={submit} className="paper-card h-fit rounded-3xl p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Tracker</p>
        <h1 className="mt-2 font-display text-3xl">Where is my file?</h1>
        <label className="mt-4 block text-sm font-medium">
          Case reference
          <input className={field} value={id} onChange={(event) => setId(event.target.value.toUpperCase())} placeholder="KM-2026-1842" />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Mobile on the file
          <input className={field} inputMode="numeric" value={phone} onChange={(event) => setPhone(event.target.value)} />
        </label>
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
        <button type="submit" disabled={pending} className="btn btn-forest btn-block">
          {pending ? "Looking…" : "Show status"}
        </button>
        <p className="mt-4 text-xs leading-5 text-soft">
          Try the sample file: reference <span className="font-medium text-ink">KM-DEMO</span>, mobile{" "}
          <span className="font-medium text-ink">9876543210</span>.
        </p>
      </form>

      <section className="paper-card rounded-3xl p-5 md:p-7">
        {!file || !meta ? (
          <div>
            <h2 className="font-display text-3xl">Nothing on screen yet.</h2>
            <p className="mt-3 text-sm leading-6 text-soft">
              The reference is on the confirmation after you open a case. Both the reference and the mobile must match.
            </p>
            <Link href="/eligibility" className="mt-5 inline-flex text-sm font-semibold text-leaf">
              Open a case instead
            </Link>
          </div>
        ) : (
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">{file.id}</p>
            <h2 className="mt-2 font-display text-4xl">{meta.label}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-soft">{file.clientUpdate || meta.hint}</p>
            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <Info label="Borrower" value={file.name} />
              <Info label="City" value={file.city} />
              <Info label="Lender" value={file.lender || "Not named"} />
              <Info label="Type" value={kindLabel[file.loanKind] || "Loan"} />
              <Info label="Outstanding" value={inr(file.loanAmount + file.cardAmount)} />
              <Info label="Missed" value={file.missedPayments ? `${file.missedCount}` : "None marked"} />
            </dl>
            <ol className="timeline">
              {file.timeline.map((event) => (
                <li key={`${event.at}-${event.title}`}>
                  <p className="text-xs uppercase tracking-[0.14em] text-soft">
                    {new Date(event.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                  <p className="mt-1 font-medium">{event.title}</p>
                  <p className="text-sm leading-6 text-soft">{event.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-cream px-3 py-3">
      <dt className="text-xs uppercase tracking-[0.14em] text-soft">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
