import { handleApi } from "@/src/features/auth/server/access";
import { assertSameOrigin, assertUuid } from "@/src/features/auth/server/request";
import { markMyNotificationRead } from "@/src/features/notifications/server/notifications";

export function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const { id } = await context.params;
    await markMyNotificationRead(assertUuid(id));
    return Response.json({ ok: true });
  });
}
