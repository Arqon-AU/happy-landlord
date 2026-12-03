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

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role, status")
    .eq("id", claims.sub)
    .single();

  const approved = !profileError && profile?.status === "approved";
  const role = profile?.role === "admin" || profile?.role === "agent" ? profile.role : null;
  const allowed = approved && role !== null;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-info">{allowed ? `${role === "admin" ? "Admin" : "Sales agent"} portal` : "Team portal"}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-accent">{allowed ? `Welcome${profile.full_name ? `, ${profile.full_name}` : ""}` : profileError ? "Unable to verify access" : approved ? "Access restricted" : "Access pending"}</h1>
        <div className="mt-8 max-w-2xl rounded-card border border-border bg-surface p-8">
          <p className="leading-7 text-text-muted">
            {profileError
              ? "We could not verify your portal access right now. Please try again later or contact an administrator."
              : allowed
              ? "Your account is approved. Portal tools will appear here as they are added."
              : approved
                ? "This account does not have an assigned portal role. Contact an administrator."
                : profile?.status === "rejected" || profile?.status === "inactive"
                  ? "This account is not active. Contact an administrator for help."
                  : "Your account is waiting for administrator approval."}
          </p>
          <div className="mt-7"><SignOutButton /></div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
