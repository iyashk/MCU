import type { NexusThread } from './types.ts';

/** The next saga-level release. Catch-Up Mode counts down to it. */
export const NEXT_EVENT = { id: 'secret-wars', name: 'Avengers: Secret Wars', date: '2027-12-17' };

/**
 * Plot threads that run through several titles and meet in Avengers: Doomsday.
 * Steps are in release order. Every thread ends at `doomsday`.
 */
export const THREADS: NexusThread[] = [
  {
    id: 'incursions',
    name: 'Incursions',
    brief: 'How the multiverse opened, and why worlds started to collide.',
    steps: [
      { title: 'endgame', note: 'The time heist creates branches. A 2012 Loki escapes with the Tesseract.' },
      { title: 'loki-s1', note: 'Sylvie kills He Who Remains, and the single Sacred Timeline splinters.' },
      { title: 'no-way-home', note: 'A broken spell pulls people from other universes into this one.' },
      { title: 'multiverse-of-madness', note: 'The word "incursion" is explained: two universes meet, and at least one dies. Clea says Strange has caused one.' },
      { title: 'loki-s2', note: 'Loki replaces the Loom and holds every branch together himself.' },
      { title: 'brave-new-world', note: 'Sterns tells Sam that other worlds are coming.' },
      { title: 'doomsday', note: 'Doom tears out the World Heart that Loki was guarding. Only three universes are left.' },
    ],
  },
  {
    id: 'doom',
    name: 'Doom',
    brief: 'Every place Victor von Doom appears before the event that carries his name.',
    steps: [
      { title: 'f4-first-steps', note: 'He is found with Franklin Richards, his mask in his hand.' },
      { title: 'brand-new-day', note: 'In the extended cut, Strange says Doom is collecting everyone who could stop him.' },
      { title: 'scene-endgame-encore', note: 'In the Encore cut he forges the mask and takes Bruce Banner.' },
      { title: 'visionquest', note: 'He wakes Wanda at Mount Wundagore and says her power will be his.' },
      { title: 'doomsday', note: 'He betrays the alliance, claims the World Heart and remakes reality.' },
    ],
  },
  {
    id: 'mutants',
    name: 'Mutants',
    brief: 'From one line in a finale to the X-Men standing beside the Avengers.',
    steps: [
      { title: 'x2', note: 'The cast that returns two decades later, at full strength.' },
      { title: 'dofp', note: 'Time is rewritten and the original X-Men get their future back. Sentinels are the threat.' },
      { title: 'ms-marvel', note: 'Kamala Khan is told her genes carry a mutation.' },
      { title: 'wakanda-forever', note: 'Namor calls himself a mutant.' },
      { title: 'the-marvels', note: 'Monica wakes up in a universe where Beast is on staff.' },
      { title: 'deadpool-wolverine', note: 'The TVA is introduced to Earth-10005, and Gambit gets his moment.' },
      { title: 'brand-new-day', note: 'Jean Grey arrives in the main universe, unnamed until Peter works it out.' },
      { title: 'doomsday', note: 'Earth-10005 is one of the last three worlds. Doom turns Sentinels on the X-Men.' },
    ],
  },
  {
    id: 'first-family',
    name: 'First Family',
    brief: 'How the Fantastic Four cross over from their own Earth.',
    steps: [
      { title: 'thunderbolts', note: 'A ship with a 4 on its side enters Earth-616\'s atmosphere.' },
      { title: 'f4-first-steps', note: 'Earth-828 survives Galactus. Franklin Richards is born with power he cannot control.' },
      { title: 'doomsday', note: 'Reed\'s cannons are the plan to hold three universes apart. Doom helped build them.' },
    ],
  },
  {
    id: 'two-teams',
    name: 'Two Avengers',
    brief: 'Why there are two teams using the same name.',
    steps: [
      { title: 'falcon-winter-soldier', note: 'Sam takes the shield. Valentina recruits John Walker.' },
      { title: 'black-widow', note: 'Valentina is already running Yelena Belova.' },
      { title: 'brave-new-world', note: 'President Ross asks Sam to rebuild the Avengers. After Red Hulk, Sam decides to do it his way.' },
      { title: 'thunderbolts', note: 'Valentina presents her misfits as the New Avengers. Sam objects.' },
      { title: 'doomsday', note: 'Steve Rogers and the Fantastic Four bring both teams to the same table.' },
    ],
  },
  {
    id: 'scarlet-witch',
    name: 'Scarlet Witch',
    brief: 'Wanda, Vision, their sons, and the book that ruined everything.',
    steps: [
      { title: 'age-of-ultron', note: 'Wanda changes sides, and Vision is born from the Mind Stone.' },
      { title: 'infinity-war', note: 'Wanda destroys the stone and Vision with it. Thanos undoes it and kills him again.' },
      { title: 'wandavision', note: 'Grief makes Westview. She leaves with the Darkhold; a white Vision leaves with his memories.' },
      { title: 'multiverse-of-madness', note: 'Corrupted, she hunts America Chavez, then brings the mountain down on herself.' },
      { title: 'agatha', note: 'Billy Maximoff is alive in another boy\'s body and helps place his brother\'s soul.' },
      { title: 'visionquest', note: 'Vision accepts Tommy as his son. Doom digs Wanda out of the rubble.' },
      { title: 'doomsday', note: 'Doom holds her captive and has taken her magic.' },
    ],
  },
  {
    id: 'asgard',
    name: 'Asgard\'s Sons',
    brief: 'Thor and Loki, from the first fall to the end of time.',
    steps: [
      { title: 'thor', note: 'Loki learns what he is and lets go of the bridge.' },
      { title: 'ragnarok', note: 'The brothers reconcile as Asgard burns.' },
      { title: 'infinity-war', note: 'Thanos kills Loki in front of Thor.' },
      { title: 'love-and-thunder', note: 'Thor loses Jane and raises Love.' },
      { title: 'loki-s2', note: 'Another Loki becomes the tree that holds every timeline.' },
      { title: 'doomsday', note: 'Thor finds his brother dead, takes up the Odinforce and falls to Doom.' },
    ],
  },
];
