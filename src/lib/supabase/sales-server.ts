import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

/**
 * Sales data lives in a different Supabase project from Key Manager Auth.
 * Call this only from an authorized server-side data access function. The
 * secret key bypasses Sales RLS, so every query must enforce its own access.
 */
export async function createSalesServerClient() {
  // Keep this module inside Next's server/request boundary.
  await cookies();

  const url = process.env.SALES_SUPABASE_URL;
  const key = process.env.SALES_SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Set SALES_SUPABASE_URL and SALES_SUPABASE_SECRET_KEY.");
  }

  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
