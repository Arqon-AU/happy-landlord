import type { CommonProfile, SalesProfile } from "../auth/server/access";
import type { RegistrationRequest } from "./server/registration";

export function resolveEffectiveRole(
  common: Pick<CommonProfile, "role" | "status">,
  sales: Pick<SalesProfile, "role" | "status"> | null,
): "admin" | "sales_agent" | null {
  if (common.role === "admin") return common.status === "approved" ? "admin" : null;
  return sales?.role === "sales_agent" && sales.status === "approved" ? "sales_agent" : null;
}

export type PortalView = "admin" | "admin_restricted" | "sales_agent" | "request_access" | "awaiting_approval" | "rejected" | "inactive" | "unavailable";

export function getPortalView(
  common: Pick<CommonProfile, "role" | "status">,
  sales: Pick<SalesProfile, "role" | "status"> | null,
  request: Pick<RegistrationRequest, "status"> | null,
): PortalView {
  const role = resolveEffectiveRole(common, sales);
  if (role === "admin") return "admin";
  if (common.role === "admin") return "admin_restricted";
  if (role === "sales_agent") return "sales_agent";
  if (sales?.status === "rejected") return "rejected";
  if (sales?.status === "inactive") return "inactive";
  if (sales?.status === "pending" && request?.status === "pending") return "awaiting_approval";
  if (sales?.status === "pending" && !request) return "request_access";
  return "unavailable";
}
