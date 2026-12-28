import { THREADS } from '../data/nexus.ts';
import type { NexusThread } from '../data/types.ts';
import { mustTitle } from '../lib/catalog.ts';
import { statusOf, useStore } from '../lib/store.ts';

const W = 1240;
const LEFT = 176;
const RIGHT = 1010;
const TOP = 92;
const ROW = 62;
const HUB = { x: 1092, y: TOP + ((THREADS.length - 1) * ROW) / 2 };
const H = TOP + (THREADS.length - 1) * ROW + 56;

const FINALE = new Set(['doomsday', 'secret-wars']);

/** One column per title, in release order, so a title used by several threads lines up vertically. */
const COLUMNS = [...new Set(THREADS.flatMap((t) => t.steps.map((s) => s.title)))]
  .filter((id) => !FINALE.has(id))
  .sort((a, b) => mustTitle(a).release.localeCompare(mustTitle(b).release));
const xOf = (id: string) => LEFT + (COLUMNS.indexOf(id) / (COLUMNS.length - 1)) * (RIGHT - LEFT);
const yOf = (row: number) => TOP + row * ROW;

const SHORT: Record<string, string> = {
  'multiverse-of-madness': 'Multiverse of Madness',
  'falcon-winter-soldier': 'Falcon & Winter Soldier',
  'scene-endgame-encore': 'Endgame Encore',
  'f4-first-steps': 'First Steps',
};
const shortName = (id: string) => SHORT[id] ?? mustTitle(id).title.replace(/^(Avengers|Captain America|Spider-Man|Thor|Black Panther|X-Men): /, '').replace(/: Season (\d)/, ' S$1');

/** Titles that appear in more than one thread get a vertical connector. */
const TIES = COLUMNS.map((id) => ({ id, rows: THREADS.flatMap((t, i) => (t.steps.some((s) => s.title === id) ? [i] : [])) })).filter((t) => t.rows.length > 1);

/** Label positions above and below the line, tried in order until one is free. */
const SLOTS = [-16, 27, -33, 44];
const LABELS = new Map(
  THREADS.map((t) => {
    const ends = SLOTS.map(() => -Infinity);
    const at = t.steps
      .filter((s) => !FINALE.has(s.title))
      .map((s) => {
        const half = (shortName(s.title).length * 6.7) / 2;
        const x = xOf(s.title);
        const free = ends.findIndex((end) => x - half > end + 10);
        const slot = free < 0 ? 0 : free;
        ends[slot] = x + half;
        return SLOTS[slot];
      });
    return [t.id, at] as const;
  }),
);

function line(thread: NexusThread, row: number) {
  const xs = thread.steps.filter((s) => !FINALE.has(s.title)).map((s) => xOf(s.title));
  const y = yOf(row);
  const end = xs.at(-1) ?? LEFT;
  const bend = Math.max(end, RIGHT - 70);
  return `M${xs[0]} ${y} H${bend} C${bend + 70} ${y} ${HUB.x - 80} ${HUB.y} ${HUB.x} ${HUB.y}`;
}

export function NexusMap({
  active,
  onPick,
  onOpen,
}: {
  active: string;
  onPick: (id: string) => void;
  onOpen: (titleId: string) => void;
}) {
  const { progress } = useStore();
  const done = (id: string) => statusOf(id, progress) !== null;
  // The active thread is drawn last so it sits on top of the others.
  const rows = THREADS.map((t, i) => ({ t, i })).sort((a, b) => Number(a.t.id === active) - Number(b.t.id === active));

  return (
    <div className="map">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Map of plot threads leading into Avengers: Doomsday">
        {TIES.map((t) => (
          <line key={t.id} className="tie" x1={xOf(t.id)} x2={xOf(t.id)} y1={yOf(t.rows[0])} y2={yOf(t.rows.at(-1) ?? 0)} />
        ))}
        <path className="thread-out" d={`M${HUB.x} ${HUB.y} H${W - 34}`} />
        {rows.map(({ t, i }) => {
          const on = t.id === active;
          const steps = t.steps.filter((s) => !FINALE.has(s.title));
          return (
            <g key={t.id} className={`thread${on ? ' is-on' : ''}`}>
              <path className="thread-hit" d={line(t, i)} onClick={() => onPick(t.id)} />
              <path className="thread-line" d={line(t, i)} />
              <g className="thread-name" role="button" tabIndex={0} aria-pressed={on} onClick={() => onPick(t.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(t.id); } }}>
                <rect x={0} y={yOf(i) - 20} width={LEFT - 24} height={40} />
                <text x={12} y={yOf(i) + 5}>
                  {t.name}
                </text>
              </g>
              {steps.map((s, k) => (
                <g
                  key={s.title}
                  className={`node${done(s.title) ? ' is-done' : ''}`}
                  transform={`translate(${xOf(s.title)} ${yOf(i)})`}
                  role={on ? 'button' : undefined}
                  tabIndex={on ? 0 : -1}
                  aria-label={on ? `${mustTitle(s.title).title}, open dossier` : undefined}
                  onClick={() => (on ? onOpen(s.title) : onPick(t.id))}
                  onKeyDown={(e) => { if (on && e.key === 'Enter') onOpen(s.title); }}
                >
                  <circle r={16} className="node-hit" />
                  <circle r={on ? 6.5 : 4} />
                  {on && (
                    <text y={LABELS.get(t.id)?.[k]} textAnchor="middle">
                      {shortName(s.title)}
                    </text>
                  )}
                </g>
              ))}
            </g>
          );
        })}
        <g className={`node hub${done('doomsday') ? ' is-done' : ''}`} transform={`translate(${HUB.x} ${HUB.y})`} role="button" tabIndex={0} aria-label="Avengers: Doomsday, open dossier" onClick={() => onOpen('doomsday')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('doomsday'); }}>
          <circle r={26} className="hub-halo" />
          <circle r={13} />
          <text x={26} y={-26}>
            Doomsday
          </text>
        </g>
        <g className="node hub is-future" transform={`translate(${W - 34} ${HUB.y})`} role="button" tabIndex={0} aria-label="Avengers: Secret Wars, open dossier" onClick={() => onOpen('secret-wars')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('secret-wars'); }}>
          <circle r={9} />
          <text y={34} x={30} textAnchor="end">
            Secret Wars
          </text>
        </g>
      </svg>
    </div>
  );
}
