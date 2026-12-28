import { ARTIFACTS } from '../data/artifacts.ts';
import { CHARACTERS } from '../data/characters.ts';
import { FACTIONS } from '../data/factions.ts';
import { TITLES } from '../data/titles.ts';
import type { Artifact, Character, Faction } from '../data/types.ts';

export type Entity =
  | { kind: 'character'; data: Character }
  | { kind: 'artifact'; data: Artifact }
  | { kind: 'faction'; data: Faction };

export type DossierKind = 'title' | Entity['kind'];

export const ENTITIES: Entity[] = [
  ...CHARACTERS.map((data): Entity => ({ kind: 'character', data })),
  ...ARTIFACTS.map((data): Entity => ({ kind: 'artifact', data })),
  ...FACTIONS.map((data): Entity => ({ kind: 'faction', data })),
];

const byKey = new Map(ENTITIES.map((e) => [`${e.kind}.${e.data.id}`, e]));
export const findEntity = (kind: Entity['kind'], id: string) => byKey.get(`${kind}.${id}`);

/** Archive entries that list a title among their appearances. */
export const entitiesIn = (titleId: string) => ENTITIES.filter((e) => e.data.appearsIn.includes(titleId));

/** One line of context shown under a name. */
export function subtitleOf(e: Entity): string {
  if (e.kind === 'character') return e.data.alias === e.data.name ? e.data.side : e.data.alias;
  return e.data.category;
}

export interface Hit {
  kind: DossierKind;
  id: string;
  name: string;
  sub: string;
}

interface Indexed extends Hit {
  hay: string;
}

const INDEX: Indexed[] = [
  ...TITLES.filter((t) => t.inRelease).map((t) => ({
    kind: 'title' as const,
    id: t.id,
    name: t.title,
    sub: `${t.release.slice(0, 4)} / ${t.when}`,
    hay: `${t.title} ${t.universe} ${t.when} ${t.platform} ${t.release.slice(0, 4)}`.toLowerCase(),
  })),
  ...ENTITIES.map((e) => ({
    kind: e.kind,
    id: e.data.id,
    name: e.data.name,
    sub: subtitleOf(e),
    hay: `${e.data.name} ${subtitleOf(e)} ${e.kind === 'character' ? e.data.earth : ''}`.toLowerCase(),
  })),
];

/** Every word has to match. Names that start with the query come first. */
export function search(query: string, limit = 12): Hit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/);
  const rank = (name: string) => (name.startsWith(q) ? 0 : ` ${name}`.includes(` ${q}`) ? 1 : 2);
  return INDEX.filter((i) => words.every((w) => i.hay.includes(w)))
    .sort((a, b) => rank(a.name.toLowerCase()) - rank(b.name.toLowerCase()))
    .slice(0, limit);
}
