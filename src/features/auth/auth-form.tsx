"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/src/lib/supabase/browser";
import { SIGNUP_LEGAL, SUPPORT_EMAIL } from "@/src/config/site";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const params = useSearchParams();
  const portal = params.get("portal") === "admin" ? "admin" : "agent";
  const next = `/portal/${portal}`;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [method, setMethod] = useState<"password" | "magic">("password");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal/agent`,
            data: {
              full_name: fullName.trim(),
              terms_accepted: true,
              terms_revision: SIGNUP_LEGAL.termsRevision,
              terms_url: SIGNUP_LEGAL.termsUrl,
              privacy_notice_acknowledged: true,
              privacy_policy_revision: SIGNUP_LEGAL.privacyRevision,
              privacy_policy_url: SIGNUP_LEGAL.privacyUrl,
              signup_notice_revision: SIGNUP_LEGAL.noticeRevision,
            },
          },
        });
        if (authError) {
          setError(authError.message);
          return;
        }
        if (data.session) {
          router.replace("/portal/agent");
          router.refresh();
        } else {
          setMessage("Check your email to confirm your account. An administrator must approve access before you can use the portal.");
        }
      } else if (method === "magic") {
        const { error: authError } = await supabase.auth.signInWithOtp({
          email: email.trim().toLowerCase(),
          options: {
            shouldCreateUser: false,
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${next}`,
          },
        });
        if (authError) {
          setError(authError.message);
          return;
        }
        setMessage("If this email has an account, a sign-in link is on its way.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
        if (authError) {
          setError(authError.message);
          return;
        }
        router.replace(next);
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-card border border-border bg-surface p-7 shadow-sm sm:p-9">
      <p className="text-sm font-semibold uppercase tracking-widest text-info">{mode === "signup" ? "Request access" : `${portal === "admin" ? "Admin" : "Sales agent"} portal`}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-accent">{mode === "signup" ? "Create an account" : "Welcome back"}</h1>
      <p className="mt-3 leading-7 text-text-muted">{mode === "signup" ? "New accounts start as agent requests and require administrator approval." : "Sign in with your email and password or request a magic link."}</p>
      {mode === "login" && params.get("error") === "confirmation" && <p role="alert" className="mt-5 rounded-lg bg-danger-soft p-3 text-sm text-danger">This sign-in link could not be confirmed. Request a new link and try again.</p>}
      {mode === "login" && (
        <div className="mt-7 grid grid-cols-2 rounded-xl bg-accent-soft p-1 text-sm font-semibold">
          <button type="button" onClick={() => setMethod("password")} className={`rounded-lg px-3 py-2 ${method === "password" ? "bg-surface shadow-sm" : "text-text-muted"}`}>Password</button>
          <button type="button" onClick={() => setMethod("magic")} className={`rounded-lg px-3 py-2 ${method === "magic" ? "bg-surface shadow-sm" : "text-text-muted"}`}>Magic link</button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {mode === "signup" && <label className="block text-sm font-medium">Full name<input required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>}
        <label className="block text-sm font-medium">Email<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>
        {(mode === "signup" || method === "password") && <label className="block text-sm font-medium">Password<input required type="password" minLength={6} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>}
        {mode === "signup" && <label className="flex items-start gap-3 text-sm leading-6 text-text-muted"><input required type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-accent" /><span>I agree to the <Link href="/keymanager/terms" className="font-semibold text-accent underline">Key Manager terms</Link> and acknowledge the <Link href="/privacy" className="font-semibold text-accent underline">privacy policy</Link>.</span></label>}
        {error && <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm text-danger">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-success-soft p-3 text-sm text-success">{message}</p>}
        <button disabled={busy} className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-primary-text hover:bg-primary-light disabled:opacity-60">{busy ? "Please wait…" : mode === "signup" ? "Create account" : method === "magic" ? "Email me a sign-in link" : "Sign in"}</button>
      </form>
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
        {mode === "login" ? portal === "admin" ? <a href={`mailto:${SUPPORT_EMAIL}?subject=Admin%20portal%20access`} className="font-semibold text-accent underline">Need admin access?</a> : <Link href="/signup" className="font-semibold text-accent underline">Request access</Link> : <Link href="/login" className="font-semibold text-accent underline">Already have an account?</Link>}
        <Link href="/" className="text-text-muted underline">Back to home</Link>
      </div>
    </div>
  );
}
