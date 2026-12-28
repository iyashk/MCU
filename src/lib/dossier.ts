import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { TITLE_BY_ID } from '../data/titles.ts';
import { findEntity, type DossierKind } from './entities.ts';

export interface DossierRef {
  kind: DossierKind;
  id: string;
}

const KINDS: DossierKind[] = ['title', 'character', 'artifact', 'faction'];

function read(raw: string | null): DossierRef | null {
  if (!raw) return null;
  const dot = raw.indexOf('.');
  const kind = raw.slice(0, dot) as DossierKind;
  const id = raw.slice(dot + 1);
  if (!KINDS.includes(kind)) return null;
  const exists = kind === 'title' ? TITLE_BY_ID.has(id) : findEntity(kind, id);
  return exists ? { kind, id } : null;
}

/** The open dossier lives in the URL (`?d=character.loki`), so it can be linked to and closed with the back button. */
export function useDossier() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('d');
  const current = useMemo(() => read(raw), [raw]);

  const open = useCallback(
    (kind: DossierKind, id: string) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('d', `${kind}.${id}`);
        return next;
      }),
    [setParams],
  );

  const close = useCallback(
    () =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete('d');
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  return { current, open, close };
}
