# yaroslavyermilov.io

Personal site of Yaroslav Yermilov — blog (EN + UA), lab, talks.

Stack: Astro 5 (SSR, Node adapter) · Hono on Bun API · TypeScript strict · MDX ·
React 19 islands · Tailwind v4 · Pagefind · Drizzle/Postgres · pnpm workspaces ·
Railway.

## Quick start

```sh
corepack enable                        # if pnpm isn't installed
pnpm install
pnpm dev                               # site → http://localhost:4321
pnpm --filter @yermilov/api dev        # API  → http://localhost:3001
```

## Layout

```
apps/web/          Astro site (SSR, Node adapter) + presentation-redirect middleware
apps/api/          Hono on Bun API skeleton (pino, /api/healthz, Drizzle/Postgres)
packages/shared-*/ design tokens, eslint/tsconfig/prettier base
packages/db-schema, packages/api-types   shared backend schema + contracts
retro/             Turbo Pascal games toolchain (see retro/README.md)
docs/              agent and contributor docs (content recipes)
```

See `AGENTS.md` for the agent and developer guide (commands, the 3-tier interactivity
rule, the SSR redirects) and `docs/content.md` for adding content.

## Deploy

Hosted on **Railway** (auto-deploys on push to `main`), one service per app —
each built from its `apps/<app>/Dockerfile` with the repo root as context:

- **web** — `pnpm --filter web build` (Astro SSR → Pagefind), served by the Astro
  Node standalone server (`node ./dist/server/entry.mjs`), healthcheck `/en/`.
- **api** — `bun run src/index.ts`, healthcheck `/api/healthz`.
- **Postgres** — Railway add-on (wired when the first backend feature needs it).

The rest is settings of each Railway service, not files here:

| Setting | web | api |
| --- | --- | --- |
| variable `RAILWAY_DOCKERFILE_PATH` | `apps/web/Dockerfile` | `apps/api/Dockerfile` |
| healthcheck, timeout | `/en/`, 30 s | `/api/healthz`, 30 s |
| restart | on failure, up to 10 | on failure, up to 5 |
| watch paths | `/apps/web/**` | `/apps/api/**` |

A change outside the watch paths (`packages/`, `pnpm-lock.yaml`) deploys nothing by itself.

The Railway setup/ops procedure lives in the `railway` skill. (This repo used to
deploy to GitHub Pages; that workflow was removed in the Railway migration.)

## Presentations & the old repo

The old [`yermilov/yermilov.github.io`](https://github.com/yermilov/yermilov.github.io)
repo is now a redirect stub that 302s here, and — with its custom domain detached —
natively hosts the talk decks at `yermilov.github.io/<name>`. This site
302-redirects `/<name>` for known presentations back there (see
`apps/web/src/config/presentations.ts`). The 2017 Grain/Octopress blog archive
lives in [`yermilov/old-blog`](https://github.com/yermilov/old-blog), linked from
the About page.
