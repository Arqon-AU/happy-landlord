import { handleApi } from "@/src/features/auth/server/access";
import { assertSameOrigin, assertUuid, readJsonObject } from "@/src/features/auth/server/request";
import { setSalesAgentActive } from "@/src/features/sales/server/registration";

export function PATCH(request: Request) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const body = await readJsonObject(request);
    const userId = assertUuid(body.userId);
    if (typeof body.active !== "boolean") return Response.json({ error: "Invalid access state." }, { status: 400 });
    await setSalesAgentActive(userId, body.active);
    return Response.json({ ok: true });
  });
}
