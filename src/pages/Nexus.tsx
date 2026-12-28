import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, Share2 } from 'lucide-react';
import { NEXT_EVENT, THREADS } from '../data/nexus.ts';
import { DOOMSDAY_PREP, FAST_TRACK } from '../data/story.ts';
import { NexusMap } from '../components/NexusMap.tsx';
import { Bar, ICON, PageHead, Segmented, Spoiler } from '../components/ui.tsx';
import { fmtRuntime, isUpcoming, mustTitle, runtimeLabel, tally, yearOf } from '../lib/catalog.ts';
import { daysUntil } from '../lib/dates.ts';
import { useDossier } from '../lib/dossier.ts';
import { useReveal } from '../lib/motion.ts';
import { cardBlob, download, drawCard } from '../lib/shareCard.ts';
import { setTone } from '../lib/stage.ts';
import { cleanCodename, patch, statusOf, toggleMark, useStore } from '../lib/store.ts';

type Track = 'fast' | 'full';

const sorted = (ids: string[]) =>
  ids
    .map(mustTitle)
    .filter((t) => !isUpcoming(t))
    .sort((a, b) => a.release.localeCompare(b.release));
const TRACKS = { fast: sorted(FAST_TRACK), full: sorted(DOOMSDAY_PREP) };

function CatchUp() {
  const { progress, codename, hoursPerWeek } = useStore();
  const { open } = useDossier();
  const [track, setTrack] = useState<Track>('fast');
  const [message, setMessage] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);

  const titles = TRACKS[track];
  const n = useMemo(() => tally(titles, progress), [titles, progress]);
  const left = titles.filter((t) => !statusOf(t.id, progress));
  const minutesLeft = left.reduce((m, t) => m + t.runtime, 0);
  const days = daysUntil(NEXT_EVENT.date);
  const needed = days ? minutesLeft / 60 / (days / 7) : 0;
  const films = left.filter((t) => t.kind === 'film').length;
  const episodes = left.reduce((e, t) => e + (t.eps ?? 0), 0);
  const trackName = track === 'fast' ? 'Fast track' : 'Full preparation';

  useEffect(() => {
    if (!canvas.current) return;
    void drawCard(canvas.current, {
      codename,
      track: trackName,
      pct: n.pct,
      done: n.done,
      total: n.total,
      hoursLeft: Math.round(minutesLeft / 60),
      days,
      event: 'Secret Wars',
      next: left[0]?.title ?? null,
      marks: titles.map((t) => statusOf(t.id, progress) !== null),
    });
  }, [codename, trackName, n, minutesLeft, days, titles, progress]);

  const fileName = `marvelathon-${n.pct}-percent.png`;
  const save = async () => {
    if (!canvas.current) return;
    try {
      download(await cardBlob(canvas.current), fileName);
      setMessage('Card saved.');
    } catch {
      setMessage('Your browser could not export the card.');
    }
  };
  const share = async () => {
    if (!canvas.current) return;
    try {
      const file = new File([await cardBlob(canvas.current)], fileName, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: 'My MCU progress' });
      else await save();
    } catch (err) {
      // Closing the share sheet is not an error.
      if (!(err instanceof DOMException && err.name === 'AbortError')) setMessage('Sharing failed. Try saving the card instead.');
    }
  };

  return (
    <section className="catch" id="catch-up">
      <header className="sec-head" data-reveal>
        <h2>Road to Doomsday</h2>
        <p>
          What to watch before {NEXT_EVENT.name} arrives on 17 December 2027. The fast track is the shortest route that still makes sense; full
          preparation covers every setup.
        </p>
        <Segmented
          label="Checklist"
          value={track}
          options={[
            { id: 'fast', label: `Fast track ${TRACKS.fast.length}` },
            { id: 'full', label: `Full preparation ${TRACKS.full.length}` },
          ]}
          onChange={setTrack}
        />
      </header>

      <div className="catch-top" data-reveal>
        <div className="catch-figure">
          <p>
            <b>{left.length}</b>
            <span>{left.length === 1 ? 'title' : 'titles'} to go</span>
          </p>
          <Bar pct={n.pct} label={`${trackName} progress`} />
          <dl>
            <div>
              <dt>Remaining</dt>
              <dd>{[films && `${films} films`, episodes && `${episodes} episodes`].filter(Boolean).join(', ') || 'Nothing'}</dd>
            </div>
            <div>
              <dt>Screen time</dt>
              <dd>{fmtRuntime(minutesLeft) || 'None'}</dd>
            </div>
            <div>
              <dt>Pace needed</dt>
              <dd>
                {minutesLeft ? `${needed.toFixed(1)}h a week for ${days} days` : 'You are ready'}
                {minutesLeft > 0 && <small>{hoursPerWeek >= needed ? `Your ${hoursPerWeek}h pace covers it` : `Your pace is ${hoursPerWeek}h`}</small>}
              </dd>
            </div>
          </dl>
        </div>
        <figure className="card">
          <canvas ref={canvas} role="img" aria-label={`Progress card: ${n.pct}% of the ${trackName.toLowerCase()} complete`} />
          <figcaption>
            <label>
              Codename
              <input value={codename} placeholder="Agent" maxLength={20} onChange={(e) => patch({ codename: cleanCodename(e.target.value) })} />
            </label>
            <button type="button" className="btn btn-solid" onClick={share}>
              <Share2 {...ICON} /> Share
            </button>
            <button type="button" className="btn" onClick={save}>
              <Download {...ICON} /> Save image
            </button>
          </figcaption>
          <p role="status" className="dim">
            {message}
          </p>
        </figure>
      </div>

      <ol className="checklist">
        {titles.map((t) => {
          const st = statusOf(t.id, progress);
          return (
            <li key={t.id} className={st ? 'is-done' : ''}>
              <button type="button" className="tick" aria-pressed={st === 'w'} aria-label={`Mark ${t.title} as watched`} onClick={() => toggleMark(t.id, 'w')}>
                <Check size={14} strokeWidth={2} />
              </button>
              <button type="button" className="check-name" onClick={() => open('title', t.id)}>
                {t.title}
              </button>
              <small>{[yearOf(t), runtimeLabel(t)].filter(Boolean).join(' / ')}</small>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Nexus() {
  const [active, setActive] = useState(THREADS[0].id);
  const { progress } = useStore();
  const { open } = useDossier();
  const root = useRef<HTMLDivElement>(null);
  const thread = THREADS.find((t) => t.id === active) ?? THREADS[0];

  useEffect(() => setTone('doom'), []);
  useReveal(root);

  return (
    <div className="page nexus" ref={root}>
      <PageHead title="The Nexus">
        <p>{THREADS.length} plot threads, one collision. Pick a thread to follow it from its first hint into Avengers: Doomsday.</p>
      </PageHead>

      <NexusMap active={active} onPick={setActive} onOpen={(id) => open('title', id)} />

      <div className="thread-tabs" role="group" aria-label="Threads">
        {THREADS.map((t) => (
          <button key={t.id} type="button" className="chip" aria-pressed={t.id === active} onClick={() => setActive(t.id)}>
            {t.name}
          </button>
        ))}
      </div>

      <section className="thread-detail" key={thread.id} aria-live="polite">
        <header>
          <h2>{thread.name}</h2>
          <p>{thread.brief}</p>
        </header>
        <ol>
          {thread.steps.map((s) => {
            const t = mustTitle(s.title);
            return (
              <li key={s.title} className={statusOf(s.title, progress) ? 'is-done' : ''}>
                <span className="code">{yearOf(t)}</span>
                <button type="button" onClick={() => open('title', s.title)}>
                  {t.title}
                </button>
                <Spoiler label="Reveal connection">
                  <p>{s.note}</p>
                </Spoiler>
              </li>
            );
          })}
        </ol>
      </section>

      <CatchUp />
    </div>
  );
}
