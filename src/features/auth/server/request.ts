import "server-only";
import { AccessError } from "./access";

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    throw new AccessError("Invalid request origin.", 403);
  }
}

export function assertUuid(value: unknown): string {
  if (typeof value !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
    throw new AccessError("Invalid identifier.", 400);
  }
  return value;
}

export async function readJsonObject(request: Request): Promise<Record<string, unknown>> {
  let value: unknown;
  try { value = await request.json(); }
  catch { throw new AccessError("Invalid JSON request.", 400); }
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new AccessError("Invalid request.", 400);
  }
  return value as Record<string, unknown>;
}
