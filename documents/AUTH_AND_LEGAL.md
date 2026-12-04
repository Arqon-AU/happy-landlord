# Authentication and legal rollout

The web app uses the Key Manager Supabase project for Auth. Browser and server cookie clients are in `src/lib/supabase/`. `proxy.ts` refreshes sessions. Everyone signs in through `/login`, and `/portal` verifies Key Manager Auth claims. Sales Portal roles and approval must come from the separate Sales project. A Key Manager `profiles` row does not grant Sales access.

## Signup and redirects

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the Key Manager project's public values. Set `SALES_SUPABASE_URL` and `SALES_SUPABASE_SECRET_KEY` to the separate Sales project on the server only. Never expose the Sales secret in a `NEXT_PUBLIC_` variable.

Allow these redirect URLs in the Key Manager Supabase Auth dashboard:

- `http://localhost:3000/auth/callback`
- `https://happylandlord.com.au/auth/callback`

Email confirmation and magic links exchange their code for a cookie session at `/auth/callback`. Magic sign-in does not create a new account. Web signup sets `registration_source: 'sales_portal'` in Auth user metadata. The corresponding Key Manager `handle_new_user()` change is currently present in HLApp's declarative schema but **has no migration yet**. Until that migration is generated, reviewed, and applied in HLApp, the deployed trigger may still create a Key Manager access request for a Sales signup. Sales registration and approval need their own Sales database workflow; the current `/portal` deliberately does not infer authorization from Key Manager's profile.

## Legal content

- `src/features/legal/legal-documents.json` is the canonical web manifest.
- Key Manager terms are at `/keymanager/terms` (revision `2026-06-18`).
- The shared privacy policy is at `/privacy` (revision `2026-12-03`).
- `src/config/site.ts` builds the signup privacy URL from that manifest and `https://happylandlord.com.au`.

The web signup records privacy acknowledgement metadata and requires a privacy checkbox. It does not ask Sales users to accept Key Manager terms. HLApp's latest `20261203000001_remove_signup_legal_tracking.sql` migration removes database-side signup legal validation and acknowledgements; do not describe the metadata as a trigger requirement. Coordinate any change to legal text or signup consent with the published documents and the separate Key Manager app.
