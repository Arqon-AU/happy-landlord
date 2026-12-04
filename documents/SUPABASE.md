# Supabase projects and database workflow

## Ownership

| Project | Purpose | Configuration | Migrations |
| --- | --- | --- | --- |
| Key Manager | Shared Auth identity and mobile app data | `NEXT_PUBLIC_AUTH_SUPABASE_URL`, `NEXT_PUBLIC_AUTH_SUPABASE_PUBLISHABLE_KEY`, server-only `AUTH_SUPABASE_SECRET_KEY` | `../HLApp/supabase/migrations/` |
| Sales | Sales Portal data, roles, and approvals | `NEXT_PUBLIC_SALES_SUPABASE_URL`, server-only `SALES_SUPABASE_SECRET_KEY` | This repo's `supabase/migrations/` |

The two URLs in `.env.local` must refer to different projects. `npm run db:check` verifies that without printing keys or project references. The Sales secret key bypasses RLS. Authenticate through Key Manager and authorize each Sales operation on the server before using it. Do not send that client or its key to browser code.

## Setup and change flow

1. Install dependencies with `npm install` to get the lockfile-backed Supabase CLI. Set `SUPABASE_ACCESS_TOKEN` for the Sales project. The API secret key is **not** a CLI management token. No database password is used in this workflow.
2. Run `npm run db:check`, `npm run db:link`, then `npm run db:status`. Like HLApp, the wrapper uses the linked project's `--remote` target. It also sets `SUPABASE_PROJECT_ID` from `NEXT_PUBLIC_SALES_SUPABASE_URL` to prevent accidentally targeting Key Manager. The scoped access token needs the CLI link permissions: Project settings, API keys, and API key secrets with read access. Database and migration permissions are needed for subsequent operations.
3. For a Sales project with existing schema and no local history, run `npm run db:baseline` once and review the generated migration. Then run `npm run db:pull` to populate the declarative `supabase/schemas/` tree. Do not invent a baseline from the Key Manager schema.
4. Edit the declarative Sales schema files. Run `npm run db:generate` to create a versioned migration; review the SQL, especially data changes, permissions, and destructive statements. Add manual data migration SQL when needed. Commit the schema and migration together.
5. Apply the reviewed migration locally or to staging first. `npm run db:push` applies pending migrations to the Sales remote; it does not directly apply schema files. Run `npm run db:status`, `npm run db:pull`, and `npm run db:types` after the remote is in sync.

`db:generate` stops when the diff engine flags destructive changes. The CLI may require Docker for some pull and local diff operations. Do not edit an already applied migration or use Studio/SQL editor for schema changes. `src/types/sales-database.ts` is generated from Sales when `db:types` can connect. No Sales schema or role contract was inferred from the unavailable remote project during this setup.

The `registration_source: 'sales_portal'` trigger change belongs to HLApp's Key Manager migrations. Generate, review, and deploy that migration there before relying on Sales-only signup behavior.
