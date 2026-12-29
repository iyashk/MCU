import { useSyncExternalStore } from 'react';
import { TITLES, TITLE_BY_ID } from '../data/titles.ts';
import type { Order, Tier } from '../data/types.ts';

export type Mark = 'w' | 's';
export type FormatFilter = 'all' | 'essential' | 'prep' | 'movies' | 'series' | 'specials';

export interface State {
  codename: string;
  order: Order;
  format: FormatFilter;
  tiers: Tier[];
  hideDone: boolean;
  /** Spoiler Shield: true = hidden until clicked */
  shield: boolean;
  hoursPerWeek: number;
  chapter: number;
  /** title id -> watched or skipped */
  progress: Record<string, Mark>;
}

const KEY = 'marvelathon-v2';
/** The first version of the site. Read once so existing visitors keep their progress; never written to. */
const LEGACY_KEY = 'mcu-planner-v1';

export const PACE_MAX = 70;

const defaults = (): State => ({
  codename: '',
  order: 'release',
  format: 'all',
  tiers: [1],
  hideDone: false,
  shield: true,
  hoursPerWeek: 10,
  chapter: 0,
  progress: {},
});

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

const clampPace = (v: unknown) => Math.min(PACE_MAX, Math.max(1, Math.round(Number(v)) || 10));

export const cleanCodename = (v: unknown) =>
  typeof v === 'string' ? v.replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trimStart().slice(0, 20) : '';

/** Keeps only marks for titles that exist, so an old save or an edited backup can't break rendering. */
export function cleanProgress(p: unknown): Record<string, Mark> {
  const out: Record<string, Mark> = {};
  if (!isRecord(p)) return out;
  for (const [id, m] of Object.entries(p)) if (TITLE_BY_ID.has(id) && (m === 'w' || m === 's')) out[id] = m;
  return out;
}

const FORMATS: FormatFilter[] = ['all', 'essential', 'prep', 'movies', 'series', 'specials'];

function hydrate(raw: unknown): State {
  const d = defaults();
  if (!isRecord(raw)) return d;
  const tiers = Array.isArray(raw.tiers) ? raw.tiers.filter((t): t is Tier => t === 1 || t === 2 || t === 3 || t === 4) : d.tiers;
  return {
    codename: cleanCodename(raw.codename),
    order: raw.order === 'story' ? 'story' : 'release',
    format: FORMATS.includes(raw.format as FormatFilter) ? (raw.format as FormatFilter) : 'all',
    tiers: tiers.length ? tiers : d.tiers,
    hideDone: raw.hideDone === true,
    shield: raw.shield !== false,
    hoursPerWeek: clampPace(raw.hoursPerWeek),
    chapter: Math.max(0, Math.round(Number(raw.chapter)) || 0),
    progress: cleanProgress(raw.progress),
  };
}

const parse = (key: string): unknown => JSON.parse(localStorage.getItem(key) ?? 'null');

function load(): State {
  try {
    const saved = parse(KEY);
    if (saved) return hydrate(saved);
    const old = parse(LEGACY_KEY);
    if (isRecord(old)) {
      return { ...hydrate({ ...old, order: old.mode, chapter: old.storyChapter, tiers: undefined }), hideDone: false };
    }
  } catch {
    // Blocked storage or corrupt JSON: start fresh rather than crash.
  }
  return defaults();
}

let state = load();
let storageOk = true;
const listeners = new Set<() => void>();

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    storageOk = true;
  } catch {
    storageOk = false;
  }
  for (const l of listeners) l();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const getState = () => state;
export const isStorageOk = () => storageOk;
export const useStore = () => useSyncExternalStore(subscribe, getState, getState);
export const patch = (p: Partial<State>) => commit({ ...state, ...p });

// Another tab changed something: pick it up so the two tabs can't overwrite each other.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    state = load();
    for (const l of listeners) l();
  });
}

/* ------------------------------ marks ------------------------------ */

const blocksOf = new Map<string, string[]>();
for (const t of TITLES) {
  if (t.kind === 'block' && t.parent) blocksOf.set(t.parent, [...(blocksOf.get(t.parent) ?? []), t.id]);
}

/** A season that is split into blocks counts as done once every block is marked. */
export function statusOf(id: string, progress: Record<string, Mark>): Mark | null {
  const own = progress[id];
  if (own) return own;
  const blocks = blocksOf.get(id);
  if (!blocks) return null;
  const marks = blocks.map((b) => progress[b]);
  if (marks.some((m) => !m)) return null;
  return marks.every((m) => m === 's') ? 's' : 'w';
}

let persistAsked = false;

export function toggleMark(id: string, mark: Mark) {
  const next = statusOf(id, state.progress) === mark ? null : mark;
  const progress = { ...state.progress };
  for (const i of [id, ...(blocksOf.get(id) ?? [])]) {
    if (next) progress[i] = next;
    else delete progress[i];
  }
  // Unmarking one block also has to clear a mark on the whole season.
  const parent = TITLE_BY_ID.get(id);
  if (!next && parent?.kind === 'block' && parent.parent && progress[parent.parent]) {
    const whole = progress[parent.parent];
    delete progress[parent.parent];
    for (const b of blocksOf.get(parent.parent) ?? []) if (b !== id && whole) progress[b] ??= whole;
  }
  commit({ ...state, progress });
  if (!persistAsked) {
    persistAsked = true;
    navigator.storage?.persist?.().catch(() => undefined);
  }
}

/* ------------------------------ backup ------------------------------ */

export function exportBackup(): { name: string; blob: Blob } {
  const data = {
    app: 'mcu-marathon',
    version: 2,
    exportedAt: new Date().toISOString(),
    codename: state.codename,
    hoursPerWeek: state.hoursPerWeek,
    progress: state.progress,
  };
  return {
    name: `marvelathon-progress-${data.exportedAt.slice(0, 10)}.json`,
    blob: new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
  };
}

export interface Backup {
  progress: Record<string, Mark>;
  codename: string;
  hoursPerWeek?: number;
}

/** Reads backups from this version and the first one. Returns null when the file holds no usable progress. */
export function readBackup(text: string): Backup | null {
  try {
    const data: unknown = JSON.parse(text);
    if (!isRecord(data)) return null;
    const progress = cleanProgress(data.progress);
    if (!Object.keys(progress).length) return null;
    return {
      progress,
      codename: cleanCodename(data.codename),
      hoursPerWeek: Number(data.hoursPerWeek) > 0 ? clampPace(data.hoursPerWeek) : undefined,
    };
  } catch {
    return null;
  }
}

export const applyBackup = (b: Backup) =>
  patch({
    progress: b.progress,
    codename: b.codename || state.codename,
    hoursPerWeek: b.hoursPerWeek ?? state.hoursPerWeek,
  });
