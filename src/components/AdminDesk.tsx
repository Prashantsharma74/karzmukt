"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { inr } from "@/lib/money";
import { STATUSES, type CaseStatus, type DebtCase } from "@/lib/types";

const field = "field";

export function AdminDesk() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cases, setCases] = useState<DebtCase[]>([]);
  const [filter, setFilter] = useState<CaseStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [clientUpdate, setClientUpdate] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [status, setStatus] = useState<CaseStatus>("received");
  const [saving, setSaving] = useState(false);

  async function loadCases() {
    const response = await fetch("/api/admin/cases");
    if (response.status === 401) {
      setAuthed(false);
      return;
    }
    const data = (await response.json()) as { cases: DebtCase[] };
    setCases(data.cases);
    setAuthed(true);
  }

  useEffect(() => {
    void (async () => {
      const response = await fetch("/api/admin/session");
      const data = (await response.json()) as { ok: boolean };
      setAuthed(data.ok);
      if (data.ok) await loadCases();
      setReady(true);
    })();
  }, []);

  const selected = cases.find((item) => item.id === selectedId) ?? null;

  useEffect(() => {
    if (!selected) return;
    setClientUpdate(selected.clientUpdate);
    setInternalNote(selected.internalNote);
    setStatus(selected.status);
  }, [selected]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return [item.id, item.name, item.phone, item.city, item.lender].join(" ").toLowerCase().includes(q);
    });
  }, [cases, filter, query]);

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      setError("That password is not right.");
      return;
    }
    setPassword("");
    await loadCases();
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthed(false);
    setCases([]);
    setSelectedId(null);
  }

  async function save() {
    if (!selected) return;
    setSaving(true);
    setError("");
    const response = await fetch("/api/admin/cases", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selected.id,
        status,
        clientUpdate,
        internalNote,
      }),
    });
    const data = (await response.json()) as { error?: string; case?: DebtCase };
    setSaving(false);
    if (!response.ok || !data.case) {
      setError(data.error || "Could not save.");
      return;
    }
    setCases((current) => current.map((item) => (item.id === data.case?.id ? data.case : item)));
  }

  if (!ready) {
    return <p className="text-sm text-soft">Opening the desk…</p>;
  }

  if (!authed) {
    return (
      <form onSubmit={login} className="paper-card mx-auto max-w-md rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">Advisor desk</p>
        <h1 className="mt-2 font-display text-4xl">Sign in</h1>
        <p className="mt-3 text-sm leading-6 text-soft">
          Local password defaults to <span className="font-medium text-ink">karzmukt</span>. Set ADMIN_PASSWORD before
          anyone else can reach this machine.
        </p>
        <label className="mt-4 block text-sm font-medium">
          Password
          <input className={field} type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
        <button className="btn btn-forest">Enter</button>
      </form>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
      <section className="paper-card rounded-3xl p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Pipeline</p>
            <h1 className="font-display text-3xl">{cases.length} files</h1>
          </div>
          <button type="button" onClick={() => void logout()} className="text-sm text-soft underline">
            Sign out
          </button>
        </div>
        <div className="chip-row">
          <FilterChip active={filter === "all"} label={`All ${cases.length}`} onClick={() => setFilter("all")} />
          {STATUSES.map((item) => (
            <FilterChip
              key={item.id}
              active={filter === item.id}
              label={`${item.label} ${cases.filter((file) => file.status === item.id).length}`}
              onClick={() => setFilter(item.id)}
            />
          ))}
        </div>
        <input
          className={field}
          placeholder="Search name, city, lender, phone, reference"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="mt-4 overflow-x-auto">
          <table className="data-table">
            <thead className="text-xs uppercase tracking-[0.12em] text-soft">
              <tr>
                <th className="py-2 pr-3 font-medium">Reference</th>
                <th className="py-2 pr-3 font-medium">Borrower</th>
                <th className="py-2 pr-3 font-medium">Dues</th>
                <th className="py-2 pr-3 font-medium">Flags</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={selectedId === item.id ? "is-selected" : undefined}
                >
                  <td className="py-3 pr-3 font-medium">{item.id}</td>
                  <td className="py-3 pr-3">
                    {item.name}
                    <span className="block text-xs text-soft">
                      {item.city} · {item.lender || "Lender not named"} · {item.phone}
                    </span>
                  </td>
                  <td className="py-3 pr-3">{inr(item.loanAmount + item.cardAmount)}</td>
                  <td className="py-3 pr-3 text-xs text-soft">
                    {[item.harassment && "Calls", item.legalNotice && "Notice", item.chequeBounce && "138"]
                      .filter(Boolean)
                      .join(", ") || "—"}
                  </td>
                  <td className="py-3">{STATUSES.find((status) => status.id === item.status)?.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 ? <p className="py-6 text-sm text-soft">No files in this view.</p> : null}
        </div>
      </section>

      <aside className="paper-card h-fit rounded-3xl p-5">
        {!selected ? (
          <p className="text-sm leading-6 text-soft">Select a file to update what the borrower sees, and to keep a private note.</p>
        ) : (
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-gold">{selected.id}</p>
            <h2 className="mt-1 font-display text-3xl">{selected.name}</h2>
            <p className="mt-2 text-sm text-soft">
              {selected.note || "No note from the borrower."}
            </p>
            <label className="mt-4 block text-sm font-medium">
              Status
              <select className={field} value={status} onChange={(event) => setStatus(event.target.value as CaseStatus)}>
                {STATUSES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-4 block text-sm font-medium">
              Update the borrower sees
              <textarea className="field field-area" value={clientUpdate} onChange={(event) => setClientUpdate(event.target.value)} />
            </label>
            <label className="mt-4 block text-sm font-medium">
              Private desk note
              <textarea className="field field-area" value={internalNote} onChange={(event) => setInternalNote(event.target.value)} />
            </label>
            {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="btn btn-forest btn-block"
            >
              {saving ? "Saving…" : "Save update"}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function FilterChip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`chip ${active ? "is-on" : ""}`}
    >
      {label}
    </button>
  );
}
