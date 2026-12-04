import "server-only";
import { createSalesServerClient } from "@/src/lib/supabase/sales-server";
import { createAuthAdminClient } from "@/src/lib/supabase/auth-admin-server";
import { AccessError, getCurrentUserProfile, requireAdmin, type CommonProfile, type SalesProfile } from "@/src/features/auth/server/access";
import { resolveEffectiveRole } from "@/src/features/sales/view-state";

export type RegistrationRequest = {
  id: string;
  profile_id: string;
  status: "pending" | "approved" | "rejected";
  user_message: string | null;
  admin_note: string | null;
  created_at: string;
  reviewed_at: string | null;
};

export async function getSalesPortalState() {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role === "admin") {
    return { common: actor.profile, role: resolveEffectiveRole(actor.profile, null), salesProfile: null, request: null };
  }
  const sales = await createSalesServerClient();
  const { data: profile, error: profileError } = await sales.from("profiles")
    .select("id, role, status").eq("id", actor.userId).maybeSingle();
  if (profileError) throw new AccessError("Unable to load your Sales profile.", 503);
  let salesProfile = profile as SalesProfile | null;
  if (!salesProfile) {
    const { data, error } = await sales.rpc("provision_profile", { p_user_id: actor.userId });
    if (error || !data) throw new AccessError("Unable to provision your Sales profile.", 503);
    salesProfile = data as SalesProfile;
  }
  const { data: request, error: requestError } = await sales.from("registration_requests")
    .select("id, profile_id, status, user_message, admin_note, created_at, reviewed_at")
    .eq("profile_id", actor.userId).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (requestError) throw new AccessError("Unable to load your Sales request.", 503);
  return {
    common: actor.profile,
    role: resolveEffectiveRole(actor.profile, salesProfile),
    salesProfile,
    request: request as RegistrationRequest | null,
  };
}

export async function submitSalesRegistration(message: string | null) {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role === "admin") {
    if (actor.profile.status !== "approved") throw new AccessError("Administrator access is inactive.", 403);
    return { alreadyApproved: true };
  }
  const sales = await createSalesServerClient();
  const { data: existing, error: existingError } = await sales.from("profiles")
    .select("status").eq("id", actor.userId).maybeSingle();
  if (existingError) throw new AccessError("Unable to verify Sales access.", 503);
  if (existing?.status === "approved") return { alreadyApproved: true };
  const authAdmin = createAuthAdminClient();
  const { data: admins, error: adminsError } = await authAdmin.from("profiles")
    .select("id").eq("role", "admin").eq("status", "approved");
  if (adminsError) throw new AccessError("Unable to resolve administrators.", 503);
  const adminIds = (admins ?? []).map((admin) => admin.id as string);
  if (adminIds.length === 0) throw new AccessError("No active administrator is available to review Sales requests.", 503);
  const { data, error } = await sales.rpc("submit_registration_request", {
    p_user_id: actor.userId,
    p_admin_ids: adminIds,
    p_full_name: actor.profile.full_name,
    p_message: message,
  });
  if (error || !data) throw new AccessError("Unable to submit Sales request.", 503);
  return { requestId: data as string };
}

type Applicant = Pick<CommonProfile, "full_name" | "email" | "phone" | "profile_image"> & { imageUrl: string | null };
export type AdminRequest = RegistrationRequest & { applicant: Applicant | null };

async function applicantDetails(ids: string[]) {
  const authAdmin = createAuthAdminClient();
  const { data, error } = await authAdmin.from("profiles")
    .select("id, full_name, email, phone, profile_image").in("id", ids);
  if (error) throw new AccessError("Unable to load applicants.", 503);
  const details = await Promise.all((data ?? []).map(async (profile) => {
    const path = profile.profile_image?.replace(/^profiles\//, "");
    let imageUrl: string | null = null;
    if (path === `${profile.id}/avatar.jpg`) {
      const signed = await authAdmin.storage.from("profiles").createSignedUrl(path, 3600);
      imageUrl = signed.data?.signedUrl ?? null;
    }
    return [profile.id, { ...profile, imageUrl }] as const;
  }));
  return new Map(details);
}

export async function getAdminRequests() {
  await requireAdmin();
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("registration_requests")
    .select("id, profile_id, status, user_message, admin_note, created_at, reviewed_at")
    .order("created_at", { ascending: false }).limit(100);
  if (error) throw new AccessError("Unable to load registration requests.", 503);
  const requests = (data ?? []) as RegistrationRequest[];
  const ids = [...new Set(requests.map((request) => request.profile_id))];
  if (ids.length === 0) return [] as AdminRequest[];
  const profiles = await applicantDetails(ids);
  return requests.map((request) => ({ ...request, applicant: profiles.get(request.profile_id) ?? null }));
}

export async function getAdminAgents() {
  await requireAdmin();
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("profiles").select("id, role, status")
    .in("status", ["approved", "inactive"]).order("updated_at", { ascending: false }).limit(100);
  if (error) throw new AccessError("Unable to load Sales agents.", 503);
  const agents = (data ?? []) as SalesProfile[];
  if (agents.length === 0) return [];
  const people = await applicantDetails(agents.map((agent) => agent.id));
  return agents.map((agent) => ({ ...agent, applicant: people.get(agent.id) ?? null }));
}

export async function reviewRegistration(requestId: string, decision: "approve" | "reject", note: string | null) {
  const actor = await requireAdmin();
  const sales = await createSalesServerClient();
  const { error } = await sales.rpc(`${decision}_registration_request`, {
    p_request_id: requestId,
    p_admin_id: actor.userId,
    p_admin_note: note,
  });
  if (error) throw new AccessError("Request is no longer pending or could not be reviewed.", 409);
}

export async function setSalesAgentActive(userId: string, active: boolean) {
  const actor = await requireAdmin();
  if (userId === actor.userId) throw new AccessError("Administrators do not have Sales agent profiles.", 400);
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("profiles")
    .update({ status: active ? "approved" : "inactive" })
    .eq("id", userId).eq("role", "sales_agent")
    .eq("status", active ? "inactive" : "approved")
    .select("id").maybeSingle();
  if (error) throw new AccessError("Unable to update Sales access.", 503);
  if (!data) throw new AccessError("Sales agent not found in the expected state.", 409);
}
