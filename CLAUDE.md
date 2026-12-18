# yaroslavyermilov.io — agent guide

This file is loaded automatically into Claude Code's context. Read it before
making changes. The conventions here are deliberate; deviating from them
costs more than following them.

## What this repo is

A long-lived personal site (5+ year horizon) for Yaroslav Yermilov. Hosts
blog posts in EN + UA, embedded interactive demos, and a list of conference
talks. Co-developed with Claude Code, so the
architecture intentionally favors the lowest-magic path.

## Stack

- **Astro 5 (SSR)** at `apps/web/` — Node adapter (`@astrojs/node`, standalone),
  `output: 'server'`. Content routes keep `export const prerender = true`, so pages
  still build to static HTML in `dist/client`; only unmatched paths hit the server
  at runtime (TypeScript strict, MDX, React 19 islands).
- **Hono on Bun** API at `apps/api/` — a ready-to-grow backend skeleton (pino
  logging, zod env, `/api/healthz`); Drizzle + Postgres wired, no feature endpoints yet.
- **Tailwind CSS v4** via `@tailwindcss/vite`; tokens live in CSS, not in a config file.
- **pnpm workspaces** — `apps/web`, `apps/api`, `packages/shared-*`,
  `packages/db-schema`, `packages/api-types`.
- **Pagefind** static search built post-build (indexes `dist/client`).
- **Railway** deploy — `nixpacks.toml` + `railway.json` per service (web + api +
  Postgres), the pnpm-monorepo pattern from juggernaut (see the `railway` skill).
- Node 22+ (Bun for the API), pnpm 9.x.

## Architecture — repo split + SSR redirects

This repo (`yaroslavyermilov.io`) is the **personal site**, migrated off GitHub
Pages onto Railway so it can grow a backend. The old **`yermilov.github.io`** repo
is now a tiny **redirect stub** (its page 302s here) and, with its custom domain
detached, natively hosts the **presentation decks** at `yermilov.github.io/<name>`
(each its own Pages repo, untouched).

**Presentation redirects (requirement 5):** `apps/web/src/middleware.ts` runs on
every request (that's why the site is SSR) — a request to `/<slug>` for a known
presentation (`apps/web/src/config/presentations.ts`) **302-redirects to
`https://yermilov.github.io/<slug>`**; every other path renders the site. The 404
route is on-demand (`prerender = false`) so the middleware fires for slugs that
aren't routes here. Adding a talk = one line in `presentations.ts`.

## The 3-tier interactivity rule — load-bearing

```
Tier 1 — MDX island
  Calculators, tiny charts, inline visualizations, deterministic
  generative-art stills.
  React component imported into .mdx and rendered with
  <X client:visible /> (or client:load).
  Shares site Tailwind, typography, theme.
  No frame loop, no audio, no input capture, no fullscreen.

Tier 2 — Astro lab page
  Standalone medium visualizations (D3 dashboards, longer interactive
  demos).
  Lives at /{locale}/lab/<slug>, lazy-loaded React island, no iframe.
  Inherits theme-lab class so it can be louder than the reading surface.

Tier 3 — Sandboxed iframe
  Anything with a render loop, audio, input capture, fullscreen, or
  pointer lock — even if "tiny".
  The interactive app is a self-contained static bundle (its own
  index.html + assets) served from apps/web/public/, hosted inside an
  <iframe sandbox=…> by whatever page embeds it. The iframe boundary is
  the point: input capture and global state stay isolated from the
  site, and tearing down the iframe fully resets the app.
  (The former apps/game-* + /games/ route machinery was removed
  2026-07 without ever shipping a game; the retro-games lab embeds its
  per-game bundles this way instead.)

Decision rule:
  has frame loop OR audio OR input handlers OR fullscreen OR pointer lock?
    yes → Tier 3, no exceptions.
  is it a standalone medium-sized visualization?
    yes → Tier 2.
  otherwise → Tier 1.
```

If unsure, default to Tier 3 — it's the least likely to cause site-wide
regressions.

## Path aliases

Always reference these instead of relative paths from outside `apps/web/src/`:

```
@components/*  apps/web/src/components/*
@layouts/*     apps/web/src/layouts/*
@content/*     apps/web/src/content/*
@lib/*         apps/web/src/lib/*
@styles/*      apps/web/src/styles/*
```

## URL convention — frozen

`/{locale}/{section}/{stable-slug}/` with trailing slash. Locales:
`en` (default), `ua`. (We use `ua` rather than the ISO 639-1 `uk`
because "UK" reads as United Kingdom to Ukrainian readers. The
`uk-UA` BCP 47 tag still lives behind `bcp47Locale()` for `<html lang>`,
hreflang, og:locale, and Intl APIs — see `apps/web/src/lib/i18n.ts`.)
Slugs are forever — never derive them from titles or dates.

## Site IA — the Field Journal sections

Top navigation has four sections, each a "volume" of one shared
timeline design (`@components/Timeline.astro` — spine, square nodes,
mono date stamps, serif year milestones):

- `/{locale}/writing-talking/` — posts + talks merged, with static
  sub-routes `writing/`, `talking/`, and `kit/` (the about-me kit)
- `/{locale}/books/` — the LIVE shelf (replaced `/inspiration/`, which now
  redirects here): "reading now" + every finished book in Yarik's own ranking,
  with his feedback folded under each ranked book (no per-book pages; the old
  `/books/<slug>/` URLs redirect here). Rendered on request (`prerender = false`) from juggernaut's
  `/books` miniapp via `@lib/shelf` — a server-side fetch of
  `JUGGERNAUT_BOOKS_URL` with the bearer `JUGGERNAUT_BOOKS_TOKEN` (Railway env
  on the web service; the token must never reach a client island), cached 10
  minutes, last good copy served when juggernaut is down. The feedback is
  markdown kept in juggernaut's book summary (book sheet, or the
  `books_set_summary` MCP tool), not here; the page renders it via `marked`
  with raw HTML escaped. The `books` content collection now only backs the home
  page's "From the shelf" card.
- `/{locale}/personal/` — photo moments (standalone gallery entries +
  talk photos, grouped by day+caption)
- `/{locale}/workshop/` — workshop prospectus + LinkedIn DM CTA

Detail URLs are unchanged and frozen: `/blog/<slug>/`, `/talks/<slug>/`.
`/books/<slug>/` was retired on Yarik's request (2026-10-13) and every old slug
redirects to `/books/` (`bookPageRedirects` in `astro.config.ts`). Old landing pages (`/blog/`, `/talks/`, `/inspiration/`,
`/gallery/`, `/conference-kit/`) are meta-refresh redirects enumerated
per locale in `astro.config.ts` — static builds can't expand `[locale]`
params in redirect-only routes, so they're listed explicitly.

## Social cards & favicon

Every page gets a build-time OG image from the static endpoint
`apps/web/src/pages/og/[card].png.ts` (satori + resvg, rendered in the
Field Journal identity via `@lib/og-card.ts`). New posts/talks/books get
cards automatically; pages pass `ogImage` down to `BaseLayout`. Satori
constraints worth knowing: Newsreader has no Cyrillic (UA titles use
PT Serif), only `.woff` static fonts work (no woff2/variable), and the
mono subsets lack dingbats/arrows — draw shapes with divs instead.

The favicon set (`favicon.svg`, `favicon-48.png`, `apple-touch-icon.png`
in `apps/web/public/`) is the «Є» mark, generated by
`node apps/web/scripts/build-favicons.ts` — re-run and commit outputs
only when the mark changes.

## Content schemas

Defined in `apps/web/src/content/config.ts`. Every post carries:

- `slug` (stable, forever)
- `canonicalSlug` (joins translations across languages)
- `language` (`en` | `ua`)
- `translations` (`{ en?: slug, ua?: slug }`) — explicit cross-language map

A post can exist in EN, UA, or both. Joining is by `canonicalSlug`, not by
file path. If only one language exists, the locale switcher disables the
other side and the missing-locale URL renders the original-language body
inside the requested-locale shell with a "Translation pending" banner.

## How to add a new blog post

```
apps/web/src/content/posts/{en|ua}/<stable-slug>.mdx
```

Frontmatter (minimal):

```yaml
---
title: "..."
slug: "stable-slug"
canonicalSlug: "stable-slug"   # same across translations
language: "en"                  # or "ua"
publishedAt: 2026-04-27
summary: "One sentence."
translations:
  en: "stable-slug"
  ua: "stable-slug-ua"          # only if a UA version exists
---
```

A Tier-1 island goes inline:

```mdx
import MyChart from "@components/post/MyChart.tsx";

<MyChart client:visible />
```

## How to add a new lab entry (Tier 2)

```
apps/web/src/content/labs/{en,ua}/<slug>.mdx
```

Frontmatter must include `islandComponent` pointing to a path under
`apps/web/src/components/lab/`. The body MDX renders inside the
inverted-theme `LabLayout`.

`cover` is shown on the lab index cropped to a centred 4:5 portrait, so draw it at
that ratio: the subject of a wide screenshot is cut off.
For `fullBleed` labs, `LabLayout` renders a visually hidden title and summary so
Pagefind can index even client-only islands. Write a descriptive `summary` in both
locales.

## How to announce an upcoming talk

```
apps/web/src/content/announcements/<stable-slug>.md
```

An appearance that hasn't happened yet. It needs no code: `UpcomingAppearances.astro`
(home + writing-talking) and `/{locale}/announcements/<slug>/` both pick the file up,
and `getAnnouncements()` **hides it by date on its own** the day after `endDate ?? date`
— nobody deletes it. The detail page outlives that (`getAllAnnouncements`), because
slugs are forever. When the talk is delivered and a `talks/` entry lands, set
`talkSlug` so the two records de-duplicate into one appearance.

Only `title`, `event` and `date` are required; `summary`/`abstract` are optional on
purpose (a conference often announces a speaker before the programme). `*Uk` fields
override on `/ua/`, and `coverAlt` is REQUIRED whenever `cover` is set — the schema
`.refine()` fails the build otherwise.

⚠️ **Paragraphs in a `>-` folded scalar need TWO blank lines, not one.** The detail page
splits `abstract` on `/\n\n+/`, but YAML folding turns a single blank line into ONE
`\n` — so a normally-spaced abstract silently renders as one run-on paragraph, with no
error anywhere. Copy the spacing from an existing announcement, and check the built
page rather than the source.

## How to turn a delivered announcement into a talk page

```
apps/web/src/content/talks/<same-slug>.md   # + talkSlug in the announcement
apps/web/public/talks/<slug>/NN.jpg         # photos; feedback/<name>.jpg avatars
```

Copy the shape of `talks/dou-day-2026.md`. `abstract` is REQUIRED on a talk even
though an announcement may omit it, so write one if there is nothing to carry
over. A new deck also needs its line in `config/presentations.ts`. Where the
material comes from:

- **Photos**: look in the owner's mail for the organisers' post-event letter; it
  usually links an official Drive gallery. A publicly shared file downloads with
  `curl -L "https://drive.google.com/thumbnail?id=<ID>&sz=w1600"`. A reachable
  link is not permission. If the organisers' terms restrict reuse, do not
  publish. Unless they explicitly allow republication on this site, that is the
  owner's call: quote what the terms or the invitation actually say in your
  report, publish only on the owner's request for these photos, and keep the
  organisers' watermark. Confirm who is in a
  shot from context (slides, name banner, badge, session screen).
- **Feedback**: search LinkedIn posts for the conference name plus the speaker's
  surname (read-only). Quote verbatim and link the post.
- **`photoBursts`** is a hand-written list of groups, each holding paths copied
  verbatim from `photos`; every group becomes one carousel tile on `/personal`
  and an unlisted photo gets its own. Nothing inspects the images, so open them
  and group only near-identical shots (leave wide or slide-backed ones out).

## Files NEVER edit by hand

- `apps/web/public/pagefind/` — Pagefind index (rebuilt every build).

## Common commands

```
pnpm install                        # install all workspaces
pnpm dev                            # Astro dev server (apps/web)
pnpm build                          # full web build (Astro SSR + pagefind)
pnpm --filter web typecheck         # astro check
pnpm design:check                   # Impeccable detector over apps/web/src (see below)
pnpm --filter @yermilov/api dev     # API dev (Bun --watch) on :3001
pnpm --filter @yermilov/api typecheck
```

**`pnpm design:check` runs Impeccable's detector** with no LLM, no API key and no quota, so it costs
nothing per run — put it next to typecheck before every commit.
⚠️ **Scope, measured not assumed:** it catches **generic AI-UI tells**, not Tactile Workbench token
adherence — 3.3.1 only loads a design system from YAML frontmatter in `DESIGN.md` or a
`.impeccable/design.json`, and this repo has neither, so off-system colours/fonts/radii pass silently.
Treat it as a slop filter; adding that metadata is what would make token rules mechanical. The baseline is **zero findings**, and the gate is proven to bite (a probe with
`border-left: 6px solid red` and an empty `<img src>` exits 2). It is a **locked devDependency**, not
an `npx` call, so the gate is reproducible offline — at two costs worth knowing: it pulls
**puppeteer + a Chrome download** (its URL-scanning mode; we only scan files), and it declares
**node >= 22.12**.

Waive a finding **inline, with a reason** — the waiver then travels with the code it explains and is
visible in review. `.impeccable/config.json` is now TRACKED (only the hook cache stays ignored) so a
config-level waiver is reviewable too rather than silently changing what the gate sees on one
machine; prefer inline anyway. Two gotchas that cost time when this was wired:
the directive must be on **one line, immediately above** the offending line (inside a multi-line
comment it lands on the wrong line and silently does nothing); and the current waivers are all
scope/heuristic limits, not defects — `broken-image` fires on the lightbox `src=""` that JS fills,
`single-font` judges `BaseLayout.astro` alone while the real Newsreader + JetBrains Mono pairing
lives in `styles/tokens.css`, and `side-tab` fires on **blockquotes**, where a left rule is
typographic convention rather than the coloured-card tell the rule targets.

Serve the built site locally the way Railway does:
`cd apps/web && node ./dist/server/entry.mjs`

## Analytics

Privacy-friendly analytics via [Plausible](https://plausible.io) (cookieless,
no consent banner needed). The tracking snippet lives in the `<head>` of
`apps/web/src/layouts/BaseLayout.astro`, so it covers every page.

- Gated behind `import.meta.env.PROD` — dev/preview traffic is never counted.
- Uses the modern `pa-<id>.js` script with outbound links, file downloads,
  and form submissions tracking bundled in.
- Dashboard: https://plausible.io/yaroslavyermilov.io (account-gated).

To track a **custom event**, call `plausible('EventName')` from any client
script or island; the `window.plausible` queue is initialized by the snippet.
To change which optional measurements are on, re-copy the snippet from the
Plausible site settings — the `pa-<id>.js` URL bundles that config server-side.

## Gotchas

- **Tailwind v4**: configuration is CSS, not JS. Tokens are in
  `apps/web/src/styles/tokens.css` (extends `@yermilov/shared-tokens`).
  Do NOT create a `tailwind.config.ts`.
- **React islands** must opt in to hydration with `client:*` directives.
  Default is server-only render.
- **i18n routes**: `prefixDefaultLocale: true`, so root `/` is a 308 redirect
  to `/en/`. Never link to a path without a locale prefix.
- **Trailing slashes**: enforced via `trailingSlash: 'always'` in
  `astro.config.ts`. Pagefind and the SSR 404 handler depend on this.
- **Draft posts**: in prod, `draft: true` on a post drops it from everything
  built through `isPublished` (`@lib/content`): the listings, RSS, `llms.txt`
  and its generated OG card. But the page itself is still built and reachable by
  URL, stays in the sitemap (its filter reads only `src/content/labs`), and is in
  Pagefind search. It is not an embargo: keep anything unapproved out of the
  repo. The listings fall back across locales, so clearing `draft` on one
  translation lists the post everywhere; clear it on each translation you want
  shown in its own language.
- **Unlisted labs**: `draft: true` on a lab means unlisted, not unpublished — the
  detail page is still built and anyone with the link can read it; only the index
  card (prod), the sitemap, Pagefind and search-engine indexing drop away. Mark
  BOTH locales, or the untranslated-fallback still lists the lab. Same caveat:
  it's obscurity, not access control.
