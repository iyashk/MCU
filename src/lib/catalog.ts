import { RELEASE_ENTRIES, STORY_ENTRIES } from '../data/order.ts';
import { DOOMSDAY_PREP, FAST_TRACK } from '../data/story.ts';
import { TITLES, TITLE_BY_ID } from '../data/titles.ts';
import { POSTERS } from '../data/posters.ts';
import { INDIA } from '../data/india.ts';
import { CREDITS } from '../data/credits.ts';
import type { Entry, Kind, Order, Tier, Title } from '../data/types.ts';
import { statusOf, type FormatFilter, type Mark } from './store.ts';

type Progress = Record<string, Mark>;

export const TODAY = new Date().toISOString().slice(0, 10);
export const isUpcoming = (t: Title) => t.release > TODAY;

export const FAST = new Set(FAST_TRACK);
export const PREP = new Set(DOOMSDAY_PREP);

export function mustTitle(id: string): Title {
  const t = TITLE_BY_ID.get(id);
  if (!t) throw new Error(`Unknown title "${id}"`);
  return t;
}

export const posterOf = (t: Title) => POSTERS[t.id] ?? (t.parent ? POSTERS[t.parent] : undefined);
export const indiaOf = (t: Title) => INDIA[t.id] ?? (t.parent ? INDIA[t.parent] : undefined);
export const creditsOf = (t: Title) => (t.kind === 'scene' || t.kind === 'block' ? undefined : CREDITS[t.id]);

export const entriesFor = (order: Order): Entry[] => (order === 'story' ? STORY_ENTRIES : RELEASE_ENTRIES);

export const TIERS: { id: Tier; label: string; hint: string }[] = [
  { id: 1, label: 'Core canon', hint: "Disney+'s official MCU timeline, plus the newest films" },
  { id: 2, label: 'Adjacent', hint: 'Agents of S.H.I.E.L.D., Agent Carter, Team Thor, X-Men \u201997' },
  { id: 3, label: 'Other universes', hint: 'Fox X-Men, other Spider-Man films, Venom, Spider-Verse' },
  { id: 4, label: 'Bonus', hint: 'Documentaries, recaps and in-universe news clips' },
];

export const FORMATS: { id: FormatFilter; label: string }[] = [
  { id: 'all', label: 'All titles' },
  { id: 'essential', label: 'Fast track' },
  { id: 'prep', label: 'Doomsday prep' },
  { id: 'movies', label: 'Movies' },
  { id: 'series', label: 'Series' },
  { id: 'specials', label: 'Specials' },
];

/** Filters that are a fixed list of titles, so the universe filter does not apply to them. */
const presetOf = (format: FormatFilter) => (format === 'essential' ? FAST : format === 'prep' ? PREP : null);
export const isPreset = (format: FormatFilter) => presetOf(format) !== null;

const FORMAT_KINDS: Partial<Record<FormatFilter, Kind[]>> = {
  movies: ['film'],
  series: ['season', 'block'],
  specials: ['special', 'one-shot', 'short'],
};

export const KIND_LABEL: Record<Kind, string> = {
  film: 'Film',
  season: 'Series',
  block: 'Episodes',
  'one-shot': 'One-Shot',
  short: 'Short',
  special: 'Special Presentation',
  scene: 'Credits scene',
  doc: 'Documentary',
  viral: 'In-universe clip',
};

export function matches(t: Title, format: FormatFilter, tiers: Tier[]): boolean {
  const preset = presetOf(format);
  if (preset) return preset.has(t.id) || (t.kind === 'scene' && t.parent !== undefined && preset.has(t.parent));
  if (!tiers.includes(t.tier)) return false;
  return FORMAT_KINDS[format]?.includes(t.kind) ?? true;
}

/** Core canon that has been released: what the headline stats count. */
export const CORE = TITLES.filter((t) => t.tier === 1 && t.inRelease && !isUpcoming(t));

export const RELEASED_COUNT = TITLES.filter((t) => t.inRelease && !isUpcoming(t)).length;

export interface Tally {
  done: number;
  total: number;
  minutesDone: number;
  minutesTotal: number;
  pct: number;
}

/** Skipped titles count as done for progress, but not towards hours watched. */
export function tally(titles: Title[], progress: Progress): Tally {
  let done = 0;
  let minutesDone = 0;
  let minutesTotal = 0;
  for (const t of titles) {
    const st = statusOf(t.id, progress);
    minutesTotal += t.runtime;
    if (st) done++;
    if (st === 'w') minutesDone += t.runtime;
  }
  return { done, total: titles.length, minutesDone, minutesTotal, pct: titles.length ? Math.round((done / titles.length) * 100) : 0 };
}

/** The next released title without a mark, in the given order. */
export function nextUp(order: Order, format: FormatFilter, tiers: Tier[], progress: Progress): Title | null {
  const hit = entriesFor(order).find(
    ({ title: t }) => t.kind !== 'scene' && matches(t, format, tiers) && !isUpcoming(t) && !statusOf(t.id, progress),
  );
  return hit?.title ?? null;
}

/* ------------------------------ formatting ------------------------------ */

export function fmtRuntime(min: number): string {
  if (!min) return '';
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (!h) return `${m}m`;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function runtimeLabel(t: Title): string {
  const rt = fmtRuntime(t.runtime);
  if (t.eps) return rt ? `${t.eps} eps, about ${rt}` : `${t.eps} eps`;
  return rt;
}

export function fmtDate(t: Title): string {
  const d = new Date(`${t.release}T00:00:00Z`);
  if (t.dp === 'y') return `${d.getUTCFullYear()}, date to be announced`;
  return d.toLocaleDateString('en-GB', {
    day: t.dp === 'd' ? 'numeric' : undefined,
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const yearOf = (t: Title) => t.release.slice(0, 4);

const PHASE_WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
export const phaseLabel = (n?: number) => (n ? `Phase ${PHASE_WORDS[n]}` : '');

const EARTHS: [RegExp, string][] = [
  [/^Earth-616/, 'Earth-616'],
  [/^Fox/, 'Earth-10005'],
  [/^Raimi/, 'Earth-1127'],
];
/** Short universe code for a title. The Fantastic Four film is tracked as MCU but set on Earth-828. */
export function earthOf(t: Title): string {
  if (t.id === 'f4-first-steps') return 'Earth-828';
  return EARTHS.find(([re]) => re.test(t.universe))?.[1] ?? t.universe;
}

export type Tone = 'archive' | 'infinity' | 'multiverse' | 'doom';

/** Which accent colour a title belongs to. Phase Six is the road to Doomsday. */
export function toneOf(t: Title): Tone {
  if (t.saga === 'infinity') return 'infinity';
  if (t.saga === 'multiverse') return t.phase === 6 ? 'doom' : 'multiverse';
  return 'archive';
}
