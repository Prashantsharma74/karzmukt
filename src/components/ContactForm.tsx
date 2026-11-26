"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { PublicCase } from "@/lib/types";

const field = "field";

const reasons = [
  { id: "callback", label: "Please call me back" },
  { id: "question", label: "I have a question" },
  { id: "harassment", label: "Recovery calls are a problem" },
  { id: "notice", label: "A notice has arrived" },
  { id: "other", label: "Something else" },
] as const;

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<PublicCase | null>(null);
  const [phone, setPhone] = useState("");
  const [form, setForm] = useState({
    name: "",
    city: "",
    email: "",
    reason: "callback",
    message: "",
    language: "hi",
    consent: false,
  });

  function patch<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    const mobile = phone.replace(/\D/g, "").slice(-10);
    if (form.name.trim().length < 2) {
      setError("Tell us your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Use a 10-digit mobile number so we can call you back.");
      return;
    }
    if (form.city.trim().length < 2) {
      setError("Which city should we note?");
      return;
    }
    if (!form.consent) {
      setError("Tick the line below so we are allowed to reply.");
      return;
    }

    const reason = reasons.find((item) => item.id === form.reason)?.label ?? "Message";
    setPending(true);
    try {
      const response = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "callback",
          name: form.name,
          phone: mobile,
          email: form.email,
          city: form.city,
          language: form.language,
          loanKind: "unknown",
          lender: "",
          loanAmount: 0,
          cardAmount: 0,
          missedPayments: false,
          missedCount: 0,
          harassment: form.reason === "harassment",
          legalNotice: form.reason === "notice",
          chequeBounce: false,
          monthlyIncome: 0,
          note: `${reason}. ${form.message}`.trim(),
          consent: true,
        }),
      });
      const data = (await response.json()) as { error?: string; case?: PublicCase };
      if (!response.ok || !data.case) {
        setError(data.error || "That did not go through. Try once more.");
        return;
      }
      setCreated(data.case);
    } catch {
      setError("The line dropped. Try again in a moment.");
    } finally {
      setPending(false);
    }
  }

  if (created) {
    return (
      <div className="contact-done paper-card">
        <span className="contact-check" aria-hidden="true">
          ✓
        </span>
        <p className="kicker">We have it</p>
        <h2 className="mt-2 font-display text-4xl">Someone will read this.</h2>
        <p className="ref-code">{created.id}</p>
        <p className="mt-4 text-sm leading-6 text-soft">
          Keep that reference with mobile {phone.replace(/\D/g, "").slice(-10)}. An advisor replies in your language.
          Nothing is sent to a lender from a contact note.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/track?id=${created.id}&phone=${phone.replace(/\D/g, "").slice(-10)}`}
            className="btn btn-forest"
          >
            See it on the tracker
          </Link>
          <Link href="/" className="btn btn-quiet">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form paper-card" onSubmit={submit}>
      <p className="kicker">Write to the desk</p>
      <h2 className="mt-2 font-display text-3xl">A short note is enough.</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Your name
          <input className={field} value={form.name} onChange={(event) => patch("name", event.target.value)} />
        </label>
        <label className="text-sm font-medium">
          Mobile
          <input
            className={field}
            inputMode="numeric"
            placeholder="10-digit number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </label>
        <label className="text-sm font-medium">
          City
          <input className={field} value={form.city} onChange={(event) => patch("city", event.target.value)} />
        </label>
        <label className="text-sm font-medium">
          Email, if you want a copy
          <input className={field} type="email" value={form.email} onChange={(event) => patch("email", event.target.value)} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          What should we help with?
          <select className={field} value={form.reason} onChange={(event) => patch("reason", event.target.value)}>
            {reasons.map((reason) => (
              <option key={reason.id} value={reason.id}>
                {reason.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          In your own words
          <textarea
            className={`${field} field-area`}
            placeholder="A lender name, a notice, or just what the calls have been like."
            value={form.message}
            onChange={(event) => patch("message", event.target.value)}
          />
        </label>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium">Reply in</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            ["hi", "हिन्दी"],
            ["en", "English"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`choice ${form.language === id ? "is-on" : ""}`}
              onClick={() => patch("language", id)}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="contact-consent">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => patch("consent", event.target.checked)}
        />
        <span>You may call or write me about this note. I know Karz Mukt is not a lender.</span>
      </label>

      {error ? <p className="contact-error">{error}</p> : null}

      <button type="submit" className="btn btn-forest btn-block" disabled={pending}>
        {pending ? "Sending…" : "Send the note"}
      </button>
    </form>
  );
}
