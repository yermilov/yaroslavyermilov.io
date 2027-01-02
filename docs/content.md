# Adding and editing content

Recipes for the content collections in `apps/web/src/content/` (schemas: `apps/web/src/content/config.ts`,
which is the authority when this file and it disagree).

## Translations, slugs and missing locales

- A file's URL slug is its **file name** (`postSlug()` / `labSlug()` in `apps/web/src/lib/content.ts`
  take the last segment of Astro's `entry.slug`). Do not put a `slug:` key in frontmatter: no schema
  declares one, and in Astro's content collections it would silently override the file-name slug
  and move a URL that must never move.
- `canonicalSlug` joins the EN and UA versions of one item; give both files the same value.
- An item can exist in EN, UA or both. If only one language exists, the missing-locale URL renders
  the original-language body inside the requested-locale shell. Posts also get a "Translation
  pending" banner there (`PostLayout`); labs show no notice.

## A new blog post

```
apps/web/src/content/posts/{en|ua}/<stable-slug>.mdx
```

Minimal frontmatter:

```yaml
---
title: "..."
canonicalSlug: "stable-slug"   # same in every language version
language: "en"                  # or "ua"
publishedAt: 2026-04-27
summary: "One sentence."
---
```

(`translations` is still in the schema but nothing reads it; the join is by `canonicalSlug`.)

A Tier-1 island goes inline (a new component; no post has one yet):

```mdx
import MyChart from "@components/post/MyChart.tsx";

<MyChart client:visible />
```

## A new lab entry (Tier 2)

```
apps/web/src/content/labs/{en,ua}/<slug>.mdx
```

The MDX body mounts the island itself: import it from `@components/lab/…` and render it with a
`client:*` directive. `islandComponent` in the frontmatter is metadata only; nothing renders from
it. `labs/en/weather.mdx` is a plain example:

```mdx
import WeatherWidget from '@components/lab/WeatherWidget.tsx';

<WeatherWidget client:load locale="en" />
```

The other optional keys (`fullBleed`, `hideTitle`, `hideLede`, `externalUrl`, …) are documented
in the `labs` schema; set only the ones the lab needs.

The body renders inside the inverted-theme `LabLayout`.

- A game (Tier 3) is one self-contained HTML file in `public/lab/<slug>/index.html`, framed by
  `@components/lab/GameFrame.astro`; `Sanchata.astro` is a plain example. The sandboxed frame has no
  origin, so modules, `fetch` and data files beside the game fail there; classic `<script src>` files
  do load. A game too big for one file ships its data that way. `Vinnytsia.astro` frames such a game from
  its own repo, [yermilov/vinnytsia](https://github.com/yermilov/vinnytsia), published by GitHub Pages:
  nothing of it is built here. A link in the game cannot open a new tab, and a plain one replaces the
  game, so put credits under the frame. In Chrome the frame can also be 0 px wide when the game's
  script starts, with no `resize` after: a canvas sized once stays black, so compare its size every
  frame, and check the game inside the built page.
- `cover` is shown on the lab index cropped to a centred 4:5 portrait, so draw it at that ratio:
  the subject of a wide screenshot is cut off.
- For `fullBleed` labs, `LabLayout` renders a visually hidden title and summary so Pagefind can
  index even client-only islands. Write a descriptive `summary` in both locales.

## Drafts

- **Posts**: in production, `draft: true` drops a post from everything built through `isPublished`
  (`@lib/content`): the listings, RSS, `llms.txt` and its generated OG card. But the page itself is
  still built and reachable by URL, stays in the sitemap (its filter reads only
  `src/content/labs`), and is in Pagefind search. It is not an embargo: keep anything unapproved
  out of the repo. The listings fall back across locales, so clearing `draft` on one translation
  lists the post everywhere; clear it on each translation you want shown in its own language.
- **Labs**: `draft: true` means unlisted, not unpublished. A lab with `externalUrl` has no detail
  page or sitemap URL at all; for any other lab the detail page is still built and
  anyone with the link can read it; only the index card (production), the sitemap, Pagefind and
  search-engine indexing drop away. When both locales exist, mark BOTH: drafts are filtered
  out before the locale fallback, so a published translation is still listed in both locales. When
  only one exists, its fallback URL in the other locale stays in the sitemap (`unlistedLabUrls` in
  `astro.config.ts` drops only the URLs of files marked `draft`). It is obscurity, not access
  control.

## Announcing an upcoming talk

```
apps/web/src/content/announcements/<stable-slug>.md
```

An appearance that hasn't happened yet. It needs no code: `UpcomingAppearances.astro`
(home + writing-talking) and `/{locale}/announcements/<slug>/` both pick the file up, and
`getAnnouncements()` **hides it by date on its own** the day after `endDate ?? date`; nobody
deletes it. The detail page outlives that (`getAllAnnouncements`), because slugs are forever. When
the talk is delivered and a `talks/` entry lands, set `talkSlug` so the two records de-duplicate
into one appearance.

Only `title`, `event` and `date` are required; `summary`/`abstract` are optional on purpose (a
conference often announces a speaker before the programme). `*Uk` fields override on `/ua/`, and
`coverAlt` is REQUIRED whenever `cover` is set: the schema `.refine()` fails the build otherwise.

⚠️ **Paragraphs in a `>-` folded scalar need TWO blank lines, not one.** The detail page splits
`abstract` on `/\n\n+/`, but YAML folding turns a single blank line into ONE `\n`, so a
normally-spaced abstract silently renders as one run-on paragraph, with no error anywhere. Copy the
spacing from an existing announcement, and check the built page rather than the source.

## Turning a delivered announcement into a talk page

```
apps/web/src/content/talks/<same-slug>.md   # + talkSlug in the announcement
apps/web/public/talks/<slug>/NN.jpg         # photos; feedback/<name>.jpg avatars
```

Copy the shape of `talks/dou-day-2026.md`. `abstract` is REQUIRED on a talk even though an
announcement may omit it, so write one if there is nothing to carry over. A new deck also needs its
line in `config/presentations.ts`. Where the material comes from:

- **Photos**: the organisers' post-event letter usually links an official gallery. A publicly
  shared Google Drive file downloads with
  `curl -L "https://drive.google.com/thumbnail?id=<ID>&sz=w1600"`. A reachable link is not
  permission. If the organisers' terms restrict reuse, do not publish. Unless they explicitly allow
  republication on this site, that is the owner's call: quote what the terms or the invitation
  actually say in your report, publish only on the owner's request for these photos, and keep the
  organisers' watermark. Confirm who is in a shot from context (slides, name banner, badge,
  session screen).
- **Feedback**: search LinkedIn posts for the conference name plus the speaker's surname
  (read-only). Quote verbatim and link the post.
- **`photoBursts`** is a hand-written list of groups, each holding paths copied verbatim from
  `photos`; every group becomes one carousel tile on `/personal` and an unlisted photo gets its
  own. Nothing inspects the images, so open them and group only near-identical shots (leave wide
  or slide-backed ones out).

## Books

- `/{locale}/books/` is not built from this repo's files. It renders on request
  (`prerender = false`) from an external shelf API through `@lib/shelf`, cached 10 minutes, with
  the last good copy served when the API is down. The book feedback text is edited in that source
  system, not here.
- `@lib/shelf` reads `JUGGERNAUT_BOOKS_URL` / `JUGGERNAUT_BOOKS_TOKEN` from `process.env` (Railway
  env on the web service). Call it only from server-rendered code: the token must never reach a
  client island, and in one the variables are undefined anyway.
- The `books` collection (`content/books/{en,ua}/`) still feeds the home page's "From the shelf"
  card and `llms.txt`, and the `en` file names generate the redirects for the retired
  `/books/<slug>/` pages (`bookPageRedirects` in `astro.config.ts`). Never delete a book file.

## Social cards

Build-time OG images come from `apps/web/src/pages/og/[card].png.ts` (satori + resvg, drawn by
`@lib/og-card.ts`): one per section, and one per post, talk and announcement, made automatically.
Labs and `externalUrl` talks get no card of their own, and the post card id carries no locale, so
an EN and a UA post with the same file name share one card.

Messengers cache a card by its image URL. The home card, which every page without its own `ogImage`
uses, therefore carries `?v=<hash of role + title>` (`BaseLayout.astro`). The other cards have
stable URLs, so changing one of their titles leaves the old picture in already-cached previews.

Satori constraints:
Newsreader has no Cyrillic (UA titles use PT Serif), only static `.woff` fonts work (no woff2 or
variable fonts), and the mono subsets lack dingbats and arrows, so draw shapes with divs.

## Analytics

Plausible, cookieless. The snippet in `apps/web/src/layouts/BaseLayout.astro` renders only in
production, so `window.plausible` does not exist in `pnpm dev`. Nothing sends a custom event yet;
the first one needs a `plausible?` declaration on `Window` (`apps/web/src/env.d.ts` has none, so a
bare call fails typecheck) and an optional call, `window.plausible?.('EventName')`.
