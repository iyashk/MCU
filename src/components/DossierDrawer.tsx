import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, ExternalLink, SkipForward, X } from 'lucide-react';
import { INDIA_CHECKED } from '../data/india.ts';
import { TITLE_BY_ID } from '../data/titles.ts';
import type { Conf, CreditScene, Title } from '../data/types.ts';
import { creditsOf, earthOf, entriesFor, fmtDate, indiaOf, isUpcoming, KIND_LABEL, mustTitle, phaseLabel, runtimeLabel, yearOf } from '../lib/catalog.ts';
import { useDossier, type DossierRef } from '../lib/dossier.ts';
import { entitiesIn, findEntity, subtitleOf, type Entity } from '../lib/entities.ts';
import { statusOf, toggleMark, useStore } from '../lib/store.ts';
import { Dialog, ICON, Poster, Spoiler } from './ui.tsx';

const CONF: Record<Conf, string> = {
  official: 'Official Disney+ timeline',
  derived: 'Derived from tie-ins',
  disputed: 'Sources disagree',
  unplaced: 'No canonical placement',
};

const SLOT: Record<CreditScene['slot'], string> = {
  pre: 'Before the credits',
  mid: 'Mid-credits',
  post: 'Post-credits',
  extended: 'Extended ending',
};

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function MarkButtons({ title }: { title: Title }) {
  const { progress } = useStore();
  const st = statusOf(title.id, progress);
  return (
    <div className="mark-row">
      <button type="button" className={`btn${st === 'w' ? ' is-on' : ' btn-solid'}`} aria-pressed={st === 'w'} onClick={() => toggleMark(title.id, 'w')}>
        <Check {...ICON} /> {st === 'w' ? 'Watched' : 'Mark watched'}
      </button>
      <button type="button" className={`btn${st === 's' ? ' is-on' : ''}`} aria-pressed={st === 's'} onClick={() => toggleMark(title.id, 's')}>
        <SkipForward {...ICON} /> {st === 's' ? 'Skipped' : 'Skip'}
      </button>
    </div>
  );
}

function CreditsIntel({ title }: { title: Title }) {
  const { open } = useDossier();
  const scenes = creditsOf(title);
  if (!scenes) return null;
  return (
    <section className="dos-sec">
      <h3>Post-credits intel</h3>
      {scenes.length === 0 && <p>No scenes. You can leave when the credits start.</p>}
      <ol className="intel">
        {scenes.map((s, i) => (
          <li key={i}>
            <p className="code">
              {SLOT[s.slot]}
              {s.episode && ` / ${s.episode}`}
              {s.only && ` / ${s.only}`}
            </p>
            <Spoiler label="Reveal scene">
              <p>{s.text}</p>
              {s.leadsTo && (
                <p className="leads">
                  Sets up{' '}
                  {s.leadsTo.map((id) => (
                    <button key={id} type="button" className="link" onClick={() => open('title', id)}>
                      {mustTitle(id).title}
                    </button>
                  ))}
                </p>
              )}
            </Spoiler>
          </li>
        ))}
      </ol>
    </section>
  );
}

function WhereToWatch({ title }: { title: Title }) {
  const r = indiaOf(title);
  const base = title.parent ? mustTitle(title.parent) : title;
  const link = r?.jw
    ? `https://www.justwatch.com${r.jw}`
    : `https://www.justwatch.com/in/search?q=${encodeURIComponent(base.title.replace(/\s*\(.*?\)\s*$/, ''))}`;
  const checked = new Date(`${INDIA_CHECKED}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  let status = '';
  if (!r?.stream.length) {
    // Checked in this order because the stored data can be older than the release itself.
    if (isUpcoming(title)) status = 'Not released yet.';
    else if (r?.cinema) status = 'In cinemas when last checked.';
    else if (/youtube/i.test(title.platform)) status = 'Free on YouTube.';
    else status = 'Not on an Indian subscription service when last checked.';
  }
  return (
    <section className="dos-sec">
      <h3>Where to watch in India</h3>
      {status && <p>{status}</p>}
      {r && r.stream.length > 0 && (
        <div className="services">
          {r.stream.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {name} <ExternalLink {...ICON} size={13} />
            </a>
          ))}
        </div>
      )}
      {r && r.rent.length > 0 && <p>Rent or buy: {r.rent.join(', ')}</p>}
      <p className="dim">
        Checked {checked}.{' '}
        <a href={link} target="_blank" rel="noopener noreferrer">
          See current options on JustWatch
        </a>
      </p>
    </section>
  );
}

function EntityLinks({ heading, items }: { heading: string; items: Entity[] }) {
  const { open } = useDossier();
  if (!items.length) return null;
  return (
    <section className="dos-sec">
      <h3>{heading}</h3>
      <div className="links">
        {items.map((e) => (
          <button key={`${e.kind}.${e.data.id}`} type="button" onClick={() => open(e.kind, e.data.id)}>
            {e.data.name}
            <small>{subtitleOf(e)}</small>
          </button>
        ))}
      </div>
    </section>
  );
}

function TitleDossier({ title }: { title: Title }) {
  const { order } = useStore();
  const { open } = useDossier();
  const list = entriesFor(order);
  const at = list.findIndex((e) => e.title.id === title.id);
  const prev = at > 0 ? list[at - 1].title : null;
  const next = at >= 0 ? (list[at + 1]?.title ?? null) : null;
  const parent = title.parent ? TITLE_BY_ID.get(title.parent) : undefined;

  return (
    <>
      <div className="dos-hero">
        <Poster title={title} eager />
        <div>
          <p className="code">{[KIND_LABEL[title.kind], phaseLabel(title.phase), earthOf(title)].filter(Boolean).join(' / ')}</p>
          <h2>{title.title}</h2>
          <MarkButtons title={title} />
        </div>
      </div>
      <dl className="facts">
        <Fact label="Released">{fmtDate(title)}</Fact>
        <Fact label="Takes place">{title.when}</Fact>
        <Fact label="Runtime">{runtimeLabel(title) || (title.kind === 'scene' ? 'A few minutes' : 'To be announced')}</Fact>
        <Fact label="Premiered on">{title.platform || 'Not listed'}</Fact>
        <Fact label="Story placement">{CONF[title.conf]}</Fact>
        <Fact label="Position">{at >= 0 ? `${at + 1} of ${list.length}, ${order} order` : `Not listed in ${order} order`}</Fact>
      </dl>
      {title.note && <p className="dos-note">{title.note}</p>}
      {order === 'story' && title.spoiler && <p className="dos-note is-tip">{title.spoiler}</p>}
      {parent && (
        <p className="dos-note">
          Part of{' '}
          <button type="button" className="link" onClick={() => open('title', parent.id)}>
            {parent.title}
          </button>
        </p>
      )}
      <CreditsIntel title={title} />
      <WhereToWatch title={title} />
      <EntityLinks heading="In the archive" items={entitiesIn(title.id)} />
      <Link className="btn" to={`/journey?focus=${title.id}`}>
        Find on the timeline <ArrowUpRight {...ICON} />
      </Link>
      <nav className="dos-nav" aria-label="Neighbouring titles">
        {prev ? (
          <button type="button" onClick={() => open('title', prev.id)}>
            <ChevronLeft {...ICON} /> <span>{prev.title}</span>
          </button>
        ) : (
          <span />
        )}
        {next && (
          <button type="button" onClick={() => open('title', next.id)}>
            <span>{next.title}</span> <ChevronRight {...ICON} />
          </button>
        )}
      </nav>
    </>
  );
}

function AppearsIn({ ids }: { ids: string[] }) {
  const { progress } = useStore();
  return (
    <section className="dos-sec">
      <h3>Appears in</h3>
      <ul className="appears">
        {ids.map((id) => {
          const t = mustTitle(id);
          const st = statusOf(id, progress);
          return (
            <li key={id}>
              <Link to={`/journey?focus=${id}`}>
                <Poster title={t} />
                <span>{t.title}</span>
                <small>{st === 'w' ? 'Watched' : yearOf(t)}</small>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const found = (kind: Entity['kind'], ids: string[] = []) => ids.map((id) => findEntity(kind, id)).filter((e) => e !== undefined);

function EntityDossier({ entity }: { entity: Entity }) {
  const e = entity.data;
  return (
    <>
      <div className="dos-head">
        <p className="code">{entity.kind === 'character' ? `${entity.data.earth} / ${entity.data.side}` : entity.data.category}</p>
        <h2>{e.name}</h2>
        {entity.kind === 'character' && entity.data.alias !== e.name && <p className="alias">{entity.data.alias}</p>}
      </div>
      <p className="dos-lede">{e.summary}</p>
      <dl className="facts">
        {entity.kind === 'character' && (
          <>
            <Fact label="Power class">{entity.data.power}</Fact>
            <Fact label="Abilities">{entity.data.abilities.join(', ')}</Fact>
          </>
        )}
        {entity.kind === 'artifact' && <Fact label="Origin">{entity.data.origin}</Fact>}
        {entity.kind === 'faction' && <Fact label="Base">{entity.data.base}</Fact>}
      </dl>
      <section className="dos-sec">
        <h3>{entity.kind === 'character' ? 'Arc' : 'History'}</h3>
        <Spoiler label="Reveal full history">
          <p>{e.arc}</p>
        </Spoiler>
      </section>
      {entity.kind === 'character' && (
        <EntityLinks heading="Linked files" items={[...found('faction', entity.data.factions), ...found('artifact', entity.data.artifacts)]} />
      )}
      {entity.kind === 'artifact' && (
        <Spoiler label="Reveal who has held it">
          <EntityLinks heading="Held by" items={found('character', entity.data.holders)} />
        </Spoiler>
      )}
      <AppearsIn ids={e.appearsIn} />
    </>
  );
}

function Body({ dossier }: { dossier: DossierRef }) {
  if (dossier.kind === 'title') {
    const t = TITLE_BY_ID.get(dossier.id);
    return t ? <TitleDossier title={t} /> : null;
  }
  const e = findEntity(dossier.kind, dossier.id);
  return e ? <EntityDossier entity={e} /> : null;
}

export function DossierDrawer() {
  const { current, close } = useDossier();
  const scroller = useRef<HTMLDivElement>(null);
  const key = current ? `${current.kind}.${current.id}` : '';

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
  }, [key]);

  return (
    <Dialog open={current !== null} onClose={close} className="drawer" label="Classified dossier">
      <div className="drawer-top">
        <span className="code">Classified dossier</span>
        <button type="button" className="tool" onClick={close} aria-label="Close dossier">
          <X {...ICON} />
        </button>
      </div>
      <div className="drawer-body" ref={scroller} data-lenis-prevent>
        {current && <Body key={key} dossier={current} />}
      </div>
    </Dialog>
  );
}
