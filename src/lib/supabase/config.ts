export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_AUTH_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_AUTH_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Set NEXT_PUBLIC_AUTH_SUPABASE_URL and NEXT_PUBLIC_AUTH_SUPABASE_PUBLISHABLE_KEY.");
  }
  return { url, key };
}
