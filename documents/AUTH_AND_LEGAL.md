# Authentication and legal rollout

The web app uses the Key Manager Supabase project for SMS OTP Auth. Browser and server cookie clients are in `src/lib/supabase/`. `proxy.ts` refreshes sessions. Everyone signs in through `/login`. Protected operations call `getUser()` and read the common profile on the server. Approved Key Manager administrators have global access; agent approval in Key Manager does not grant Sales access. Sales profiles and requests live in the separate Sales project.

## Signup and onboarding

Set `NEXT_PUBLIC_AUTH_SUPABASE_URL` and `NEXT_PUBLIC_AUTH_SUPABASE_PUBLISHABLE_KEY` to the Key Manager project's public values. Set `AUTH_SUPABASE_SECRET_KEY` to its server-only secret for trusted administrator lookups. Set `NEXT_PUBLIC_SALES_SUPABASE_URL` and `SALES_SUPABASE_SECRET_KEY` to the separate Sales project. The two project URLs are public; never expose either secret in a `NEXT_PUBLIC_` variable.

Enable phone authentication and configure SMS delivery in Key Manager Supabase Auth. Login calls `signInWithOtp` with `shouldCreateUser: false`. Sales registration calls it with `shouldCreateUser: true`, `full_name`, and `registration_source: 'sales_portal'`. Both verify the SMS code with `verifyOtp({ type: 'sms' })`. Registration explicitly submits the Sales RPC request after verification; an ordinary sign-in never submits one. Existing users can choose Request Sales Access after sign-in.

Legacy email callback URLs can remain allowed while existing links expire:

- `http://localhost:3000/auth/callback`
- `https://happylandlord.com.au/auth/callback`

The corresponding Key Manager `handle_new_user()` change is present in HLApp's declarative schema but **has no migration in its repository yet**. Confirm it is deployed before production Sales registration; otherwise a new Sales user may also get a Key Manager access request. The Sales RPCs and tables are existing contracts and were not changed in this web implementation.

## Legal content

- `src/features/legal/legal-documents.json` is the canonical web manifest.
- Key Manager terms are at `/keymanager/terms` (revision `2026-06-18`).
- The shared privacy policy is at `/privacy` (revision `2026-12-03`).
- `src/config/site.ts` builds the signup privacy URL from that manifest and `https://happylandlord.com.au`.

The web signup records privacy acknowledgement metadata and requires a privacy checkbox. It does not ask Sales users to accept Key Manager terms. HLApp's latest `20261203000001_remove_signup_legal_tracking.sql` migration removes database-side signup legal validation and acknowledgements; do not describe the metadata as a trigger requirement. Coordinate any change to legal text or signup consent with the published documents and the separate Key Manager app.

## Account deletion

HLApp has a `delete_account` RPC that deletes the shared Auth identity. It does not coordinate deletion of the separate Sales records. This web app intentionally has no account-deletion action until cross-project cleanup is designed.
