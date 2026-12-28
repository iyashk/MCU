import { useLayoutEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ARTIFACTS } from '../data/artifacts.ts';
import { CHARACTERS } from '../data/characters.ts';
import { FACTIONS } from '../data/factions.ts';
import { NEXT_EVENT, THREADS } from '../data/nexus.ts';
import { STORYLINE } from '../data/storyline.ts';
import { Bar, ICON } from '../components/ui.tsx';
import { CORE, fmtRuntime, nextUp, phaseLabel, RELEASED_COUNT, runtimeLabel, tally, type Tone } from '../lib/catalog.ts';
import { daysUntil } from '../lib/dates.ts';
import { gsap, ScrollTrigger, useGsap, useReveal } from '../lib/motion.ts';
import { setStage, setTone } from '../lib/stage.ts';
import { useStore } from '../lib/store.ts';

const INFINITY = CORE.filter((t) => t.saga === 'infinity');
const MULTIVERSE = CORE.filter((t) => t.saga === 'multiverse');

const TONES: Tone[] = ['archive', 'infinity', 'multiverse', 'doom'];

export function Gateway() {
  const { progress, order } = useStore();
  const root = useRef<HTMLDivElement>(null);
  const ride = useRef<HTMLDivElement>(null);

  const all = useMemo(() => tally(CORE, progress), [progress]);
  const infinity = useMemo(() => tally(INFINITY, progress), [progress]);
  const multiverse = useMemo(() => tally(MULTIVERSE, progress), [progress]);
  const next = nextUp(order, 'all', [1], progress);
  const days = daysUntil(NEXT_EVENT.date);

  // ScrollTrigger only reports changes, so start from the beginning of the timeline.
  // This has to run before the triggers below, which correct it when the page opens part-way down.
  useLayoutEffect(() => {
    setStage(0);
    setTone('archive', false);
  }, []);

  useGsap(root, () => {
    // The whole ride maps to the camera's position on the timeline.
    ScrollTrigger.create({
      trigger: ride.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setStage(self.progress),
    });

    gsap.from('[data-hero] > *', { autoAlpha: 0, y: 36, duration: 1.1, ease: 'power3.out', stagger: 0.09, delay: 0.15 });
    gsap.to('[data-hero]', {
      autoAlpha: 0,
      yPercent: -14,
      ease: 'none',
      scrollTrigger: { trigger: '[data-hero]', start: 'bottom 72%', end: 'bottom 24%', scrub: true },
    });

    gsap.utils.toArray<HTMLElement>('[data-chapter]').forEach((el, i) => {
      const panel = el.querySelector('.chapter-panel');
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) setTone(TONES[i + 1], false);
        },
        onLeaveBack: () => {
          if (i === 0) setTone('archive', false);
        },
      });
      // Each panel is sticky; it fades in as its chapter arrives and out as the camera moves on.
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: true } })
        .fromTo(panel, { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' })
        .to(panel, { duration: 0.42 })
        .to(panel, { autoAlpha: 0, y: -50, duration: 0.28, ease: 'power2.in' });
    });
  });
  useReveal(root);

  const started = Object.keys(progress).length > 0;

  return (
    <div ref={root} className="gateway">
      <div ref={ride}>
        <section className="hero">
          <div className="hero-copy" data-hero>
            <h1>
              The whole MCU,
              <br />
              in order.
            </h1>
            <p className="hero-lede">
              {RELEASED_COUNT} films, series and specials on one timeline. Mark what you have seen, and always know what comes next.
            </p>
            <div className="hero-cta">
              {next ? (
                <Link to={`/journey?focus=${next.id}`} className="btn btn-solid btn-lg">
                  {started ? 'Resume journey' : 'Start the journey'} <ArrowRight {...ICON} size={18} />
                </Link>
              ) : (
                <Link to="/nexus" className="btn btn-solid btn-lg">
                  All caught up. See what is next <ArrowRight {...ICON} size={18} />
                </Link>
              )}
              {next && (
                <p className="hero-next">
                  Next: <b>{next.title}</b>
                  <span>{runtimeLabel(next)}</span>
                </p>
              )}
            </div>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Core titles watched</dt>
              <dd>
                {all.done} <span>/ {all.total}</span>
              </dd>
            </div>
            <div>
              <dt>Runtime completed</dt>
              <dd>{fmtRuntime(all.minutesDone) || '0h'}</dd>
            </div>
            <div>
              <dt>Current phase</dt>
              <dd>{next ? phaseLabel(next.phase) : 'Complete'}</dd>
            </div>
            <div>
              <dt>{NEXT_EVENT.name.replace('Avengers: ', '')}</dt>
              <dd>
                {days} <span>days</span>
              </dd>
            </div>
          </dl>
          <span className="hero-scroll" aria-hidden="true">
            <ArrowDown {...ICON} />
          </span>
        </section>

        <section className="chapter" data-chapter data-accent="infinity">
          <div className="chapter-panel">
            <p className="code">2008 to 2019</p>
            <h2>The Infinity Saga</h2>
            <p>
              Six stones, one gauntlet and the team that kept coming back. {INFINITY.length} core titles, held together as a single
              line.
            </p>
            <Bar pct={infinity.pct} label="Infinity Saga progress" />
            <p className="chapter-stat">
              {infinity.done} of {infinity.total} done
              <Link to="/journey">
                Open the log <ArrowRight {...ICON} size={14} />
              </Link>
            </p>
          </div>
        </section>
        <section className="chapter is-right" data-chapter data-accent="multiverse">
          <div className="chapter-panel">
            <p className="code">2021 to now</p>
            <h2>The Multiverse Saga</h2>
            <p>One line becomes many. {MULTIVERSE.length} core titles so far, spread over branches that keep crossing.</p>
            <Bar pct={multiverse.pct} label="Multiverse Saga progress" />
            <p className="chapter-stat">
              {multiverse.done} of {multiverse.total} done
              <Link to="/nexus">
                Trace the threads <ArrowRight {...ICON} size={14} />
              </Link>
            </p>
          </div>
        </section>
        <section className="chapter" data-chapter data-accent="doom">
          <div className="chapter-panel">
            <p className="code">17 December 2027</p>
            <h2>The Doomsday Horizon</h2>
            <p>
              Doomsday has arrived. {NEXT_EVENT.name} closes the saga in {days} days, which is enough time to catch up properly.
            </p>
            <p className="chapter-stat">
              <Link to="/nexus#catch-up">
                Plan your catch-up <ArrowRight {...ICON} size={14} />
              </Link>
            </p>
          </div>
        </section>
      </div>

      <section className="directory">
        <Link to="/journey" data-reveal>
          <b>Journey</b>
          <span>The full watch log, in release order or story order, with post-credits intel for every core title.</span>
          <em>{RELEASED_COUNT} titles</em>
        </Link>
        <Link to="/archive" data-reveal>
          <b>Archive</b>
          <span>Heroes, villains, artifacts and factions, each linked to the titles where they matter.</span>
          <em>{CHARACTERS.length + ARTIFACTS.length + FACTIONS.length} files</em>
        </Link>
        <Link to="/nexus" data-reveal>
          <b>Nexus</b>
          <span>A map of the plot threads that meet in Doomsday, and a checklist to get you there.</span>
          <em>{THREADS.length} threads</em>
        </Link>
        <Link to="/storyline" data-reveal>
          <b>Storyline</b>
          <span>The entire story told in plain prose, from the first Infinity Stone to the last incursion.</span>
          <em>{STORYLINE.length} chapters</em>
        </Link>
      </section>
    </div>
  );
}
