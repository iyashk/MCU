import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion.ts';
import { loadEngine } from '../three/TimelineCanvas.tsx';

const SEEN = 'marvelathon-booted';
const DURATION = 1500;
/** Never hold the page hostage to a slow network. */
const LIMIT = 3500;

const STEPS: [from: number, text: string][] = [
  [0, 'Reading saved progress'],
  [30, 'Loading timeline engine'],
  [68, 'Aligning to Earth-616'],
  [100, 'Timeline stable'],
];

function shouldShow() {
  try {
    return !reducedMotion() && !sessionStorage.getItem(SEEN);
  } catch {
    return false;
  }
}

/** Shown once per session. The last few percent wait for the fonts and the 3D engine to really arrive. */
export function Preloader() {
  const [phase, setPhase] = useState<'run' | 'leave' | 'gone'>(() => (shouldShow() ? 'run' : 'gone'));
  const [pct, setPct] = useState(0);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (phase !== 'run') return;
    button.current?.focus({ preventScroll: true });
    let ready = false;
    let frame = 0;
    Promise.allSettled([document.fonts.ready, loadEngine()]).then(() => {
      ready = true;
    });
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const k = Math.min(elapsed / DURATION, 1);
      const eased = 1 - Math.pow(1 - k, 2.2);
      const done = ready || elapsed > LIMIT;
      setPct(Math.floor(Math.min(eased * 100, done ? 100 : 97)));
      if (k >= 1 && done) setPhase('leave');
      else frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'leave') return;
    try {
      sessionStorage.setItem(SEEN, '1');
    } catch {
      // Storage is blocked: it will simply show again next time.
    }
    const id = window.setTimeout(() => setPhase('gone'), 650);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === 'gone') return null;
  const status = STEPS.filter(([from]) => pct >= from).at(-1)?.[1];

  return (
    <div className={`boot${phase === 'leave' ? ' is-leaving' : ''}`} role="status" aria-label="Loading">
      <svg className="boot-dial" viewBox="0 0 400 120" aria-hidden="true">
        {Array.from({ length: 41 }, (_, i) => (
          <line key={i} x1={i * 10} x2={i * 10} y1={i % 5 ? 54 : 46} y2={i % 5 ? 66 : 74} className={i * 2.5 <= pct ? 'on' : ''} />
        ))}
        <path d="M0 60 H400" className="boot-line" pathLength={100} strokeDasharray={`${pct} 100`} />
        <path d="M240 60 C280 60 290 22 340 18" className="boot-branch" pathLength={100} strokeDasharray={`${Math.max(0, Math.min((pct - 60) * 4, 100))} 100`} />
        <path d="M280 60 C310 60 320 96 370 102" className="boot-branch" pathLength={100} strokeDasharray={`${Math.max(0, Math.min((pct - 72) * 4, 100))} 100`} />
      </svg>
      <div className="boot-row">
        <span>{status}</span>
        <b>{String(pct).padStart(3, '0')}%</b>
      </div>
      <button ref={button} type="button" className="btn btn-ghost" onClick={() => setPhase('leave')}>
        Skip
      </button>
    </div>
  );
}
