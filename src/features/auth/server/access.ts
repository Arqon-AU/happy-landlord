import "server-only";
import { unstable_rethrow } from "next/navigation";
import { createClient as createAuthClient } from "@/src/lib/supabase/server";
import { createSalesServerClient } from "@/src/lib/supabase/sales-server";
import { resolveEffectiveRole } from "@/src/features/sales/view-state";

export type CommonProfile = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  profile_image: string | null;
  role: "agent" | "admin";
  status: "pending" | "approved" | "rejected" | "inactive";
};

export type SalesProfile = {
  id: string;
  role: "sales_agent";
  status: "pending" | "approved" | "rejected" | "inactive";
};

export class AccessError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function requireAuthenticatedUser() {
  const client = await createAuthClient();
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) throw new AccessError("Sign in required.", 401);
  return { client, userId: data.user.id };
}

export async function getCurrentUserProfile() {
  const actor = await requireAuthenticatedUser();
  const { data, error } = await actor.client.from("profiles")
    .select("id, full_name, email, phone, profile_image, role, status")
    .eq("id", actor.userId).maybeSingle();
  if (error || !data) throw new AccessError("Unable to verify your shared profile.", 503);
  return { ...actor, profile: data as CommonProfile };
}

export async function getEffectiveRole() {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role === "admin") {
    return { ...actor, role: resolveEffectiveRole(actor.profile, null), salesProfile: null };
  }
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("profiles").select("id, role, status")
    .eq("id", actor.userId).maybeSingle();
  if (error) throw new AccessError("Unable to verify Sales access.", 503);
  const salesProfile = data as SalesProfile | null;
  return { ...actor, role: resolveEffectiveRole(actor.profile, salesProfile), salesProfile };
}

export async function requireAdmin() {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role !== "admin" || actor.profile.status !== "approved") {
    throw new AccessError("Administrator access required.", 403);
  }
  return actor;
}

export async function requireSalesAgent() {
  const actor = await getEffectiveRole();
  if (actor.role !== "sales_agent") throw new AccessError("Approved Sales access required.", 403);
  return actor;
}

export function toErrorResponse(cause: unknown) {
  unstable_rethrow(cause);
  if (cause instanceof AccessError) {
    return Response.json({ error: cause.message }, { status: cause.status, headers: { "Cache-Control": "no-store" } });
  }
  console.error("Sales Portal operation failed", cause);
  return Response.json({ error: "Unable to complete the request. Please try again." }, { status: 500, headers: { "Cache-Control": "no-store" } });
}

export async function handleApi(action: () => Promise<Response>): Promise<Response> {
  try {
    return await action();
  } catch (cause) {
    return toErrorResponse(cause);
  }
}
