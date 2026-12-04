"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/browser";

export function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return <div><button type="button" disabled={busy} onClick={async () => {
    setBusy(true); setError("");
    try {
      const { error: authError } = await createClient().auth.signOut();
      if (authError) { setError("Could not sign out. Please try again."); setBusy(false); return; }
      router.replace("/"); router.refresh();
    } catch { setError("Could not sign out. Please try again."); setBusy(false); }
  }} className="rounded-xl border border-border-strong bg-surface px-5 py-3 font-semibold text-accent hover:bg-accent-soft disabled:opacity-60">{busy ? "Signing out…" : "Sign out"}</button>
  {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}</div>;
}
