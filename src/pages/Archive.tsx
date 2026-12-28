import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ARTIFACTS } from '../data/artifacts.ts';
import { CHARACTERS } from '../data/characters.ts';
import { FACTIONS } from '../data/factions.ts';
import type { PowerClass } from '../data/types.ts';
import { ICON, PageHead, Segmented } from '../components/ui.tsx';
import { useDossier } from '../lib/dossier.ts';
import { ENTITIES, subtitleOf, type Entity } from '../lib/entities.ts';
import { setTone } from '../lib/stage.ts';

type Tab = Entity['kind'];

const TABS: { id: Tab; label: string }[] = [
  { id: 'character', label: `Characters ${CHARACTERS.length}` },
  { id: 'artifact', label: `Artifacts ${ARTIFACTS.length}` },
  { id: 'faction', label: `Factions ${FACTIONS.length}` },
];

const POWER: PowerClass[] = ['Human', 'Enhanced', 'Superhuman', 'Cosmic', 'Reality-level'];

/** The facet each tab filters by. */
const facetOf = (e: Entity) => (e.kind === 'character' ? e.data.side : e.data.category);
const earths = [...new Set(CHARACTERS.map((c) => c.earth))];

function PowerMeter({ value }: { value: PowerClass }) {
  const level = POWER.indexOf(value) + 1;
  return (
    <span className="power" title={`Power class: ${value}`}>
      <span className="power-pips" aria-hidden="true">
        {POWER.map((p, i) => (
          <i key={p} className={i < level ? 'on' : ''} />
        ))}
      </span>
      {value}
    </span>
  );
}

function FileCard({ entity, onOpen }: { entity: Entity; onOpen: () => void }) {
  const e = entity.data;
  const side = entity.kind === 'character' ? entity.data.side : '';
  return (
    <li>
      <button type="button" className="file glow" onClick={onOpen} data-side={side || undefined}>
        <span className="code">
          {entity.kind === 'character' ? entity.data.earth : entity.data.category}
          {side && <i>{side}</i>}
        </span>
        <b>{e.name}</b>
        {entity.kind === 'character' && <em>{subtitleOf(entity)}</em>}
        <span className="file-text">{e.summary}</span>
        <span className="file-foot">
          {entity.kind === 'character' ? <PowerMeter value={entity.data.power} /> : <span>{entity.kind === 'faction' ? entity.data.base : entity.data.origin}</span>}
        </span>
      </button>
    </li>
  );
}

export function Archive() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('tab');
  const tab: Tab = raw === 'artifact' || raw === 'faction' ? raw : 'character';
  const [query, setQuery] = useState('');
  const [facet, setFacet] = useState('');
  const [earth, setEarth] = useState('');
  const { open } = useDossier();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => setTone('archive'), []);

  const pool = useMemo(() => ENTITIES.filter((e) => e.kind === tab), [tab]);
  const facets = useMemo(() => [...new Set(pool.map(facetOf))], [pool]);
  const shown = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return pool.filter((e) => {
      if (facet && facetOf(e) !== facet) return false;
      if (earth && e.kind === 'character' && e.data.earth !== earth) return false;
      // Arcs are left out on purpose: a match there would give a spoiler away.
      const hay = `${e.data.name} ${subtitleOf(e)} ${e.data.summary} ${e.kind === 'character' ? `${e.data.earth} ${e.data.abilities.join(' ')}` : ''}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [pool, query, facet, earth]);

  const pickTab = (id: Tab) => {
    setFacet('');
    setEarth('');
    setParams(id === 'character' ? {} : { tab: id }, { replace: true });
  };
  const clear = () => {
    setQuery('');
    setFacet('');
    setEarth('');
    input.current?.focus();
  };

  return (
    <div className="page archive">
      <PageHead title="The Archive">
        <p>Who they are, what they carry and who they answer to. Introductions are safe to read; full histories stay sealed behind the shield.</p>
      </PageHead>

      <div className="deck">
        <Segmented label="File type" value={tab} options={TABS} onChange={pickTab} />
        <label className="deck-search">
          <Search {...ICON} />
          <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter files" aria-label="Filter files" />
        </label>
      </div>

      <div className="scope">
        {facets.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={facet === f} onClick={() => setFacet(facet === f ? '' : f)}>
            {f}
          </button>
        ))}
        {tab === 'character' && (
          <label className="chip chip-select">
            <span>Universe</span>
            <select value={earth} onChange={(e) => setEarth(e.target.value)}>
              <option value="">Any</option>
              {earths.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {shown.length > 0 ? (
        <ul className="files">
          {shown.map((e) => (
            <FileCard key={`${e.kind}.${e.data.id}`} entity={e} onOpen={() => open(e.kind, e.data.id)} />
          ))}
        </ul>
      ) : (
        <div className="empty">
          <h2>No matching files</h2>
          <p>Nothing fits that combination of filters.</p>
          <button type="button" className="btn" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
