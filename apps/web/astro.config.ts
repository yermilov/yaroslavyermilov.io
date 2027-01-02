import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

// A `draft: true` lab is unlisted: its page is still built and reachable by direct link, but it
// stays out of the sitemap. The frontmatter is the single source of truth, so read it straight off
// disk — this config can't import `astro:content`. Both locales of a lab must be marked draft to
// keep it fully unlisted: `lab/[slug]` falls back to the other language when one is missing.
const unlistedLabUrls = (() => {
  const root = fileURLToPath(new URL('./src/content/labs', import.meta.url));
  const urls: string[] = [];
  for (const locale of readdirSync(root, { withFileTypes: true })) {
    if (!locale.isDirectory()) continue;
    for (const file of readdirSync(`${root}/${locale.name}`)) {
      if (!file.endsWith('.mdx')) continue;
      const frontmatter =
        readFileSync(`${root}/${locale.name}/${file}`, 'utf8').split('---')[1] ?? '';
      if (/^draft:\s*true\s*$/m.test(frontmatter)) {
        urls.push(`/${locale.name}/lab/${file.replace(/\.mdx$/, '')}/`);
      }
    }
  }
  return urls;
})();

// The per-book pages /{locale}/books/<slug>/ were folded into the live shelf
// (task 5abd736c): my feedback now sits in a fold on each ranked row there. The
// old URLs keep working as redirects to it. Slugs come straight off disk — this
// config can't import `astro:content`.
const bookPageRedirects = (() => {
  const root = fileURLToPath(new URL('./src/content/books/en', import.meta.url));
  const slugs = readdirSync(root)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => f.replace(/\.mdx?$/, ''));
  return Object.fromEntries(
    ['en', 'ua'].flatMap((l) => slugs.map((slug) => [`/${l}/books/${slug}`, `/${l}/books/`])),
  );
})();

// Old section landing pages → new IA. Detail URLs (/blog/<slug> etc.) are
// frozen forever and unaffected. Enumerated per locale because static builds
// can't expand `[locale]` params in redirect-only routes.
const sectionRedirects = Object.fromEntries(
  ['en', 'ua'].flatMap((l) => [
    [`/${l}/blog`, `/${l}/writing-talking/writing/`],
    [`/${l}/talks`, `/${l}/writing-talking/talking/`],
    // /inspiration/ became /books/ (task 5abd736c) — the live shelf read from juggernaut.
    [`/${l}/inspiration`, `/${l}/books/`],
    [`/${l}/gallery`, `/${l}/personal/`],
    [`/${l}/conference-kit`, `/${l}/writing-talking/kit/`],
    // check-network moved from the lab to the blog (2026-07-19) — keep the old lab URL alive.
    [`/${l}/lab/check-network`, `/${l}/blog/check-network/`],
    // The walk-round bus stop scene left the lab (2027-01-02); the game made from it stays.
    [`/${l}/lab/bus-stop`, `/${l}/lab/swallow/`],
  ]),
);

export default defineConfig({
  site: 'https://yaroslavyermilov.io',
  // Server runtime (Node adapter) so middleware runs per-request — it powers
  // the requirement-(5) presentation redirects. Content pages still build to
  // static HTML via `export const prerender = true` (see scripts/prerender),
  // so only unknown/redirect paths actually hit the server at runtime.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'always',
  redirects: { ...sectionRedirects, ...bookPageRedirects },
  build: {
    format: 'directory',
  },
  i18n: {
    locales: ['en', 'ua'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    react(),
    sitemap({
      // /books/ renders on request (live shelf from juggernaut), so the
      // integration cannot discover it from the build output.
      customPages: ['en', 'ua'].map((l) => `https://yaroslavyermilov.io/${l}/books/`),
      filter: (page) => !unlistedLabUrls.some((url) => page.endsWith(url)),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ua: 'uk' },
      },
    }),
  ],
  vite: {
    plugins: [tailwind()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
