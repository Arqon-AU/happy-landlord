import { getSalesPortalState, submitSalesRegistration } from "@/src/features/sales/server/registration";
import { handleApi } from "@/src/features/auth/server/access";
import { assertSameOrigin, readJsonObject } from "@/src/features/auth/server/request";

export function GET() {
  return handleApi(async () => Response.json(await getSalesPortalState(), { headers: { "Cache-Control": "no-store" } }));
}

export function POST(request: Request) {
  return handleApi(async () => {
    assertSameOrigin(request);
    const body = await readJsonObject(request);
    const message = body.message;
    if (message != null && (typeof message !== "string" || message.trim().length > 1000)) {
      return Response.json({ error: "Message must be under 1000 characters." }, { status: 400 });
    }
    return Response.json(await submitSalesRegistration(typeof message === "string" ? message.trim() || null : null));
  });
}
