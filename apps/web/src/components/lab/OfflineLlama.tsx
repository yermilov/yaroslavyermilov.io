/**
 * Offline Llama — the lab page (Tier 2 island hosting a Tier-3 iframe).
 *
 * Left (or top, on a narrow screen): the game, a self-contained bundle in a sandboxed iframe.
 * Right (or bottom): pi's interface replaying, second for second, the session in which a local
 * model wrote that game. The replay only advances while a run is alive and starts over with every
 * new run, so reading the whole session takes surviving as long as the model took to write it.
 *
 * The game reports `{ source: 'offline-llama', state, t }` to this page about four times a second
 * (its sandbox has no same-origin access, so postMessage is the only channel). Between reports the
 * replay runs on this page's clock, but never more than a moment ahead: a hidden tab stops the
 * game's frames, and the replay has to stop with it.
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
} from './offline-llama/PiSession';
import './offline-llama/offline-llama.css';

const LABELS = {
  en: {
    game: 'Offline Llama',
    pi: 'Replay of the pi session that wrote this game',
  },
  ua: { game: 'Офлайн-лама', pi: 'Запис сесії pi, у якій написано цю гру' },
} as const;

/** How far the replay may run past the game's last report before it waits for the next one. */
const MAX_LEAD_S = 0.4;

interface Props {
  locale: 'en' | 'ua';
}

export default function OfflineLlama({ locale }: Props) {
  const gameRef = useRef<HTMLIFrameElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PlayerRef>(null);
  const run = useRef({ state: 'title', t: 0, at: 0, restarted: false, stale: false });
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [idle, setIdle] = useState(true);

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
      run.current = {
        state: data.state,
        t: data.t,
        at: performance.now(),
        restarted,
        stale: false,
      };
      if (data.state === 'playing') setIdle(false);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    let raf = 0;
    let shown = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = run.current;
      if (now.state === 'title' || !playerRef.current) return;
      if (now.restarted) {
        now.restarted = false;
        shown = -1;
      }
      // No running ahead of a report that predates a hidden tab: the game's clock stood still.
      const lead =
        now.state === 'playing' && !now.stale
          ? Math.min((performance.now() - now.at) / 1000, MAX_LEAD_S)
          : 0;
      const target = Math.min(Math.round((now.t + lead) * FPS), DURATION_IN_FRAMES - 1);
      // While a run is alive the replay only moves forward. The game caps its step at 50 ms, so on
      // a slow device its clock runs behind this page's, and the next report would otherwise pull
      // the replay back by the lead it was given. Once the run is over, the reported time is final.
      const frame = now.state === 'playing' ? Math.max(shown, target) : target;
      if (frame === shown) return;
      shown = frame;
      playerRef.current.seekTo(frame);
    };
    const onVisibility = () => {
      run.current.stale = true;
    };
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const fontSize = size && size.w < 520 ? 12 : 13;
  const lineHeight = Math.round(fontSize * 1.45);
  const cols = size ? Math.max(20, Math.floor((size.w - 2 * PAD_X) / (fontSize * CHAR_EM))) : 0;
  const rows = size ? Math.max(CHROME_ROWS + 3, Math.floor((size.h - 2 * PAD_Y) / lineHeight)) : 0;
  const labels = LABELS[locale];

  return (
    <div className="offline-llama">
      <iframe
        ref={gameRef}
        className="offline-llama__game"
        src={`/lab/offline-llama/index.html?lang=${locale}`}
        title={labels.game}
        sandbox="allow-scripts"
      />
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
