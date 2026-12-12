/**
 * Remotion composition: pi's terminal interface replaying the session that wrote the game.
 *
 * One frame = 1/fps of a second of the real session, so the composition is as long as the local
 * model took (about 69 minutes). Colours, the start-up header, the editor and the footer follow
 * pi 1.7.0's interactive mode with its `dark` theme.
 */
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

import { screenAt, THEME, type Row, type Session, type Span } from './screen';
import sessionJson from './session.json';

export const SESSION = sessionJson as unknown as Session;
export const FPS = 30;
export const DURATION_IN_FRAMES = Math.ceil(SESSION.total * FPS) + 1;

/** JetBrains Mono, the site's mono face, advances 0.6em per character. */
export const CHAR_EM = 0.6;
export const PAD_X = 8;
export const PAD_Y = 6;
/** Rows below the chat: editor border, editor line, editor border, cwd, stats. */
export const CHROME_ROWS = 5;

export interface PiSessionProps extends Record<string, unknown> {
  cols: number;
  rows: number;
  fontSize: number;
  lineHeight: number;
  /** pi before the first prompt: shown until the first game starts */
  idle: boolean;
}

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

const cell: CSSProperties = {
  display: 'inline-block',
  width: '1ch',
  height: '100%',
  verticalAlign: 'top',
};
const half = (top: string, bottom: string) => `linear-gradient(${top} 50%, ${bottom} 50%)`;

/** pi's two-row logo, drawn as cells so it does not depend on block glyphs in the font. */
function logo(row: 1 | 2): ReactNode {
  const { logoRed: r, logoBlue: b, logoYellow: y } = THEME;
  const cells =
    row === 1
      ? [half(r, b), half(r, 'transparent'), r]
      : [b, half(b, 'transparent'), 'transparent', y];
  return cells.map((background, i) => <span key={i} style={{ ...cell, background }} />);
}

function span(s: Span, i: number): ReactNode {
  if (s.s === 'LOGO1') return <span key={i}>{logo(1)}</span>;
  if (s.s === 'LOGO2') return <span key={i}>{logo(2)}</span>;
  return (
    <span
      key={i}
      style={{
        color: s.fg,
        fontWeight: s.bold ? 700 : undefined,
        fontStyle: s.italic ? 'italic' : undefined,
      }}
    >
      {s.s}
    </span>
  );
}

function line(row: Row, i: number, height: number): ReactNode {
  return (
    <div
      key={i}
      style={{
        height,
        background: row.bg,
        whiteSpace: 'pre',
        overflow: 'hidden',
      }}
    >
      {row.spans.map(span)}
    </div>
  );
}

export function PiSession({ cols, rows, fontSize, lineHeight, idle }: PiSessionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = idle ? -1 : frame / fps;
  const screen = screenAt(SESSION, t, cols, rows - CHROME_ROWS);
  const rule: CSSProperties = {
    height: lineHeight,
    display: 'flex',
    alignItems: 'center',
    gap: '1ch',
    color: THEME.muted,
    whiteSpace: 'pre',
  };
  const hair: CSSProperties = {
    flex: 1,
    height: 1,
    background: THEME.dim,
    opacity: 0.6,
  };

  return (
    <AbsoluteFill
      style={{
        background: THEME.bg,
        color: THEME.text,
        fontFamily: "var(--font-mono, 'JetBrains Mono', ui-monospace, Menlo, monospace)",
        fontSize,
        lineHeight: `${lineHeight}px`,
        fontVariantLigatures: 'none',
        padding: `${PAD_Y}px ${PAD_X}px`,
        overflow: 'hidden',
      }}
    >
      {screen.chat.map((row, i) => line(row, i, lineHeight))}
      <div style={rule}>
        {screen.working && (
          <>
            <span
              style={{
                color: THEME.accent,
                width: '1ch',
                display: 'inline-block',
              }}
            >
              {SPINNER[Math.floor((frame / fps) * 12.5) % SPINNER.length]}
            </span>
            <span>Working...</span>
          </>
        )}
        <span style={hair} />
      </div>
      <div style={{ height: lineHeight }}>
        <span style={{ ...cell, background: THEME.text }} />
      </div>
      <div style={rule}>
        <span style={hair} />
      </div>
      <div
        style={{
          height: lineHeight,
          color: THEME.dim,
          whiteSpace: 'pre',
          overflow: 'hidden',
        }}
      >
        {screen.cwd}
      </div>
      <div
        style={{
          height: lineHeight,
          color: THEME.dim,
          whiteSpace: 'pre',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '2ch',
          overflow: 'hidden',
        }}
      >
        <span style={{ minWidth: 0, overflow: 'hidden' }}>{screen.stats}</span>
        <span style={{ flexShrink: 0 }}>{screen.model}</span>
      </div>
    </AbsoluteFill>
  );
}
