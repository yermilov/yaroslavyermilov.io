/**
 * Offline Llama — the lab page (Tier 2 island hosting a Tier-3 iframe).
 *
 * Left (or top, on a narrow screen): the game, a self-contained bundle in a sandboxed iframe.
 * Right (or bottom): pi's interface replaying, second for second, the session in which a local
 * model wrote that game. The replay only advances while a run is alive, and the next run picks it
 * up where the last one died, so reading the whole session takes surviving, in total, as long as
 * the model took to write it. The place is kept in localStorage, so it survives a reload.
 *
 * The page and the game talk over postMessage (the game's sandbox has no same-origin access):
 *   game → page  { source: 'offline-llama', state, t }            about four times a second
 *   page → game  { source: 'offline-llama-host', type: 'press' }   Space / ArrowUp pressed here
 *   page → game  { source: 'offline-llama-host', type: 'stats', … } what the model was doing at
 *                the replayed moment: the game's HUD shows the session's numbers, not its own
 *
 * The game's file is shown as it came from the model (its title screen says so), so what a reader
 * needs beyond it is done here. Outside a run the frame lets the pointer through: a swipe scrolls
 * the page, and a tap or a click is sent in as a press. With reduced motion the game is not told
 * of a new prompt, because it answers with a flash of the whole screen.
 *
 * Between reports the replay runs on this page's clock, but never more than a moment ahead: a
 * hidden tab stops the game's frames, and the replay has to stop with it.
 */
import { Player, type PlayerRef } from '@remotion/player';
import { useEffect, useRef, useState } from 'react';

import {
  CHAR_EM,
  CHROME_ROWS,
  DURATION_IN_FRAMES,
  FPS,
  PAD_X,
  PAD_Y,
  PiSession,
  SESSION,
} from './offline-llama/PiSession';
import { statsAt, type Activity } from './offline-llama/screen';
import './offline-llama/offline-llama.css';

const LABELS = {
  en: {
    game: 'Offline Llama',
    pi: 'Replay of the pi session that wrote this game',
    activity: {
      idle: 'idle',
      reading: 'reading the prompt',
      thinking: 'thinking',
      writing: 'answering',
      compacting: 'compacting',
      read: 'read',
      write: 'write',
      edit: 'edit',
      bash: 'bash',
    },
  },
  ua: {
    game: 'Офлайн-лама',
    pi: 'Запис сесії pi, у якій написано цю гру',
    activity: {
      idle: 'пауза',
      reading: 'читає промпт',
      thinking: 'думає',
      writing: 'відповідає',
      compacting: 'компакція',
      read: 'read',
      write: 'write',
      edit: 'edit',
      bash: 'bash',
    },
  },
} as const satisfies Record<string, { game: string; pi: string; activity: Record<Activity, string> }>;

/** How far the replay may run past the game's last report before it waits for the next one. */
const MAX_LEAD_S = 0.4;
/** Where the replay stopped, in seconds of the session. */
const POSITION_KEY = 'offline-llama:position';
const SAVE_EVERY_MS = 2000;
const STATS_EVERY_MS = 250;

function loadPosition(): number {
  try {
    const saved = Number(window.localStorage.getItem(POSITION_KEY));
    // A finished session starts over.
    return Number.isFinite(saved) && saved > 0 && saved < SESSION.total - 0.5 ? saved : 0;
  } catch {
    return 0;
  }
}

function savePosition(position: number) {
  try {
    window.localStorage.setItem(POSITION_KEY, position.toFixed(1));
  } catch {
    // Private mode or a full quota: the replay then restarts on reload, nothing else breaks.
  }
}

interface Props {
  locale: 'en' | 'ua';
}

export default function OfflineLlama({ locale }: Props) {
  const gameRef = useRef<HTMLIFrameElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const run = useRef({ state: 'title', t: 0, at: 0, restarted: false, stale: false });
  /** Seconds of the session: where the current run started, and what is on screen now. */
  const place = useRef({ base: 0, now: 0 });
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [idle, setIdle] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const w = Math.floor(box.clientWidth);
      const h = Math.floor(box.clientHeight);
      if (w > 0 && h > 0) setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const saved = loadPosition();
    place.current = { base: saved, now: saved };
    if (saved > 0) setIdle(false);

    const onMessage = (e: MessageEvent) => {
      if (e.source !== gameRef.current?.contentWindow) return;
      const data = e.data as {
        source?: unknown;
        state?: unknown;
        t?: unknown;
      } | null;
      if (!data || data.source !== 'offline-llama') return;
      if (typeof data.state !== 'string' || typeof data.t !== 'number' || !(data.t >= 0)) return;
      const prev = run.current;
      // A new run: the game left the title or game-over screen, or its clock went back.
      const restarted =
        data.state === 'playing' && (prev.state !== 'playing' || data.t < prev.t - 0.01);
      if (restarted) {
        // It continues where the last one stopped; a session read to its end starts over.
        const from = place.current.now < SESSION.total - 0.5 ? place.current.now : 0;
        place.current = { base: from, now: from };
      }
      run.current = {
        state: data.state,
        t: data.t,
        at: performance.now(),
        restarted,
        stale: false,
      };
      setPlaying(data.state === 'playing');
      if (data.state === 'playing') setIdle(false);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    let raf = 0;
    let shown = -1;
    let savedAt = 0;
    // What storage holds, as far as this tab knows (the effect above has loaded it).
    let savedPlace = place.current.now;
    let statsAt_ = 0;
    const activity = LABELS[locale].activity;
    // The last colours the game was given: with reduced motion they stay as they are.
    let told = { prompt: 0, compactions: 0 };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = run.current;
      const clock = performance.now();

      if (now.state !== 'title') {
        if (now.restarted) {
          now.restarted = false;
          shown = -1;
        }
        // No running ahead of a report that predates a hidden tab: the game's clock stood still.
        const lead =
          now.state === 'playing' && !now.stale
            ? Math.min((clock - now.at) / 1000, MAX_LEAD_S)
            : 0;
        const target = Math.min(
          Math.round((place.current.base + now.t + lead) * FPS),
          DURATION_IN_FRAMES - 1,
        );
        // While a run is alive the replay only moves forward. The game caps its step at 50 ms, so
        // on a slow device its clock runs behind this page's, and the next report would otherwise
        // pull the replay back by the lead it was given. Once the run is over, its time is final.
        const frame = now.state === 'playing' ? Math.max(shown, target) : target;
        place.current.now = Math.min(frame / FPS, SESSION.total);
        // Every couple of seconds during a run, and at once when it ends.
        if (
          place.current.now !== savedPlace &&
          (now.state !== 'playing' || clock - savedAt > SAVE_EVERY_MS)
        ) {
          savedPlace = place.current.now;
          savedAt = clock;
          savePosition(savedPlace);
        }
        if (frame !== shown && playerRef.current) {
          shown = frame;
          playerRef.current.seekTo(frame);
        }
      } else if (playerRef.current && shown < 0 && place.current.now > 0) {
        // Before the first run of a visit: the place the last visit stopped at.
        shown = Math.round(place.current.now * FPS);
        playerRef.current.seekTo(shown);
      }

      // The game's HUD follows the session: tell it what the model was doing at this moment. Sent
      // on a timer even when nothing moved, because the frame may not have been listening yet.
      if (clock - statsAt_ > STATS_EVERY_MS) {
        statsAt_ = clock;
        const stats = statsAt(SESSION, place.current.now);
        // The game takes its colours from prompt + compactions, and flashes when they change.
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
          told = { prompt: stats.prompt, compactions: stats.compactions };
        gameRef.current?.contentWindow?.postMessage(
          {
            source: 'offline-llama-host',
            type: 'stats',
            tokens: stats.tokens,
            total: stats.total,
            tokps: stats.tokps,
            ctx: stats.ctx,
            ctxMax: stats.ctxMax,
            ...told,
            label: activity[stats.activity],
            progress: stats.progress,
          },
          '*',
        );
      }
    };
    const onVisibility = () => {
      run.current.stale = true;
    };
    const onLeave = () => {
      // Only what this tab itself advanced: another tab may have saved a later place since.
      if (place.current.now === savedPlace) return;
      // And only if storage still holds what this tab last knew of: otherwise another tab has
      // written since, and its place wins over the last second or two of this one.
      // (Read the way the page reads it, so a finished session counts as its start.)
      if (Math.abs(loadPosition() - savedPlace) < 0.06) savePosition(place.current.now);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onLeave);
    };
  }, [locale]);

  const press = () =>
    gameRef.current?.contentWindow?.postMessage(
      { source: 'offline-llama-host', type: 'press' },
      '*',
    );

  useEffect(() => {
    // The game owns Space and ArrowUp on this page. Without this they reach the game only while
    // its frame has focus, and scroll the page the rest of the time.
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(el.tagName)))
        return;
      e.preventDefault();
      if (e.repeat) return;
      press();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const fontSize = size && size.w < 520 ? 12 : 13;
  const lineHeight = Math.round(fontSize * 1.45);
  const cols = size ? Math.max(20, Math.floor((size.w - 2 * PAD_X) / (fontSize * CHAR_EM))) : 0;
  const rows = size ? Math.max(CHROME_ROWS + 3, Math.floor((size.h - 2 * PAD_Y) / lineHeight)) : 0;
  const labels = LABELS[locale];

  return (
    <div className="offline-llama">
      <div
        className="offline-llama__stage"
        data-playing={playing || undefined}
        onClick={playing ? undefined : press}
      >
        <iframe
          ref={gameRef}
          className="offline-llama__game"
          src={`/lab/offline-llama/index.html?lang=${locale}`}
          title={labels.game}
          sandbox="allow-scripts"
        />
      </div>
      <div ref={boxRef} className="offline-llama__pi" role="img" aria-label={labels.pi}>
        {size && (
          <Player
            ref={playerRef}
            component={PiSession}
            inputProps={{ cols, rows, fontSize, lineHeight, idle }}
            durationInFrames={DURATION_IN_FRAMES}
            fps={FPS}
            compositionWidth={size.w}
            compositionHeight={size.h}
            style={{ width: '100%', height: '100%' }}
            controls={false}
            clickToPlay={false}
            doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false}
            acknowledgeRemotionLicense
          />
        )}
      </div>
    </div>
  );
}
