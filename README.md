# Happy Landlord web

Next.js 16 App Router foundation for the Happy Landlord web app. Brand colors, spacing, radii, and logo assets come from the sibling `../HLApp` project.

Project conventions for contributors and AI agents are in [documents/APP_STANDARDS.md](documents/APP_STANDARDS.md).

## Routes

- `/` — business landing page
- `/keymanager` — Key Manager product page
- `/keymanager/terms` — Key Manager terms
- `/privacy` — shared Happy Landlord privacy policy
- `/login`, `/signup` — shared email/password and magic-link sign-in, and agent registration
- `/portal` — protected portal; the approved profile role determines the view

## Run

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set the public Supabase URL and publishable key. Local development currently uses the same public Supabase project configuration as `../HLApp`; `.env.local` is ignored by Git. Add `http://localhost:3000/auth/callback` and the production callback URL to Supabase Auth's allowed redirect URLs before testing email confirmation or magic links. See [documents/AUTH_AND_LEGAL.md](documents/AUTH_AND_LEGAL.md) for the legal revision and deployment sequence.

## Structure

```text
app/                     Routes, layouts, metadata, and global CSS
public/brand/            Web copies of the mobile app's logo and splash assets
src/components/layout/   App-wide client providers and layout pieces
src/components/ui/       Reusable presentation components
src/config/              Shared configuration and theme references
src/features/            Feature code (auth, properties, keysets)
src/hooks/               Cross-feature client hooks
src/lib/query/           TanStack Query client and future query utilities
src/lib/utils/           Shared utility functions
src/types/               Cross-feature types
```

Keep route-specific UI near its route in `app/` or its feature in `src/features/`. Add feature folders as real product modules are built. Keep server-only data access in server modules; use TanStack Query for interactive client data, mutations, and cache invalidation. A query client is created per server request and reused in the browser. For server-prefetched queries, use TanStack's `HydrationBoundary` at the route that owns the data.

`app/globals.css` is the source of truth for colors and Tailwind utility tokens. `src/config/theme.ts` exposes the same colors as CSS variable references for component styles, plus the mobile app's spacing and radius scale. The current design follows the mobile app's light theme.
