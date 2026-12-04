import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Privileged Key Manager reads only. Caller authorization stays in the feature data layer. */
export function createAuthAdminClient() {
  const url = process.env.NEXT_PUBLIC_AUTH_SUPABASE_URL;
  const key = process.env.AUTH_SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_AUTH_SUPABASE_URL and AUTH_SUPABASE_SECRET_KEY.");
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
