# Authentication and legal rollout

The web app uses the same Supabase project and `public.profiles` role/status model as `../HLApp`. Browser and server clients are in `src/lib/supabase/`. `proxy.ts` refreshes cookie sessions on auth and portal routes. Everyone signs in through `/login`; `/portal` verifies claims, reads the profile through RLS, and requires `status = approved`. The stored `agent` or `admin` role determines the portal view. Signup creates a pending agent request; it cannot grant administrator access.

## Public configuration

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` and in the deployment environment. Use the project's publishable or legacy anon key, never a service-role key. The local `.env.local` was populated from HLApp's public values and is ignored by Git.

Add these Supabase Auth redirect URLs in the dashboard:

- `http://localhost:3000/auth/callback`
- `https://happylandlord.com.au/auth/callback`

Email confirmations and magic links use `/auth/callback` to exchange their code for a cookie session. Magic sign-in does not create a new account. Password signup includes the legal acceptance metadata required by HLApp's `handle_new_user()` trigger.

## Legal sources and versions

- `src/features/legal/legal-documents.json` is the canonical web manifest.
- Key Manager terms retain revision `2026-06-18` and now live at `/keymanager/terms`.
- The shared privacy policy was broadened from the Key Manager policy and has revision `2026-12-03` at `/privacy`.
- `src/config/site.ts` builds the signup URLs from that manifest and `https://happylandlord.com.au`.
- HLApp's `constants/legal.ts` points to these URLs and revisions.
- HLApp's `supabase/migrations/20261203000001_shared_privacy_policy.sql` updates the signup trigger. It accepts both the new document bundle and the prior Netlify bundle so installed older mobile clients continue to register. The acknowledgement record stores the actual bundle submitted.

Add Supabase redirect URLs, apply the HLApp migration, deploy the new web pages at the canonical domain, then release the updated mobile client. The migration accepts the legacy bundle throughout this rollout. Do not edit an already applied migration. A later legal revision requires a new migration and a coordinated update to the manifest and HLApp constants.
