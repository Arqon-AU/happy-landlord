import { handleApi } from "@/src/features/auth/server/access";
import { assertSameOrigin, assertUuid, readJsonObject } from "@/src/features/auth/server/request";
import { getAdminRequests, reviewRegistration } from "@/src/features/sales/server/registration";

export function GET() {
  return handleApi(async () => Response.json(await getAdminRequests(), { headers: { "Cache-Control": "no-store" } }));
}

export function POST(request: Request) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const body = await readJsonObject(request);
    const requestId = assertUuid(body.requestId);
    if (body.decision !== "approve" && body.decision !== "reject") return Response.json({ error: "Invalid decision." }, { status: 400 });
    if (body.note != null && (typeof body.note !== "string" || body.note.length > 1000)) return Response.json({ error: "Note must be under 1000 characters." }, { status: 400 });
    await reviewRegistration(requestId, body.decision, typeof body.note === "string" ? body.note.trim() || null : null);
    return Response.json({ ok: true });
  });
}
