# Happy Landlord web app standards

This is the working agreement for humans and AI agents changing this repository. Keep it current when a deliberate architecture decision changes. Check the code and installed package versions before applying any rule here; this document describes the current foundation, not a frozen technology plan.

## Product and source of truth

- This repository is the Happy Landlord **web app**. The sibling `../HLApp` project is the reference for brand assets, colors, spacing, radius, and existing product language. `../hl-web` supplied the original Key Manager landing and legal text. Adapt native UI to accessible web patterns; do not copy React Native code directly.
- Preserve existing behavior and conventions unless the request calls for a change. Do not invent product flows, permissions, database contracts, or backend integrations from a visual mockup.
- `app/globals.css` owns the brand color values and Tailwind theme tokens. `src/config/theme.ts` exposes CSS variable references for inline styles and the spacing/radius scale. Change both when a shared token is added or renamed.
- Web copies of the supplied assets live in `public/brand/`. `app/icon.svg` is the route icon. Keep source artwork intact unless a design request requires an edit.

## Current technology

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS 4 through the installed Turbopack loader, CSS variables |
| Client server-state | TanStack Query 5 and development-only Query Devtools |
| Authentication | Key Manager SMS OTP Auth with `@supabase/ssr` cookie sessions |
| Sales data | Separate Sales Supabase project; secret key on the server only |
| Linting | ESLint with `eslint-config-next`; exclude `supabase/` as in HLApp |
| Package manager | npm; commit `package-lock.json` with dependency changes |

Use the versions in `package.json` as authoritative. Before changing Next.js code, read the relevant guide in this project's `node_modules/next/dist/docs/`, as required by `AGENTS.md`. Follow upgrade reminders produced by this installed Next.js CLI. Do not replace the App Router with another router or add a second state/data library without a concrete need.

## Directory ownership

```text
app/                     URL routes, route layouts, metadata, loading/error UI, global CSS
public/brand/            Static brand assets copied for the web
src/components/layout/   Shared layout components and app-wide providers
src/components/ui/       Reusable, feature-neutral UI primitives
src/config/              Shared configuration and theme references
src/features/<feature>/  Feature-owned components, hooks, queries, types, and helpers
src/hooks/               Hooks genuinely shared across features
src/lib/query/           TanStack Query setup and cross-feature query helpers
src/lib/supabase/        Browser/server Supabase clients and session refresh
supabase/               Sales declarative schemas and versioned migrations
scripts/sales-db.mjs    Sales-only database CLI wrapper
src/lib/utils/           Small, feature-neutral utilities
src/types/               Types shared by multiple features
documents/               Repository architecture and working standards
```

Keep `app/` route files thin. Put reusable business UI and logic in the owning feature, with route-only components near the route when that is clearer. Promote code into `src/components`, `src/hooks`, `src/lib`, or `src/types` only after it is used across features. Add folders for real modules as they arrive; avoid empty abstractions and large barrel files.

Use `@/` imports for project-root paths. Use descriptive file names and consistent TypeScript names: `PascalCase` for components and types, `camelCase` for functions and hooks, and `use...` for hooks. Prefer named exports for reusable modules; route files follow Next.js default-export conventions.

## Server and client boundaries

- Pages and layouts are Server Components by default. Add `"use client"` at the smallest interactive boundary that needs hooks, browser APIs, context, or event handlers.
- Keep secrets, privileged data access, and authorization checks on the server. Never treat a hidden button or client-only check as authorization.
- Use server rendering for data needed to produce a route's first view. Use TanStack Query for client interactions, mutations, refetching, and cached server state. Keep query keys and query functions close to their feature.
- `src/lib/query/get-query-client.ts` creates a fresh client on the server and reuses one in the browser. `src/components/layout/app-providers.tsx` owns the client provider. When a route prefetches client data, place `HydrationBoundary` at the route that owns it and avoid leaking data between requests.
- Keep browser-only packages out of Server Components unless their documented integration supports that boundary. Validate inputs at the boundary where untrusted data enters.
- Key Manager Supabase owns Auth identity and its mobile app data. Sales data and Sales Portal roles/approval belong to the separate Sales Supabase project. An approved Key Manager administrator has global admin access; Key Manager agent approval never grants Sales access. Keep one SMS OTP sign-in for agents and admins. Registration metadata sets `registration_source: 'sales_portal'` so the Key Manager trigger can avoid creating a mobile access request.
- `src/features/auth/server/access.ts` owns verified identity and role checks. Protected route handlers repeat these checks. `src/features/sales/server/registration.ts` owns Sales RPC calls and approval services; profile and notification services live in their features. Do not accept user IDs, admin IDs, or roles from clients.
- Route handlers use `handleApi` as their shared exception boundary. Return responses for expected input validation failures; reserve `AccessError` for failures propagated from server services. Client forms display expected validation and API failures directly.
- `AUTH_SUPABASE_SECRET_KEY` is a server-only Key Manager key used only for approved admin lookup and applicant details. Ordinary personal profile reads/updates use the authenticated user's Key Manager client. Profile images use the private `profiles` bucket and `{uuid}/avatar.jpg` object path.
- `NEXT_PUBLIC_SALES_SUPABASE_URL` identifies the Sales project and may be public. `SALES_SUPABASE_SECRET_KEY` bypasses Sales RLS and must remain server-only. Use `src/lib/supabase/sales-server.ts` only from server data access code that verifies the Key Manager identity and authorizes each Sales operation. Return minimal data to UI components.
- `supabase/schemas/` describes the Sales schema; `supabase/migrations/` holds every applied change. Generate and review migration SQL before `db:push`. Never run Sales schema commands against Key Manager. Its migrations remain in `../HLApp`. See `documents/SUPABASE.md`.
- Legal revisions and canonical paths come from `src/features/legal/legal-documents.json`. See `documents/AUTH_AND_LEGAL.md` before changing signup or policy text.

## UI and accessibility

- Use the shared color tokens, spacing, and radius scale. Avoid scattered literal brand colors. Maintain the current light theme until a dark theme is specified and designed.
- Use semantic HTML, visible focus styles, labels for controls, useful image alternatives, and keyboard-accessible interactions. Preserve readable contrast and responsive layouts.
- Use `next/image` for content images where it helps sizing and loading. A decorative logo may use an empty `alt`; a meaningful logo needs an informative alternative. Avoid unnecessary client JavaScript for presentation-only UI.
- Keep loading, empty, error, and success states aligned with the feature's actual data flow. Do not present placeholder data as real data.

## Change workflow for AI agents

1. Read `AGENTS.md`, this document, and the relevant code before editing. Check the worktree for user changes and preserve them.
2. For Next.js APIs, read the installed local guide. For other changing library APIs, consult their current official documentation when needed.
3. Make the smallest coherent change in the owning route or feature. Update this document when the change establishes a new project-wide convention.
4. Run checks appropriate to the change: `npm run lint`, `npx tsc --noEmit`, and `npm run build` for framework, dependency, or routing work. Add meaningful tests when behavior warrants them; do not add tests that merely restate markup or implementation.
5. Report what changed, what was verified, and any remaining limitation. Do not claim a check passed unless it ran successfully.

## Current limits

The business and Key Manager landing pages, shared privacy route, SMS authentication, Sales onboarding, and administrator approval views are established. Sales business tools remain to be implemented. Live operation requires the Key Manager server secret, its `registration_source` trigger migration, and configured SMS delivery.
