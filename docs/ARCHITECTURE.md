# Architecture

Only Good Games is one Next.js application. Operators are tenants. Games are modules. Demonstrations run in the browser.

## Request flow

```mermaid
flowchart LR
  visitor[Visitor] --> site[Next.js site]
  site --> catalog[Catalog and detail pages]
  site --> demo[Demo shell]
  demo --> module[Game module]
  partner[Partner user] --> auth[Supabase Auth]
  auth --> rls[Postgres RLS]
  rls --> org[Own organization only]
```

## Game modules

Each title under `src/games/<slug>` owns its configuration, demonstration component, pure logic, asset paths, audio cue names, types, version, and tests. Shared behavior stays in `src/shared`:

| Module | Responsibility |
| --- | --- |
| `game-container` | Fullscreen shell, stake panel, playfield |
| `asset-loading` | Model slots and existence checks |
| `graphics` | Shared 3D planet shader |
| `animation` | Reduced-motion preference |
| `audio` | Howler cues |
| `accessibility` | Credit formatting and stake presets |
| `demo-state` | Virtual-credit reducer |
| `errors` | Demonstration error boundary |
| `performance` | Frame-rate sample |
| `demo-server` | Contract for a future Node process |

`src/games/registry.ts` lazy-loads a demonstration so the homepage does not download Pixi or Three until a demo opens.

## Credits

The reducer in `src/shared/demo-state/reducer.ts` is the only balance mutation. It can stake, pay a non-negative whole number, or reset to 1,000. There is no withdraw, deposit, or currency conversion. The shell prints the simulation label on every demonstration.

Round length and layouts are chosen in the browser. The copy on each game says so. These are evaluation tools, not a certified game engine.

## Tenancy

`supabase/migrations/20261130131754_initial_platform.sql` creates organizations, members, licenses, invoices, inquiries, sessions, tickets, and audit logs.

- Primary keys are UUIDs.
- Foreign keys are indexed.
- Row Level Security is enabled and forced.
- A partner reads rows for organizations where `organization_members` has an active membership.
- Super admins are `profiles.platform_role = 'super_admin'`. That column is not taken from editable user metadata. A trigger blocks partners from changing it.
- Helper functions live in the `private` schema, which the Data API does not expose.
- `regulatory_reviews` is not a column on `software_licenses`.

The anon key can insert a new inquiry and read published games. It cannot read organizations, invoices, or tickets.

## Future demonstration server

`src/shared/demo-server/contract.ts` describes a later Node.js process for persistent sessions. Phase 1 does not call it. That process must keep the same rule: virtual credits only.

## Assets

Production art is swapped by dropping files into `public/assets` at the paths in each game's `config.ts` and in `src/shared/asset-loading`. LIFTOFF renders a GLB from `/assets/models/rocket/spacecraft.glb` when that file exists. Until that model, environment HDR, and flame texture are supplied, the demonstration draws an original animated rocket mesh, Earth, clouds, and engine flames in React Three Fiber. Cover art is original generated imagery. It is not a substitute for the production model.

## Deployment

Netlify builds with `npm run build` and publishes `.next`, using the Next.js runtime. See `netlify.toml`.
