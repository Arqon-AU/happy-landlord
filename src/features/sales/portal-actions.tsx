"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { AdminRequest } from "./server/registration";

async function send(url: string, method: "POST" | "PATCH", body: object) {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  return response.ok ? null : typeof result.error === "string" ? result.error : "Please try again.";
}

export function RequestAccessForm({ label = "Request Sales Access" }: { label?: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError("");
    try {
      const failure = await send("/api/sales/registration", "POST", { message: message.trim() || null });
      if (failure) { setError(failure); return; }
      router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Please try again."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="mt-6 space-y-4">
    <label className="block text-sm font-medium">Message to administrators (optional)
      <textarea value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1000} rows={3} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" />
    </label>
    {error && <p role="alert" className="text-sm text-danger">{error}</p>}
    <button disabled={busy} className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-text disabled:opacity-60">{busy ? "Submitting…" : label}</button>
  </form>;
}

export function AdminRequestsPanel({ requests, agents }: { requests: AdminRequest[]; agents: Array<{ id: string; status: string; applicant: AdminRequest["applicant"] }> }) {
  const router = useRouter();
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function act(key: string, url: string, method: "POST" | "PATCH", body: object) {
    if (busy) return;
    setBusy(key); setError("");
    try {
      const failure = await send(url, method, body);
      if (failure) { setError(failure); return; }
      router.refresh();
    }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Please try again."); }
    finally { setBusy(""); }
  }

  return <div className="mt-10 space-y-10">
    {error && <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm text-danger">{error}</p>}
    <section>
      <h2 className="text-2xl font-semibold text-accent">Registration requests</h2>
      {requests.length === 0 && <p className="mt-3 text-text-muted">No registration requests yet.</p>}
      <div className="mt-5 grid gap-4">
        {requests.map((request) => <article key={request.id} className="rounded-card border border-border bg-surface p-5">
          <div className="flex items-start gap-4">
            {request.applicant?.imageUrl && <Image unoptimized src={request.applicant.imageUrl} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />}
            <div><h3 className="font-semibold">{request.applicant?.full_name || "Applicant"}</h3>
              <p className="text-sm text-text-muted">{request.applicant?.email || "No email"} · {request.applicant?.phone || "No phone"}</p>
              <p className="mt-1 text-sm">Status: {request.status}</p>
            </div>
          </div>
          {request.user_message && <p className="mt-3 text-sm text-text-muted">Message: {request.user_message}</p>}
          {request.admin_note && <p className="mt-3 text-sm text-text-muted">Admin note: {request.admin_note}</p>}
          {request.status === "pending" && <div className="mt-4 space-y-3">
            <label className="block text-sm font-medium">Administrator note
              <textarea value={notes[request.id] ?? ""} onChange={(event) => setNotes({ ...notes, [request.id]: event.target.value })} maxLength={1000} rows={2} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3" />
            </label>
            <div className="flex gap-3">
              <button disabled={!!busy} onClick={() => act(request.id, "/api/sales/admin/requests", "POST", { requestId: request.id, decision: "approve", note: notes[request.id] || null })} className="rounded-xl bg-primary px-4 py-2 font-semibold text-primary-text disabled:opacity-60">Approve</button>
              <button disabled={!!busy} onClick={() => act(request.id, "/api/sales/admin/requests", "POST", { requestId: request.id, decision: "reject", note: notes[request.id] || null })} className="rounded-xl border border-border-strong px-4 py-2 font-semibold text-danger disabled:opacity-60">Reject</button>
            </div>
          </div>}
        </article>)}
      </div>
    </section>
    <section>
      <h2 className="text-2xl font-semibold text-accent">Sales agent access</h2>
      {agents.length === 0 && <p className="mt-3 text-text-muted">No approved or inactive Sales agents.</p>}
      <div className="mt-5 grid gap-3">
        {agents.map((agent) => <div key={agent.id} className="flex flex-wrap items-center justify-between gap-3 rounded-card border border-border bg-surface p-4">
          <div><p className="font-semibold">{agent.applicant?.full_name || agent.id}</p><p className="text-sm text-text-muted">{agent.applicant?.email || agent.applicant?.phone || agent.status} · {agent.status}</p></div>
          <button disabled={!!busy} onClick={() => act(agent.id, "/api/sales/admin/access", "PATCH", { userId: agent.id, active: agent.status === "inactive" })} className="rounded-xl border border-border-strong px-4 py-2 font-semibold disabled:opacity-60">{agent.status === "inactive" ? "Reactivate" : "Deactivate"}</button>
        </div>)}
      </div>
    </section>
  </div>;
}
