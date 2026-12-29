import { useEffect, useRef, useState } from 'react';
import { TITLES } from '../data/titles.ts';
import { reducedMotion } from '../lib/motion.ts';
import { onPulse, onStage } from '../lib/stage.ts';
import type { StageMode, TimelineEngine } from './TimelineEngine.ts';

const films = TITLES.filter((t) => t.kind === 'film' && t.tier === 1);
const NODES: [number, number] = [
  films.filter((t) => t.saga === 'infinity').length,
  films.filter((t) => t.saga === 'multiverse').length,
];

const isLowPower = () => window.matchMedia('(max-width: 820px)').matches || (navigator.hardwareConcurrency ?? 8) <= 4;

/** Loaded on demand so three.js never blocks the first paint. The preloader waits for this same promise. */
export const loadEngine = () => import('./TimelineEngine.ts');

export function TimelineCanvas({ mode }: { mode: StageMode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useRef<TimelineEngine | null>(null);
  const modeRef = useRef(mode);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
    engine.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    let gone = false;
    let cleanup = () => {};

    loadEngine()
      .then(({ TimelineEngine: Engine }) => {
        const canvas = ref.current;
        if (gone || !canvas) return;
        const e = new Engine(canvas, { low: isLowPower(), still: reducedMotion(), nodes: NODES });
        engine.current = e;
        e.setMode(modeRef.current);
        const offStage = onStage((p) => e.setProgress(p));
        const offPulse = onPulse(() => e.pulse());
        const move = (ev: PointerEvent) =>
          e.setPointer((ev.clientX / window.innerWidth) * 2 - 1, 1 - (ev.clientY / window.innerHeight) * 2);
        const observer = new ResizeObserver(() => e.resize());
        observer.observe(canvas);
        window.addEventListener('pointermove', move, { passive: true });
        e.start();
        cleanup = () => {
          offStage();
          offPulse();
          observer.disconnect();
          window.removeEventListener('pointermove', move);
          e.dispose();
          engine.current = null;
        };
      })
      .catch((err: unknown) => {
        // No WebGL, or the chunk failed to load: the CSS backdrop underneath is enough on its own.
        console.warn('3D timeline unavailable:', err);
        if (!gone) setFailed(true);
      });

    return () => {
      gone = true;
      cleanup();
    };
  }, []);

  return (
    <div className={`stage is-${mode}`} aria-hidden="true">
      {!failed && <canvas ref={ref} className="stage-canvas" />}
      <div className="stage-tint" />
      <div className="grain" />
    </div>
  );
}
