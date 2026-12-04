import { handleApi } from "@/src/features/auth/server/access";
import { getMyNotifications } from "@/src/features/notifications/server/notifications";

export function GET() {
  return handleApi(async () => Response.json(await getMyNotifications(), { headers: { "Cache-Control": "no-store" } }));
}
