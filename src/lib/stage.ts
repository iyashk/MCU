import type { Tone } from './catalog.ts';

/**
 * Shared between the pages and the 3D backdrop. Kept outside React because it changes on every scroll frame.
 */
type Listener = (progress: number) => void;

const REST: Record<Tone, number> = { archive: 0.06, infinity: 0.3, multiverse: 0.6, doom: 0.92 };

let progress = 0;
const listeners = new Set<Listener>();

export function setStage(p: number) {
  progress = p;
  for (const l of listeners) l(p);
}

export function onStage(l: Listener) {
  listeners.add(l);
  l(progress);
  return () => {
    listeners.delete(l);
  };
}

const pulseListeners = new Set<() => void>();

/** Sends a burst of light down the timeline from where the camera is. */
export function firePulse() {
  for (const l of pulseListeners) l();
}

export function onPulse(l: () => void) {
  pulseListeners.add(l);
  return () => {
    pulseListeners.delete(l);
  };
}

/** Sets the light behind the page to a saga's colour. On every page except the Gateway it also moves the camera to that part of the timeline. */
export function setTone(tone: Tone, moveCamera = true) {
  document.documentElement.dataset.tone = tone;
  if (moveCamera) setStage(REST[tone]);
}
