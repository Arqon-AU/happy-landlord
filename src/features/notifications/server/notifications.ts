import "server-only";
import { createSalesServerClient } from "@/src/lib/supabase/sales-server";
import { AccessError, getCurrentUserProfile } from "@/src/features/auth/server/access";

export type SalesNotification = {
  id: string;
  title: string;
  body: string;
  type: string;
  is_read: boolean;
  created_at: string;
  read_at: string | null;
};

export async function getMyNotifications() {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role === "admin" && actor.profile.status !== "approved") {
    throw new AccessError("Administrator access is inactive.", 403);
  }
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("notifications")
    .select("id, title, body, type, is_read, created_at, read_at")
    .eq("recipient_user_id", actor.userId).order("created_at", { ascending: false }).limit(50);
  if (error) throw new AccessError("Unable to load notifications.", 503);
  const { count, error: countError } = await sales.from("notifications")
    .select("id", { count: "exact", head: true })
    .eq("recipient_user_id", actor.userId).eq("is_read", false);
  if (countError) throw new AccessError("Unable to count unread notifications.", 503);
  const notifications = (data ?? []) as SalesNotification[];
  return { notifications, unreadCount: count ?? 0 };
}

export async function markMyNotificationRead(id: string) {
  const actor = await getCurrentUserProfile();
  if (actor.profile.role === "admin" && actor.profile.status !== "approved") {
    throw new AccessError("Administrator access is inactive.", 403);
  }
  const sales = await createSalesServerClient();
  const { data, error } = await sales.from("notifications")
    .update({ is_read: true, read_at: new Date().toISOString() })
    .eq("id", id).eq("recipient_user_id", actor.userId)
    .select("id").maybeSingle();
  if (error) throw new AccessError("Unable to mark notification as read.", 503);
  if (!data) throw new AccessError("Notification not found.", 404);
}
