"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/browser";

export function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return <button type="button" disabled={busy} onClick={async () => { setBusy(true); await createClient().auth.signOut(); router.replace("/"); router.refresh(); }} className="rounded-xl border border-border-strong bg-surface px-5 py-3 font-semibold text-accent hover:bg-accent-soft disabled:opacity-60">{busy ? "Signing out…" : "Sign out"}</button>;
}
