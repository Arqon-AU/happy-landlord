"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { CommonProfile } from "@/src/features/auth/server/access";

export function ProfilePanel({ profile, imageUrl }: { profile: CommonProfile; imageUrl: string | null }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(profile.full_name ?? "");
  const [email, setEmail] = useState(profile.email ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName, email }) });
      const result = await response.json();
      if (!response.ok) { setMessage(result.error ?? "Please try again."); return; }
      setMessage("Profile updated."); router.refresh();
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : "Please try again."); }
    finally { setBusy(false); }
  }

  async function upload(file: File) {
    setBusy(true); setMessage("");
    try {
      const body = new FormData(); body.set("avatar", file);
      const response = await fetch("/api/profile", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) { setMessage(result.error ?? "Please try again."); return; }
      setMessage("Profile image updated."); router.refresh();
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : "Please try again."); }
    finally { setBusy(false); }
  }

  return <section className="mt-10 rounded-card border border-border bg-surface p-6">
    <h2 className="text-2xl font-semibold text-accent">Your profile</h2>
    <div className="mt-5 flex items-center gap-4">
      {imageUrl && <Image unoptimized src={imageUrl} alt="Your profile" width={64} height={64} className="h-16 w-16 rounded-full object-cover" />}
      <label className="text-sm font-medium">Profile photo (JPEG, under 2 MB)
        <input disabled={busy} type="file" accept="image/jpeg" onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file); }} className="mt-2 block max-w-full text-sm" />
      </label>
    </div>
    <form onSubmit={update} className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium">Full name<input required value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3" /></label>
      <label className="text-sm font-medium">Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3" /></label>
      <div><p className="text-sm text-text-muted">Phone: {profile.phone || "Not available"}</p><p className="text-xs text-text-muted">Change your authentication phone through the Key Manager account process.</p></div>
      <div className="sm:text-right"><button disabled={busy} className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-text disabled:opacity-60">Save profile</button></div>
    </form>
    {message && <p role="status" className="mt-4 text-sm text-text-muted">{message}</p>}
  </section>;
}
