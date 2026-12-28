/**
 * film/season/one-shot/special/short/doc/viral are real releases.
 * block = part of a season, only used in story order (e.g. Agents of S.H.I.E.L.D. S1 E1-7)
 * scene = a post-credits scene relocated to its in-universe position, only used in story order
 */
export type Kind = 'film' | 'season' | 'block' | 'one-shot' | 'special' | 'short' | 'scene' | 'doc' | 'viral';

/**
 * official = placed by Disney+'s official MCU timeline
 * derived  = placed using Chronologeek / Marvel's Official Timeline book / episode tie-ins
 * disputed = sources disagree on position or date
 * unplaced = no canonical position (parallel universe or non-narrative)
 */
export type Conf = 'official' | 'derived' | 'disputed' | 'unplaced';

/** 1 core canon, 2 canon-adjacent, 3 other universes, 4 bonus material */
export type Tier = 1 | 2 | 3 | 4;

export type Saga = 'infinity' | 'multiverse' | 'other';

export interface Title {
  id: string;
  title: string;
  kind: Kind;
  tier: Tier;
  universe: string;
  /** ISO date; see `dp` for how precise it really is */
  release: string;
  /** exact day / only month known / only year known */
  dp: 'd' | 'm' | 'y';
  /** minutes, 0 = unknown or part of another title */
  runtime: number;
  eps?: number;
  platform: string;
  saga: Saga;
  phase?: number;
  inRelease: boolean;
  inStory: boolean;
  /** in-universe time, free text */
  when: string;
  conf: Conf;
  note?: string;
  /** viewing tip shown in story order only */
  spoiler?: string;
  parent?: string;
}

export interface Entry {
  title: Title;
  section: string;
}

export type Order = 'release' | 'story';

export type CreditSlot = 'pre' | 'mid' | 'post' | 'extended';

export interface CreditScene {
  slot: CreditSlot;
  /** setup = leads somewhere, callback = pays something off, fun = a joke */
  role: 'setup' | 'callback' | 'fun';
  /** Spoiler: what happens */
  text: string;
  /** Title ids this scene sets up */
  leadsTo?: string[];
  episode?: string;
  /** Set when the scene is only in a particular cut or screening format */
  only?: string;
}

export type PowerClass = 'Human' | 'Enhanced' | 'Superhuman' | 'Cosmic' | 'Reality-level';
export type Allegiance = 'Hero' | 'Villain' | 'Wildcard' | 'Variant';

export interface Character {
  id: string;
  name: string;
  alias: string;
  earth: string;
  side: Allegiance;
  power: PowerClass;
  abilities: string[];
  /** Spoiler-free introduction */
  summary: string;
  /** Full arc, hidden behind the Spoiler Shield */
  arc: string;
  appearsIn: string[];
  factions?: string[];
  artifacts?: string[];
}

export interface Artifact {
  id: string;
  name: string;
  category: 'Infinity Stone' | 'Weapon' | 'Relic' | 'Technology' | 'Material' | 'Cosmic';
  origin: string;
  summary: string;
  arc: string;
  appearsIn: string[];
  holders?: string[];
}

export interface Faction {
  id: string;
  name: string;
  category: 'Team' | 'Organization' | 'Nation' | 'Realm' | 'Species';
  base: string;
  summary: string;
  arc: string;
  appearsIn: string[];
}

export interface Chapter {
  id: string;
  title: string;
  when: string;
  cover: string;
  watch: string[];
  quote?: [line: string, speaker: string];
  body: (string | { img: string; text: string })[];
}

export interface NexusStep {
  title: string;
  /** Spoiler: how this title advances the thread */
  note: string;
}

export interface NexusThread {
  id: string;
  name: string;
  /** Spoiler-free description */
  brief: string;
  steps: NexusStep[];
}
