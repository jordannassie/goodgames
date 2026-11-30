# Velora

Velora is a working name for a browser-game software studio. The studio licenses original HTML5 titles to operators. It does not operate a casino, accept wagers, or move player funds.

Public demonstrations use virtual credits. Those credits have no monetary value.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, and a small set of shadcn-style UI primitives. Games use React Three Fiber, PixiJS, GSAP-ready animation hooks, and Howler. Supabase is the planned auth and Postgres layer. Netlify is the frontend host.

## Install

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local site |
| `npm run build` | Production build |
| `npm test` | Logic tests for credits and each game |
| `npm run lint` | ESLint |

## Environment

See `.env.example`.

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` turn on partner login and saved inquiries.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only. The app does not read it in client code. Do not prefix it with `NEXT_PUBLIC_`.

Apply the database with the Supabase CLI when a project is linked:

```bash
npx supabase db push
```

The migration lives in `supabase/migrations`.

## Where to look

- Public pages: `src/app/(marketing)`
- Demonstrations: `src/app/demo/[slug]`
- Game modules: `src/games/*`
- Shared shell, audio, credits, and graphics: `src/shared`
- Brand name: `src/config/brand.ts`
- Catalog: `src/config/games.ts`
- Architecture and phases: `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION_PLAN.md`
- Art pipeline: `docs/ASSET_PIPELINE.md`

## Replacing the name

Change `src/config/brand.ts`. The navigation, metadata, footer, and legal pages read from that file.
