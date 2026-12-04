"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/src/lib/supabase/browser";
import { SIGNUP_PRIVACY } from "@/src/config/site";
import { normalizePhone } from "./phone";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = "/portal";
  const [phone, setPhone] = useState("");
  const [verifiedPhone, setVerifiedPhone] = useState("");
  const [code, setCode] = useState("");
  const [fullName, setFullName] = useState("");
  const [codeSent, setCodeSent] = useState(false);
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
      if (!codeSent) {
        const normalized = normalizePhone(phone);
        if (mode === "signup" && fullName.trim().length < 2) {
          setError("Enter your full name.");
          return;
        }
        const { error: authError } = await supabase.auth.signInWithOtp({
          phone: normalized,
          options: {
            shouldCreateUser: mode === "signup",
            data: mode === "signup" ? {
              full_name: fullName.trim(),
              registration_source: "sales_portal",
              privacy_notice_acknowledged: true,
              privacy_policy_revision: SIGNUP_PRIVACY.privacyRevision,
              privacy_policy_url: SIGNUP_PRIVACY.privacyUrl,
            } : undefined,
          },
        });
        if (authError) {
          setError("Could not send an SMS code. Check the number and try again.");
          return;
        }
        setVerifiedPhone(normalized);
        setCodeSent(true);
        setMessage("Enter the SMS code sent to your phone.");
      } else {
        if (!/^\d{6}$/.test(code.trim())) {
          setError("Enter the six-digit SMS code.");
          return;
        }
        const { error: authError } = await supabase.auth.verifyOtp({ phone: verifiedPhone, token: code.trim(), type: "sms" });
        if (authError) {
          setError("The SMS code is invalid or expired. Request a new code and try again.");
          return;
        }
        if (mode === "signup") {
          // This is an explicit request to join Sales, unlike a normal sign-in.
          const response = await fetch("/api/sales/registration", {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: null }),
          });
          if (!response.ok) {
            const result = await response.json().catch(() => ({}));
            setError(`Signed in, but your Sales request was not submitted: ${result.error ?? "Please try again."}`);
            return;
          }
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
      <p className="text-sm font-semibold uppercase tracking-widest text-info">{mode === "signup" ? "Sales access" : "Sign in"}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-accent">{mode === "signup" ? "Request Sales access" : "Welcome back"}</h1>
      <p className="mt-3 leading-7 text-text-muted">{mode === "signup" ? "Use your existing Happy Landlord phone number or register a new account." : "Sign in with the phone number on your Happy Landlord account."}</p>
      {params.get("error") && <p role="alert" className="mt-5 rounded-lg bg-danger-soft p-3 text-sm text-danger">Your session could not be confirmed. Request a new code.</p>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {!codeSent && mode === "signup" && <label className="block text-sm font-medium">Full name<input required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>}
        {!codeSent && <label className="block text-sm font-medium">Phone number<input required type="tel" autoComplete="tel" placeholder="04xx xxx xxx" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>}
        {codeSent && <label className="block text-sm font-medium">SMS code<input required inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" value={code} onChange={(event) => setCode(event.target.value)} className="mt-2 w-full rounded-xl border border-border-strong px-4 py-3 outline-none focus:border-accent" /></label>}
        {!codeSent && mode === "signup" && <label className="flex items-start gap-3 text-sm leading-6 text-text-muted"><input required type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-accent" /><span>I acknowledge the <Link href="/privacy" className="font-semibold text-accent underline">privacy policy</Link>.</span></label>}
        {error && <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm text-danger">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-success-soft p-3 text-sm text-success">{message}</p>}
        <button disabled={busy} className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-primary-text hover:bg-primary-light disabled:opacity-60">{busy ? "Please wait…" : codeSent ? "Verify code" : "Send SMS code"}</button>
      </form>
      {codeSent && <button type="button" disabled={busy} onClick={() => { setCodeSent(false); setCode(""); setMessage(""); }} className="mt-4 text-sm font-semibold text-accent underline">Change phone or resend code</button>}
      {codeSent && error && <Link href="/portal" className="ml-4 text-sm font-semibold text-accent underline">Open portal</Link>}
      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
        {mode === "login" ? <Link href="/signup" className="font-semibold text-accent underline">Request access</Link> : <Link href="/login" className="font-semibold text-accent underline">Already have an account?</Link>}
        <Link href="/" className="text-text-muted underline">Back to home</Link>
      </div>
    </div>
  );
}
