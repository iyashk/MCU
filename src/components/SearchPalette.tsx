import { useEffect, useMemo, useRef, useState } from 'react';
import { Film, Gem, Landmark, Search, UserRound } from 'lucide-react';
import { useDossier } from '../lib/dossier.ts';
import { search, type DossierKind } from '../lib/entities.ts';
import { Dialog, ICON } from './ui.tsx';

const KIND_ICON = { title: Film, character: UserRound, artifact: Gem, faction: Landmark } satisfies Record<DossierKind, unknown>;

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const dossier = useDossier();
  const hits = useMemo(() => search(query, 14), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    input.current?.focus();
  }, [open]);

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const choose = (i: number) => {
    const hit = hits[i];
    if (!hit) return;
    onClose();
    dossier.open(hit.kind, hit.id);
  };

  return (
    <Dialog open={open} onClose={onClose} className="palette" label="Search">
      <div className="palette-box">
        <label className="palette-input">
          <Search {...ICON} />
          <input
            ref={input}
            value={query}
            placeholder="Titles, characters, artifacts, years"
            aria-label="Search"
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-controls="palette-hits"
            aria-activedescendant={hits.length ? `hit-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (hits.length) setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                choose(active);
              }
            }}
          />
          <kbd>esc</kbd>
        </label>
        <ul id="palette-hits" ref={list} role="listbox" aria-label="Results" data-lenis-prevent>
          {hits.map((h, i) => {
            const Icon = KIND_ICON[h.kind];
            return (
              <li
                key={`${h.kind}.${h.id}`}
                id={`hit-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(i)}
              >
                <Icon {...ICON} />
                <span>{h.name}</span>
                <small>{h.sub}</small>
              </li>
            );
          })}
        </ul>
        {query.trim() !== '' && hits.length === 0 && <p className="palette-empty">Nothing in the archive matches that.</p>}
        {query.trim() === '' && <p className="palette-empty">Try "Loki", "2014" or "Vibranium".</p>}
      </div>
    </Dialog>
  );
}
