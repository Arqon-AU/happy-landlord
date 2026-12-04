import { redirect, unstable_rethrow } from "next/navigation";
import { SiteHeader } from "@/src/components/layout/site-header";
import { SiteFooter } from "@/src/components/layout/site-footer";
import { SignOutButton } from "./sign-out-button";
import { AccessError } from "./server/access";
import { getSalesPortalState, getAdminRequests, getAdminAgents } from "@/src/features/sales/server/registration";
import { getMyNotifications } from "@/src/features/notifications/server/notifications";
import { getSignedProfileImageUrl } from "@/src/features/profile/server/profile";
import { RequestAccessForm, AdminRequestsPanel } from "@/src/features/sales/portal-actions";
import { NotificationsPanel } from "@/src/features/notifications/notifications-panel";
import { ProfilePanel } from "@/src/features/profile/profile-panel";
import { getPortalView } from "@/src/features/sales/view-state";

export async function PortalPage() {
  let state: Awaited<ReturnType<typeof getSalesPortalState>>;
  try { state = await getSalesPortalState(); }
  catch (cause) {
    unstable_rethrow(cause);
    if (cause instanceof AccessError && cause.status === 401) redirect("/login");
    return <PortalShell title="Unable to verify access"><p className="text-text-muted">Your identity or Sales access could not be loaded. Please refresh and try again.</p></PortalShell>;
  }

  const { common, salesProfile, request, role } = state;
  const view = getPortalView(common, salesProfile, request);
  if (view === "admin_restricted") {
    return <PortalShell title="Access restricted"><p className="text-text-muted">This administrator account is not active.</p></PortalShell>;
  }

  let notifications: Awaited<ReturnType<typeof getMyNotifications>> | null = null;
  let notificationError = false;
  let requests: Awaited<ReturnType<typeof getAdminRequests>> = [];
  let agents: Awaited<ReturnType<typeof getAdminAgents>> = [];
  let adminDataError = false;
  let imageUrl: string | null = null;
  try {
    notifications = await getMyNotifications();
  } catch (cause) {
    unstable_rethrow(cause);
    notificationError = true;
  }
  try { imageUrl = await getSignedProfileImageUrl(common.id, common.profile_image); }
  catch (cause) { unstable_rethrow(cause); }
  if (role === "admin") {
    try { [requests, agents] = await Promise.all([getAdminRequests(), getAdminAgents()]); }
    catch (cause) { unstable_rethrow(cause); adminDataError = true; }
  }

  const title = {
    admin: "Admin Portal", admin_restricted: "Access restricted", sales_agent: "Sales Agent Portal",
    request_access: "Request Sales Access", awaiting_approval: "Awaiting approval",
    rejected: "Sales access rejected", inactive: "Sales access inactive", unavailable: "Unable to verify Sales status",
  }[view];

  return (
    <PortalShell title={title}>
      {view === "admin" && (adminDataError ? <p className="mt-6 text-danger">Administrator records could not be loaded. Refresh to try again.</p> : <AdminRequestsPanel requests={requests} agents={agents} />)}
      {view === "sales_agent" && <p className="mt-6 text-text-muted">Your Sales access is approved. Business tools will appear here as they are added.</p>}
      {view === "rejected" && <div className="mt-6 rounded-card border border-border bg-surface p-6"><p>Your request was rejected.</p>{request?.admin_note && <p className="mt-2 text-text-muted">Administrator note: {request.admin_note}</p>}<RequestAccessForm label="Reapply for Sales Access" /></div>}
      {view === "inactive" && <div className="mt-6 rounded-card border border-border bg-surface p-6"><p>Your Sales access is inactive.</p><RequestAccessForm label="Request reactivation" /></div>}
      {view === "awaiting_approval" && <p className="mt-6 text-text-muted">Your Sales registration is awaiting administrator approval.</p>}
      {view === "request_access" && <div className="mt-6 rounded-card border border-border bg-surface p-6"><p>Your shared account is ready. Request Sales access when you are ready to join.</p><RequestAccessForm /></div>}
      {view === "unavailable" && <p className="mt-6 text-text-muted">Your Sales status could not be reconciled. Contact an administrator if this persists.</p>}
      <ProfilePanel profile={common} imageUrl={imageUrl} />
      {notificationError ? <p className="mt-10 text-danger">Notifications could not be loaded. Refresh to try again.</p> : notifications && <NotificationsPanel {...notifications} />}
    </PortalShell>
  );
}

function PortalShell({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-col"><SiteHeader /><main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8">
    <p className="text-sm font-semibold uppercase tracking-widest text-info">Sales Portal</p>
    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-accent">{title}</h1>
    {children}
    <div className="mt-8"><SignOutButton /></div>
  </main><SiteFooter /></div>;
}
