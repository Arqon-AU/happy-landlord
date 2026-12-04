"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { SalesNotification } from "./server/notifications";

export function NotificationsPanel({ notifications, unreadCount }: { notifications: SalesNotification[]; unreadCount: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [router]);
  async function markRead(id: string) {
    if (busy) return;
    setBusy(id); setError("");
    try {
      const response = await fetch(`/api/sales/notifications/${id}`, { method: "PATCH" });
      if (!response.ok) { setError((await response.json()).error ?? "Please try again."); return; }
      router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Please try again."); }
    finally { setBusy(""); }
  }
  return <section className="mt-10 rounded-card border border-border bg-surface p-6">
    <h2 className="text-2xl font-semibold text-accent">Notifications <span className="text-base font-normal text-text-muted">({unreadCount} unread)</span></h2>
    {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
    {notifications.length === 0 && <p className="mt-4 text-text-muted">No notifications yet.</p>}
    <ul className="mt-4 divide-y divide-border">{notifications.map((item) => <li key={item.id} className="flex items-start justify-between gap-4 py-4">
      <div><p className="font-semibold">{item.title}</p><p className="mt-1 text-sm text-text-muted">{item.body}</p><p className="mt-1 text-xs text-text-muted">{new Date(item.created_at).toLocaleString("en-AU")}</p></div>
      {!item.is_read && <button disabled={!!busy} onClick={() => void markRead(item.id)} className="shrink-0 text-sm font-semibold text-accent underline disabled:opacity-60">Mark read</button>}
    </li>)}</ul>
  </section>;
}
