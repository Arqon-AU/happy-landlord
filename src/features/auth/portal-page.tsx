import { redirect } from "next/navigation";
import { createClient } from "@/src/lib/supabase/server";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";
import { SignOutButton } from "./sign-out-button";

export async function PortalPage() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (claimsError || !claims) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-info">Team portal</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-accent">Signed in</h1>
        <div className="mt-8 max-w-2xl rounded-card border border-border bg-surface p-8">
          <p className="leading-7 text-text-muted">
            Sales Portal access is being configured. Your Key Manager account does not determine Sales Portal approval.
          </p>
          <div className="mt-7"><SignOutButton /></div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
