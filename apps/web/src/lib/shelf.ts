/**
 * The live book shelf, read SERVER-SIDE from juggernaut's /books miniapp
 * (task 5abd736c). The endpoint is gated by a shared bearer token, so it is
 * fetched here — in the Astro server — and only rendered HTML ever reaches a
 * browser. The token must never be imported into a client island.
 *
 * Env (runtime, read from `process.env` so a Railway variable change needs no
 * rebuild):
 *   JUGGERNAUT_BOOKS_URL    full URL of GET /api/public/books/shelf
 *   JUGGERNAUT_BOOKS_TOKEN  the shared bearer token
 *
 * Caching: one in-process copy, fresh for 10 minutes. When juggernaut is down
 * the last good copy keeps serving (however old); with no copy at all the page
 * renders its "unavailable" state instead of a 500. A failure is not retried
 * for a minute, so an outage does not make every request wait out the timeout.
 */
import { marked, type Token, type Tokens, type TokensList } from 'marked';

export interface ShelfReadingBook {
  id: string;
  title: string;
  authors: string[];
  coverUrl: string | null;
  format: string;
  progressPercent: number | null;
  startedAt: string | null;
}

export interface ShelfFinishedBook {
  id: string;
  rank: number | null;
  title: string;
  authors: string[];
  coverUrl: string | null;
  format: string;
  rating: number | null;
  finishedAt: string | null;
  summary: { en: string | null; uk: string | null };
}

export interface Shelf {
  reading: ShelfReadingBook[];
  finished: ShelfFinishedBook[];
}

/** Yarik's feedback on a finished book, as HTML. It is his own markdown,
 *  edited in juggernaut (the `summary` field), so it is trusted for meaning but
 *  rendered defensively all the same: raw HTML comes out as visible text rather
 *  than markup, and only http(s) links survive. */
export function feedbackHtml(markdown: string): string {
  const lexer = new marked.Lexer({ gfm: true, breaks: false });
  const tokens = withTemplateLabels(lexer.lex(markdown), lexer);
  return marked.parser(tokens, { gfm: true, breaks: false, renderer: feedbackRenderer });
}

/** The #WhatsInTheBooks template (Yarik, 16.10.2026; task f403dcb2):
 *  «Кому? / Плюси? / Мінуси? / Мудрі думки:». A feedback is usually the
 *  LinkedIn post pasted as-is. Only TOP-LEVEL paragraphs are looked at (code
 *  blocks, headings and lists — loose list items included — are left alone):
 *   - the post's header (`#WhatsInTheBooks`, then `<Title> by <Author> ⭐… / 5`)
 *     is dropped — the shelf row already shows the title, author and stars;
 *   - every line of such a paragraph that opens with a section label is split
 *     off as a small mono label; the text after it (same line or the lines
 *     under it) stays an ordinary paragraph. Inline tokens are lexed by the
 *     document's own lexer, so reference-style links keep resolving.
 *  Older free-form feedback has none of these lines and renders unchanged. */
const TEMPLATE_LABEL =
  /^\s*(?:\*\*)?(Кому\?|Плюси\?|Мінуси\?|Мудрі думки:?|Who\?|Pros\?|Cons\?|Wise thoughts:?)(?:\*\*)?(?:\s+(.*))?$/i;
const POST_HASHTAG = /^\s*#whatsinthebooks\s*$/i;
const RATING_LINE = /\/\s*5\s*$/;

type LabelToken = Tokens.Heading & { feedbackLabel?: true };

export function withTemplateLabels(tokens: TokensList, lexer: InstanceType<typeof marked.Lexer>): TokensList {
  const firstBlock = tokens.findIndex((t) => t.type !== 'space');
  const out: Token[] = [];
  tokens.forEach((token, i) => {
    if (token.type !== 'paragraph') {
      out.push(token);
      return;
    }
    // Split only at a line start that falls BETWEEN inline tokens (or inside
    // plain text): a code span, emphasis or link that crosses the line keeps
    // its line, so markup is never cut in half. If the inline tokens do not
    // add up to the paragraph's text, leave the paragraph exactly as lexed.
    const src = token.text;
    const spans: [number, number][] = [];
    let pos = 0;
    for (const t of token.tokens ?? []) {
      if (t.type !== 'text' && t.type !== 'escape' && t.type !== 'br') spans.push([pos, pos + t.raw.length]);
      pos += t.raw.length;
    }
    if (pos !== src.length) {
      out.push(token);
      return;
    }
    const splittable = (offset: number) => !spans.some(([from, to]) => from < offset && offset < to);
    const lines: string[] = [];
    const starts: number[] = [];
    let offset = 0;
    for (const line of src.split('\n')) {
      lines.push(line);
      starts.push(offset);
      offset += line.length + 1;
    }
    let changed = false;
    let from = 0;
    if (i === firstBlock && POST_HASHTAG.test(lines[0] ?? '')) {
      from = RATING_LINE.test(lines[1] ?? '') && splittable(starts[2] ?? src.length) ? 2 : 1;
      if (!splittable(starts[from] ?? src.length)) from = 0;
      else changed = true;
    }
    const pieces: { label: string | null; text: string[] }[] = [{ label: null, text: [] }];
    for (let n = from; n < lines.length; n++) {
      const line = lines[n] ?? '';
      const start = starts[n] ?? 0;
      const m = splittable(start) ? TEMPLATE_LABEL.exec(line) : null;
      // The label's END is a cut too: `**Pros? Useful.**` is one bold run, not a label.
      if (m?.[1] && splittable(start + line.length - (m[2]?.length ?? 0))) {
        pieces.push({ label: m[1], text: m[2]?.trim() ? [m[2]] : [] }); // untrimmed: a trailing '  ' is a hard break
        changed = true;
      } else {
        pieces[pieces.length - 1]!.text.push(line);
      }
    }
    if (!changed) {
      out.push(token);
      return;
    }
    for (const piece of pieces) {
      if (piece.label) {
        const label: LabelToken = {
          type: 'heading',
          raw: piece.label,
          depth: 6,
          text: piece.label,
          tokens: lexer.inlineTokens(piece.label),
          feedbackLabel: true,
        };
        out.push(label);
      }
      const text = piece.text.join('\n').trim();
      if (text) out.push({ type: 'paragraph', raw: text, text, tokens: lexer.inlineTokens(text) });
    }
  });
  return Object.assign(out, { links: tokens.links });
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const feedbackRenderer = new marked.Renderer();
const renderLink = feedbackRenderer.link.bind(feedbackRenderer);
const renderHeading = feedbackRenderer.heading.bind(feedbackRenderer);
// Block and inline HTML alike reach this hook; print it, never inject it.
feedbackRenderer.html = (token) => escapeHtml(token.text);
// A link with any other scheme keeps its words and loses the href; an image
// keeps only its alt text (which marked has already escaped).
feedbackRenderer.link = (token) =>
  /^https?:\/\//i.test(token.href) ? renderLink(token) : feedbackRenderer.parser.parseInline(token.tokens);
feedbackRenderer.image = (token) => token.text;
// A section label of the template (see withTemplateLabels) is a level-6
// heading token flagged `feedbackLabel`: one small mono label, outside the
// page's h1/h2 outline. A real heading he typed keeps rendering as a heading.
feedbackRenderer.heading = (token) =>
  (token as LabelToken).feedbackLabel
    ? `<p class="feedback-label">${feedbackRenderer.parser.parseInline(token.tokens)}</p>\n`
    : renderHeading(token);

const FRESH_MS = 10 * 60 * 1000;
const TIMEOUT_MS = 5000;
/** After a failed fetch, serve what we have for this long before asking again,
 *  so a juggernaut outage does not cost every visitor the full timeout. */
const RETRY_AFTER_FAILURE_MS = 60 * 1000;

let cached: { shelf: Shelf; at: number } | null = null;
let inFlight: Promise<Shelf | null> | null = null;
let lastFailureAt = 0;

const isStr = (v: unknown): v is string => typeof v === 'string';
const isStrOrNull = (v: unknown) => v === null || typeof v === 'string';
const isNumOrNull = (v: unknown) => v === null || (typeof v === 'number' && Number.isFinite(v));
const isStrArray = (v: unknown) => Array.isArray(v) && v.every(isStr);

function isReadingBook(v: unknown): v is ShelfReadingBook {
  const b = v as Record<string, unknown> | null;
  return (
    !!b &&
    isStr(b.id) &&
    isStr(b.title) &&
    isStrArray(b.authors) &&
    isStrOrNull(b.coverUrl) &&
    isStr(b.format) &&
    isNumOrNull(b.progressPercent) &&
    isStrOrNull(b.startedAt)
  );
}

function isFinishedBook(v: unknown): v is ShelfFinishedBook {
  const b = v as Record<string, unknown> | null;
  const summary = b?.summary as Record<string, unknown> | null | undefined;
  return (
    !!b &&
    isStr(b.id) &&
    isNumOrNull(b.rank) &&
    isStr(b.title) &&
    isStrArray(b.authors) &&
    isStrOrNull(b.coverUrl) &&
    isStr(b.format) &&
    isNumOrNull(b.rating) &&
    isStrOrNull(b.finishedAt) &&
    !!summary &&
    isStrOrNull(summary.en) &&
    isStrOrNull(summary.uk)
  );
}

/** Every row the page reads is checked before the response is accepted — a
 *  malformed payload must fall back to the last good copy, never be cached
 *  and then throw while rendering. */
function isShelf(value: unknown): value is Shelf {
  const v = value as Partial<Shelf> | null;
  return (
    !!v &&
    Array.isArray(v.reading) &&
    Array.isArray(v.finished) &&
    v.reading.every(isReadingBook) &&
    v.finished.every(isFinishedBook)
  );
}

async function fetchShelf(): Promise<Shelf | null> {
  const url = process.env.JUGGERNAUT_BOOKS_URL;
  const token = process.env.JUGGERNAUT_BOOKS_TOKEN;
  if (!url || !token) {
    console.warn('[shelf] JUGGERNAUT_BOOKS_URL / JUGGERNAUT_BOOKS_TOKEN not set');
    return null;
  }
  try {
    const res = await fetch(url, {
      headers: { authorization: `Bearer ${token}`, accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.warn(`[shelf] juggernaut answered ${res.status}`);
      return null;
    }
    const body: unknown = await res.json();
    if (!isShelf(body)) {
      console.warn('[shelf] juggernaut answered an unexpected shape');
      return null;
    }
    return body;
  } catch (err) {
    console.warn(`[shelf] fetch failed: ${err instanceof Error ? err.message : String(err)}`);
    return null;
  }
}

/** The shelf, or null when juggernaut has never answered since boot. */
export async function getShelf(now = Date.now()): Promise<Shelf | null> {
  if (cached && now - cached.at < FRESH_MS) return cached.shelf;
  if (now - lastFailureAt < RETRY_AFTER_FAILURE_MS) return cached?.shelf ?? null;
  // One refresh at a time: concurrent requests share it rather than each
  // hitting juggernaut.
  inFlight ??= fetchShelf().finally(() => {
    inFlight = null;
  });
  const fresh = await inFlight;
  if (fresh) {
    cached = { shelf: fresh, at: Date.now() };
    return fresh;
  }
  lastFailureAt = Date.now();
  return cached?.shelf ?? null;
}
