# Implementation plan

The brand in `src/config/brand.ts` is temporary. The product is a software studio: original browser games, licensed to operators, demonstrated with virtual credits.

## Phase 1 — Website

Done in this repository.

- Marketing site, catalog of 10 original titles, and reusable game detail pages.
- Demonstration route with a shared shell: loading state, fullscreen, sound, instructions, settings, virtual credits, keyboard and reduced-motion controls, and an exit back to the title.
- Rocket runs as a React Three Fiber scene. Plinko runs on PixiJS. The other titles use the same shell and their own modules.

## Phase 2 — Platform

Prepared, not fully operated.

- Supabase migration, RLS, and tenant helpers are in `supabase/migrations`.
- Partner login posts to Supabase Auth when the public env vars are present.
- `/partner` reads the signed-in user. Organization dashboards are not built yet.
- Apply the migration to a Supabase project and invite the first admin by setting `profiles.platform_role` to `super_admin` in SQL. Do not trust a value the user can edit in signup metadata.

## Phase 3 — Dashboards

Next build. Routes to add, all backed by the existing tables:

- Partner: `/partner/dashboard`, `/partner/games`, `/partner/demos`, `/partner/licenses`, `/partner/branding`, `/partner/documentation`, `/partner/billing`, `/partner/support`, `/partner/settings`
- Admin: `/admin`, `/admin/games`, `/admin/partners`, `/admin/licenses`, `/admin/versions`, `/admin/analytics`, `/admin/revenue`, `/admin/assets`, `/admin/support`, `/admin/settings`, `/admin/audit-logs`

Server components must check the session and the RLS-backed role before rendering an organization. Do not filter tenants only in the browser.

## Phase 4 — Rocket production art

Replace `/assets/models/rocket/spacecraft.glb` and the environment map. The scene already branches to the GLB when the file is present. Keep the mobile pixel ratio capped.

## Phase 5 — Shared framework

The shell, credit reducer, audio engine, and asset slots are already shared. Later games should add particles, skeletal clips, and GSAP camera beats through `src/shared` rather than copying them.

## Phase 6 — Remaining games

Each demonstration is playable. The next pass replaces placeholder interaction graphics with final 2D and 3D assets, one title at a time, without changing the credit reducer.

## Phase 7 — Commercial readiness

Before any operator launch, commission a security review of the RLS policies, an intellectual-property review of the art, and a legal review of the markets an operator wants to enter. Regulatory records stay in `regulatory_reviews`. Do not add deposits, withdrawals, or real-money settlement to this codebase as part of that review.
