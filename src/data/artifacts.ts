import type { Artifact } from './types.ts';

/** `holders` are character ids. */
export const ARTIFACTS: Artifact[] = [
  {
    id: 'space-stone', name: 'Space Stone', category: 'Infinity Stone', origin: 'The Big Bang; housed in the Tesseract',
    summary: 'Opens doorways to anywhere in the universe. Kept inside a glowing blue cube.',
    arc: 'Powers Hydra\'s weapons, opens the sky over New York, and is handed to Thanos by Loki. A 2012 Loki steals another copy during the time heist and starts everything that follows.',
    appearsIn: ['first-avenger', 'captain-marvel', 'thor', 'avengers', 'infinity-war', 'endgame', 'loki-s1'], holders: ['loki', 'thanos', 'fury'],
  },
  {
    id: 'mind-stone', name: 'Mind Stone', category: 'Infinity Stone', origin: 'The Big Bang; housed in Loki\'s scepter',
    summary: 'Controls minds and can create new ones.',
    arc: 'Gives Wanda and Pietro their powers, sparks Ultron, and becomes the centre of Vision\'s forehead. Wanda destroys it to stop Thanos, who rewinds time and takes it anyway.',
    appearsIn: ['avengers', 'winter-soldier', 'age-of-ultron', 'infinity-war', 'endgame', 'wandavision'], holders: ['loki', 'vision', 'thanos'],
  },
  {
    id: 'reality-stone', name: 'Reality Stone', category: 'Infinity Stone', origin: 'The Big Bang; in liquid form, the Aether',
    summary: 'Rewrites what is real around whoever holds it.',
    arc: 'Finds its way into Jane Foster, is fought over by Malekith, and is left with the Collector. Thanos takes it on Knowhere.',
    appearsIn: ['dark-world', 'gotg', 'infinity-war', 'endgame'], holders: ['jane-foster', 'thanos'],
  },
  {
    id: 'power-stone', name: 'Power Stone', category: 'Infinity Stone', origin: 'The Big Bang; hidden in an orb on Morag',
    summary: 'Raw destructive force. Most beings cannot touch it and live.',
    arc: 'The Guardians survive it by holding it together. Thanos takes it from Xandar before Infinity War begins.',
    appearsIn: ['gotg', 'infinity-war', 'endgame'], holders: ['star-lord', 'thanos'],
  },
  {
    id: 'time-stone', name: 'Time Stone', category: 'Infinity Stone', origin: 'The Big Bang; housed in the Eye of Agamotto',
    summary: 'Turns time forward, backward or into a loop.',
    arc: 'Strange traps Dormammu with it, then uses it to view 14,000,605 futures. He gives it to Thanos because the one winning future requires it.',
    appearsIn: ['doctor-strange', 'infinity-war', 'endgame'], holders: ['doctor-strange', 'thanos'],
  },
  {
    id: 'soul-stone', name: 'Soul Stone', category: 'Infinity Stone', origin: 'The Big Bang; kept on Vormir',
    summary: 'The least understood stone, and the only one with a price.',
    arc: 'It asks for the life of someone you love. Thanos gives Gamora. Natasha gives herself.',
    appearsIn: ['infinity-war', 'endgame'], holders: ['thanos', 'black-widow'],
  },
  {
    id: 'infinity-gauntlet', name: 'Infinity Gauntlet', category: 'Weapon', origin: 'Forged on Nidavellir by Eitri',
    summary: 'A glove built to hold all six stones at once.',
    arc: 'Thanos snaps with it and later destroys the stones. Tony builds a second one, which Bruce uses to bring everyone back and Tony uses to end the war.',
    appearsIn: ['age-of-ultron', 'infinity-war', 'endgame'], holders: ['thanos', 'hulk', 'iron-man'],
  },
  {
    id: 'mjolnir', name: 'Mjolnir', category: 'Weapon', origin: 'Forged on Nidavellir; enchanted by Odin',
    summary: 'Thor\'s hammer. Only someone worthy can lift it.',
    arc: 'Hela shatters it. Steve Rogers wields a copy from 2013 against Thanos, and the broken original re-forms for Jane Foster. When Steve reaches for it against Doom, it no longer answers.',
    appearsIn: ['thor', 'avengers', 'age-of-ultron', 'ragnarok', 'endgame', 'love-and-thunder', 'doomsday'], holders: ['thor', 'steve-rogers', 'jane-foster'],
  },
  {
    id: 'stormbreaker', name: 'Stormbreaker', category: 'Weapon', origin: 'Forged on Nidavellir; handle by Groot',
    summary: 'An axe made to kill Thanos, able to summon the Bifrost.',
    arc: 'It wounds Thanos but does not stop the Snap. Later it opens the way to Eternity, and Love ends up carrying it.',
    appearsIn: ['infinity-war', 'endgame', 'love-and-thunder'], holders: ['thor'],
  },
  {
    id: 'cap-shield', name: 'Captain America\'s Shield', category: 'Weapon', origin: 'Made by Howard Stark from vibranium',
    summary: 'A perfect disc that absorbs impact and always seems to come back.',
    arc: 'Dropped in Siberia, broken by Thanos and handed to Sam Wilson, who gives it up, sees John Walker disgrace it, and takes it back.',
    appearsIn: ['first-avenger', 'avengers', 'civil-war', 'endgame', 'falcon-winter-soldier', 'brave-new-world'], holders: ['steve-rogers', 'sam-wilson', 'us-agent'],
  },
  {
    id: 'ten-rings-weapon', name: 'The Ten Rings', category: 'Weapon', origin: 'Unknown',
    summary: 'Ten metal bands that grant long life and move at their wearer\'s will.',
    arc: 'They keep Xu Wenwu alive for a thousand years before passing to his son. They are sending a signal, and nobody knows to whom.',
    appearsIn: ['shang-chi', 'doomsday'], holders: ['shang-chi', 'wenwu'],
  },
  {
    id: 'darkhold', name: 'The Darkhold', category: 'Relic', origin: 'Written by the first demon, Chthon',
    summary: 'A book of dark magic that corrupts everyone who reads it.',
    arc: 'Agatha loses it to Wanda, who uses it to hunt for her sons across universes. She destroys every copy in the multiverse.',
    appearsIn: ['wandavision', 'multiverse-of-madness', 'agatha'], holders: ['wanda', 'agatha', 'doctor-strange'],
  },
  {
    id: 'world-heart', name: 'The World Heart', category: 'Cosmic', origin: 'The living tree Loki became at the End of Time',
    summary: 'What keeps the branches of the multiverse alive.',
    arc: 'Doom kills Loki and tears it out, which starts the incursions. He uses it to complete the ritual that creates his own world.',
    appearsIn: ['loki-s2', 'doomsday'], holders: ['loki', 'doctor-doom'],
  },
  {
    id: 'vibranium', name: 'Vibranium', category: 'Material', origin: 'A meteorite that struck Africa',
    summary: 'The strongest metal on Earth. It absorbs and stores kinetic energy.',
    arc: 'It makes Wakanda, Cap\'s shield, Ultron\'s body and Vision. A second deposit under the Atlantic made Talokan.',
    appearsIn: ['first-avenger', 'age-of-ultron', 'black-panther', 'wakanda-forever', 'eyes-of-wakanda'], holders: ['tchalla', 'shuri', 'namor'],
  },
  {
    id: 'adamantium', name: 'Adamantium', category: 'Material', origin: 'Earth-10005; on Earth-616, the body of Tiamut',
    summary: 'A nearly indestructible metal, and the reason Wolverine\'s claws shine.',
    arc: 'Bonded to Logan\'s skeleton in one universe. In another it is discovered in the frozen Celestial in the Indian Ocean, and nations nearly go to war over it.',
    appearsIn: ['x2', 'xmen-origins-wolverine', 'logan', 'brave-new-world', 'visionquest'], holders: ['wolverine'],
  },
  {
    id: 'pym-particles', name: 'Pym Particles', category: 'Technology', origin: 'Invented by Hank Pym',
    summary: 'Change the distance between atoms, making things tiny or enormous.',
    arc: 'Hank hides them for decades. They make the time heist possible, and the supply is the limit on how many trips the Avengers get.',
    appearsIn: ['ant-man', 'ant-man-wasp', 'endgame', 'quantumania'], holders: ['ant-man'],
  },
  {
    id: 'arc-reactor', name: 'Arc Reactor', category: 'Technology', origin: 'Howard Stark and Anton Vanko; miniaturised by Tony Stark',
    summary: 'Clean energy small enough to wear in your chest.',
    arc: 'It keeps Tony alive while its palladium core slowly poisons him, until he rediscovers an element his father left for him. The first one floats out on the lake at his funeral.',
    appearsIn: ['iron-man', 'iron-man-2', 'avengers', 'endgame'], holders: ['iron-man'],
  },
  {
    id: 'super-soldier-serum', name: 'Super Soldier Serum', category: 'Technology', origin: 'Dr. Abraham Erskine',
    summary: 'Brings the body to its peak and amplifies what is already inside.',
    arc: 'Everyone wants to recreate it. The attempts give the world the Hulk, the Abomination, the Winter Soldiers, Isaiah Bradley, the Flag Smashers and John Walker.',
    appearsIn: ['first-avenger', 'incredible-hulk', 'winter-soldier', 'civil-war', 'falcon-winter-soldier', 'thunderbolts'], holders: ['steve-rogers', 'bucky', 'us-agent'],
  },
  {
    id: 'quantum-bands', name: 'Quantum Bands', category: 'Relic', origin: 'Ancient; tied to the Kree and the Clandestines',
    summary: 'A pair of bangles that unlock or amplify power in the wearer.',
    arc: 'One comes to Kamala Khan through her great-grandmother. Dar-Benn uses the other to open jump points and is destroyed by wearing both.',
    appearsIn: ['ms-marvel', 'the-marvels'], holders: ['kamala'],
  },
];
