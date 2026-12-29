import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Clapperboard, FileText, LocateFixed, SkipForward } from 'lucide-react';
import type { Tier, Title } from '../data/types.ts';
import { MarkButtons } from '../components/DossierDrawer.tsx';
import { Bar, ICON, PageHead, Poster, Segmented, Spoiler } from '../components/ui.tsx';
import {
  CORE,
  creditsOf,
  earthOf,
  entriesFor,
  fmtDate,
  fmtRuntime,
  FORMATS,
  indiaOf,
  isPreset,
  isUpcoming,
  KIND_LABEL,
  matches,
  mustTitle,
  phaseLabel,
  runtimeLabel,
  tally,
  TIERS,
  toneOf,
  yearOf,
  type Tone,
} from '../lib/catalog.ts';
import { finishDate, fmtLong } from '../lib/dates.ts';
import { useDossier } from '../lib/dossier.ts';
import { gsap, reducedMotion, ScrollTrigger, scrollToEl, useGsap, useTilt } from '../lib/motion.ts';
import { firePulse, setStage, setTone } from '../lib/stage.ts';
import { patch, statusOf, toggleMark, useStore, type Mark } from '../lib/store.ts';

interface Section {
  name: string;
  detail: string;
  tone: Tone;
  items: Title[];
}

/** Story sections carry their dates in brackets: "The Civil War era (2016 – 2017)". */
function splitName(raw: string) {
  const m = raw.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  return m ? { name: m[1], detail: m[2] } : { name: raw, detail: '' };
}

function toSections(titles: { title: Title; section: string }[]): Section[] {
  const out: (Section & { raw: string })[] = [];
  for (const { title, section } of titles) {
    const last = out.at(-1);
    if (last?.raw === section) last.items.push(title);
    else out.push({ raw: section, ...splitName(section), tone: 'archive', items: [title] });
  }
  for (const s of out) {
    const lead = s.items.find((t) => t.tier === 1) ?? s.items[0];
    s.tone = toneOf(lead);
    if (!s.detail) {
      const years = s.items.map(yearOf);
      s.detail = years[0] === years.at(-1) ? years[0] : `${years[0]} to ${years.at(-1)}`;
    }
  }
  return out;
}

/* ------------------------------ one title ------------------------------ */

interface LogEntryProps {
  title: Title;
  status: Mark | null;
  isNext: boolean;
  story: boolean;
  onOpen: (id: string) => void;
}

const LogEntry = memo(function LogEntry({ title: t, status, isNext, story, onOpen }: LogEntryProps) {
  const [intel, setIntel] = useState(false);
  const poster = useRef<HTMLButtonElement>(null);
  const before = useRef(status);

  // The poster turns over once when the title is marked as watched, wherever that was done.
  useEffect(() => {
    const flipped = status === 'w' && before.current !== 'w';
    before.current = status;
    if (!flipped || reducedMotion()) return;
    poster.current?.firstElementChild?.animate(
      [
        { transform: 'perspective(600px) translateZ(0) rotateY(0deg)' },
        { transform: 'perspective(600px) translateZ(70px) rotateY(180deg)', offset: 0.5 },
        { transform: 'perspective(600px) translateZ(0) rotateY(360deg)' },
      ],
      { duration: 900, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' },
    );
  }, [status]);
  const scenes = creditsOf(t);
  const upcoming = isUpcoming(t);
  const cls = [
    'rec',
    'glow',
    t.tier >= 3 ? 'is-branch' : '',
    t.kind === 'scene' ? 'is-scene' : '',
    status === 'w' ? 'is-watched' : '',
    status === 's' ? 'is-skipped' : '',
    isNext ? 'is-next' : '',
  ];
  return (
    <li id={`rec-${t.id}`} className={cls.filter(Boolean).join(' ')} data-accent={toneOf(t)}>
      <button ref={poster} type="button" className="rec-poster tilt" onClick={() => onOpen(t.id)} aria-label={`Open dossier: ${t.title}`}>
        <Poster title={t} />
      </button>
      <div className="rec-main">
        <p className="code">
          <b>{story ? t.when : fmtDate(t)}</b>
          {isNext && <mark>Up next</mark>}
          {upcoming && <mark className="quiet">Not released</mark>}
        </p>
        <h3>
          <button type="button" onClick={() => onOpen(t.id)}>
            {t.title}
          </button>
        </h3>
        <p className="rec-meta">
          {[KIND_LABEL[t.kind], phaseLabel(t.phase), t.tier === 1 && t.id !== 'f4-first-steps' ? '' : earthOf(t), runtimeLabel(t), story ? `Released ${yearOf(t)}` : `Set: ${t.when}`]
            .filter(Boolean)
            .map((x) => (
              <span key={x}>{x}</span>
            ))}
        </p>
        <div className="rec-tools">
          <button type="button" onClick={() => onOpen(t.id)}>
            <FileText {...ICON} size={14} /> Dossier
          </button>
          {scenes && scenes.length > 0 && (
            <button type="button" aria-expanded={intel} onClick={() => setIntel((v) => !v)}>
              <Clapperboard {...ICON} size={14} /> {scenes.length} credits {scenes.length === 1 ? 'scene' : 'scenes'}
            </button>
          )}
          {scenes?.length === 0 && <span className="none">No credits scenes</span>}
        </div>
        {intel && scenes && (
          <Spoiler label="Reveal post-credits intel">
            <ul className="rec-intel">
              {scenes.map((s, i) => (
                <li key={i}>
                  <span className="code">{s.slot === 'mid' ? 'Mid' : s.slot === 'post' ? 'Post' : s.slot === 'pre' ? 'Pre' : 'Ext'}</span>
                  <p>
                    {s.text}
                    {s.leadsTo && <em> Sets up {s.leadsTo.map((id) => mustTitle(id).title).join(', ')}.</em>}
                  </p>
                </li>
              ))}
            </ul>
          </Spoiler>
        )}
      </div>
      <div className="rec-marks">
        <button
          type="button"
          className="mark mark-w"
          aria-pressed={status === 'w'}
          aria-label={`${status === 'w' ? 'Unmark' : 'Mark'} ${t.title} as watched`}
          title="Watched"
          onClick={() => toggleMark(t.id, 'w')}
        >
          <Check size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="mark mark-s"
          aria-pressed={status === 's'}
          aria-label={`${status === 's' ? 'Unskip' : 'Skip'} ${t.title}`}
          title="Skip"
          onClick={() => toggleMark(t.id, 's')}
        >
          <SkipForward {...ICON} />
        </button>
      </div>
    </li>
  );
});

/* ------------------------------ up next ------------------------------ */

interface UpNextProps {
  /** The next few titles still to watch. The first is the one to play. */
  queue: Title[];
  /** For example "12 of 59, Doomsday prep" */
  position: string;
  story: boolean;
  onOpen: (id: string) => void;
  onLocate: (id: string) => void;
}

function UpNext({ queue, position, story, onOpen, onLocate }: UpNextProps) {
  const t = queue.at(0);
  // The poster that was in front stays just long enough to fly off the stack.
  const [gone, setGone] = useState<Title | null>(null);
  const front = useRef(t);
  useLayoutEffect(() => {
    if (front.current && front.current !== t) setGone(front.current);
    front.current = t;
  }, [t]);

  if (!t) {
    return (
      <section className="upnext is-clear" aria-label="Up next">
        <h2>All caught up</h2>
        <p className="upnext-note">You have finished everything released in this view. Anything left is still to come.</p>
      </section>
    );
  }
  const services = indiaOf(t)?.stream.map(([name]) => name).join(', ');
  const note = story && t.spoiler ? t.spoiler : t.note;
  return (
    <section className="upnext tilt" aria-label="Up next" data-accent={toneOf(t)}>
      <button type="button" className="upnext-poster" onClick={() => onOpen(t.id)} aria-label={`Open dossier: ${t.title}`}>
        {gone && !queue.includes(gone) && (
          <span key={gone.id} className="upnext-card is-gone">
            <Poster title={gone} eager />
          </span>
        )}
        {queue.map((q, i) => (
          <span key={q.id} className="upnext-card" data-depth={i}>
            <Poster title={q} eager />
          </span>
        ))}
      </button>
      <div key={t.id} className="upnext-main">
        <p className="code">
          <b>Up next</b> {position}
        </p>
        <h2>
          <button type="button" onClick={() => onOpen(t.id)}>
            {t.title}
          </button>
        </h2>
        <p className="rec-meta">
          {[fmtDate(t), runtimeLabel(t), `Set: ${t.when}`, services && `Streaming in India: ${services}`].filter(Boolean).map((x) => (
            <span key={x}>{x}</span>
          ))}
        </p>
        {note && <p className="upnext-note">{note}</p>}
      </div>
      <div className="upnext-acts">
        <MarkButtons title={t} />
        <button type="button" className="btn btn-ghost" onClick={() => onLocate(t.id)}>
          <LocateFixed {...ICON} /> Find in list
        </button>
      </div>
    </section>
  );
}

/* ------------------------------ page ------------------------------ */

const ORDERS = [
  { id: 'release', label: 'Release order' },
  { id: 'story', label: 'Story order' },
] as const;

const SAGAS = [
  { name: 'Infinity Saga', accent: 'infinity', titles: CORE.filter((t) => t.saga === 'infinity') },
  { name: 'Multiverse Saga', accent: 'multiverse', titles: CORE.filter((t) => t.saga === 'multiverse') },
];

export function Journey() {
  const store = useStore();
  const { progress, order, format, tiers, hideDone, hoursPerWeek } = store;
  const [params, setParams] = useSearchParams();
  const { open } = useDossier();
  const log = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Marking a title should not make it vanish from under the cursor, so "hide done" works from a snapshot
  // that is refreshed only when a filter changes.
  const [hidden, setHidden] = useState(progress);
  useEffect(() => setHidden(progress), [hideDone, order, format, tiers]); // progress is deliberately left out

  const { sections, titles } = useMemo(() => {
    const list = entriesFor(order).filter(
      ({ title: t }) => matches(t, format, tiers) && !(hideDone && statusOf(t.id, hidden)),
    );
    return { sections: toSections(list), titles: list.map((e) => e.title) };
  }, [order, format, tiers, hideDone, hidden]);

  const real = useMemo(() => titles.filter((t) => t.kind !== 'scene' && !isUpcoming(t)), [titles]);
  const total = tally(real, progress);
  const minutesLeft = real.reduce((n, t) => n + (statusOf(t.id, progress) ? 0 : t.runtime), 0);
  const onOpen = useCallback((id: string) => open('title', id), [open]);
  const queue = useMemo(() => {
    const left = entriesFor(order).filter(
      ({ title: t }) => t.kind !== 'scene' && matches(t, format, tiers) && !isUpcoming(t) && !statusOf(t.id, progress),
    );
    return left.slice(0, 4).map((e) => e.title);
  }, [order, format, tiers, progress]);

  const next = queue.at(0);

  // Counted before "hide done" is applied, so the number does not shrink as you go.
  const position = useMemo(() => {
    const list = entriesFor(order).filter(({ title: t }) => t.kind !== 'scene' && matches(t, format, tiers));
    const at = list.findIndex((e) => e.title.id === next?.id) + 1;
    return `${at} of ${list.length}, ${isPreset(format) ? FORMATS.find((f) => f.id === format)?.label : `${order} order`}`;
  }, [order, format, tiers, next]);

  /* Which section is on screen: drives the side navigation and the accent colour. */
  useEffect(() => {
    const nodes = [...(log.current?.querySelectorAll<HTMLElement>('[data-section]') ?? [])];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.section));
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [sections]);
  const tone = sections[active]?.tone ?? 'archive';
  // Scrolling moves the camera here. With reduced motion it steps to each saga instead.
  useEffect(() => setTone(tone, reducedMotion()), [tone]);

  useTilt();

  /* The backdrop is bright behind the page heading and steps back once the list begins. */
  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    setStage(0);
    root.classList.add('is-overture');
    return () => root.classList.remove('is-overture');
  }, []);

  /* Watching something sends a pulse down the timeline. */
  const watched = useMemo(() => Object.values(progress).filter((m) => m === 'w').length, [progress]);
  const watchedBefore = useRef(watched);
  useEffect(() => {
    if (watched > watchedBefore.current) firePulse();
    watchedBefore.current = watched;
  }, [watched]);

  /* Rows swing into place as they arrive, and fold back when they leave through the bottom. */
  useEffect(() => {
    const rows = log.current?.querySelectorAll<HTMLElement>('.rec') ?? [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const row = e.target as HTMLElement;
          if (e.isIntersecting) row.dataset.in = '';
          else if (e.boundingClientRect.top > 0) delete row.dataset.in;
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [sections]);

  /* The rail fills and the camera travels as you scroll. */
  useGsap(
    log,
    () => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => setStage(self.progress),
      });
      ScrollTrigger.create({
        trigger: log.current,
        start: 'top 55%',
        end: 'max',
        onToggle: (self) => document.documentElement.classList.toggle('is-overture', !self.isActive),
      });
      gsap.fromTo(
        '.rail-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: log.current, start: 'top 45%', end: 'bottom 45%', scrub: true } },
      );
    },
    [sections],
  );

  /* `?focus=id` jumps to a title, clearing any filter that hides it. */
  const focus = params.get('focus');
  useEffect(() => {
    if (!focus) return;
    const list = entriesFor(order);
    // A season split into episode blocks is listed under its first block in story order.
    const target = list.find((e) => e.title.id === focus)?.title ?? list.find((e) => e.title.parent === focus)?.title;
    if (!target) {
      // Only listed in the other order (relocated scenes, for example).
      if (entriesFor(order === 'story' ? 'release' : 'story').some((e) => e.title.id === focus)) patch({ order: order === 'story' ? 'release' : 'story' });
      return;
    }
    const el = document.getElementById(`rec-${target.id}`);
    if (!el) {
      patch({ format: 'all', hideDone: false, tiers: tiers.includes(target.tier) ? tiers : [...tiers, target.tier].sort() });
      return;
    }
    // Wait for layout, then go. The parameter is dropped so a refresh does not jump again.
    const id = window.setTimeout(() => {
      scrollToEl(el, -window.innerHeight / 3);
      el.classList.add('is-found');
      window.setTimeout(() => el.classList.remove('is-found'), 2600);
      setParams(
        (prev) => {
          const p = new URLSearchParams(prev);
          p.delete('focus');
          return p;
        },
        { replace: true, preventScrollReset: true },
      );
    }, 120);
    return () => window.clearTimeout(id);
  }, [focus, order, tiers, sections, setParams]);

  const locate = (id: string) => setParams({ focus: id }, { replace: true, preventScrollReset: true });
  const toggleTier = (t: Tier) => {
    const on = tiers.includes(t) ? tiers.filter((x) => x !== t) : [...tiers, t].sort();
    if (on.length) patch({ tiers: on });
  };
  const jump = (i: number) => {
    const el = log.current?.querySelector<HTMLElement>(`[data-section="${i}"]`);
    if (el) scrollToEl(el, -150);
  };

  return (
    <div className="page journey">
      <PageHead title="The Journey">
        <p>
          {order === 'release'
            ? 'In the order audiences saw it. The best route for a first watch, because nothing is spoiled early.'
            : 'In the order it happens, from ancient Wakanda to the last incursion. Best for a rewatch: some reveals come early.'}
        </p>
      </PageHead>

      <UpNext queue={queue} position={position} story={order === 'story'} onOpen={onOpen} onLocate={locate} />

      <div className="deck">
        <Segmented label="Order" value={order} options={[...ORDERS]} onChange={(v) => patch({ order: v })} />
        <Segmented label="Format" value={format} options={FORMATS} onChange={(v) => patch({ format: v })} />
        <button type="button" className="chip" aria-pressed={hideDone} onClick={() => patch({ hideDone: !hideDone })}>
          Hide done
        </button>
      </div>

      <div className="journey-grid">
        <aside className="side">
          <div className="side-total">
            <p>
              <b>{total.pct}%</b>
              <span>
                {total.done} of {total.total} titles
              </span>
            </p>
            {SAGAS.map((s) => {
              const n = tally(s.titles, progress);
              return (
                <div key={s.name} className="side-saga" data-accent={s.accent}>
                  <span>
                    {s.name}
                    <i>
                      {n.done}/{n.total}
                    </i>
                  </span>
                  <Bar pct={n.pct} label={`${s.name} progress`} />
                </div>
              );
            })}
          </div>
          <nav className="side-nav" aria-label="Sections" data-lenis-prevent>
            {sections.map((s, i) => {
              const n = tally(s.items, progress);
              return (
                <button key={`${s.name}${i}`} type="button" data-accent={s.tone} aria-current={i === active ? 'true' : undefined} onClick={() => jump(i)}>
                  <span>{s.name}</span>
                  <i>
                    {n.done}/{n.total}
                  </i>
                  <Bar pct={n.pct} label={`${s.name} progress`} />
                </button>
              );
            })}
          </nav>
          <div className="side-pace">
            <label htmlFor="pace">
              {hoursPerWeek}h a week <span>{fmtRuntime(minutesLeft) || '0h'} left</span>
            </label>
            <input
              id="pace"
              type="range"
              min={1}
              max={70}
              value={hoursPerWeek}
              onChange={(e) => patch({ hoursPerWeek: Number(e.target.value) })}
            />
            <p>{minutesLeft ? `Done by ${fmtLong(finishDate(minutesLeft, hoursPerWeek))}` : 'Everything released is done.'}</p>
          </div>
        </aside>

        <div className="log" ref={log}>
          <div className="scope" role="group" aria-label="Universes">
            {TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                className="chip"
                title={t.hint}
                aria-pressed={!isPreset(format) && tiers.includes(t.id)}
                disabled={isPreset(format)}
                onClick={() => toggleTier(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="rail" aria-hidden="true">
            <i className="rail-fill" />
          </div>
          {sections.map((s, i) => (
            <section key={`${s.name}${i}`} data-section={i} data-accent={s.tone} className="log-sec">
              <header>
                <h2>{s.name}</h2>
                <p className="code">{s.detail}</p>
              </header>
              <ol>
                {s.items.map((t) => (
                  <LogEntry
                    key={t.id}
                    title={t}
                    status={statusOf(t.id, progress)}
                    isNext={next?.id === t.id}
                    story={order === 'story'}
                    onOpen={onOpen}
                  />
                ))}
              </ol>
            </section>
          ))}
          {sections.length === 0 && (
            <div className="empty">
              <h2>Nothing left in this view</h2>
              <p>Every title that matches these filters is done or hidden.</p>
              <button type="button" className="btn" onClick={() => patch({ format: 'all', hideDone: false })}>
                Show everything
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
