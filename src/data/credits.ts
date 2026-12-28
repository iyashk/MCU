import type { CreditScene } from './types.ts';

/**
 * Mid-credits and post-credits scenes, keyed by title id.
 *
 * Sources: Wikipedia, "Mid-credits and post-credits scenes in the Marvel Cinematic Universe"
 *          thesacredtimeline.com, "Every Marvel Post-Credit Scene in Order"
 *          (both checked December 2026)
 *
 * An empty array means both sources confirm there is nothing to wait for.
 * A title that is missing here has not been checked, and the UI shows no badge for it.
 */
export const CREDITS_CHECKED = '2026-12-29';

export const CREDITS: Record<string, CreditScene[]> = {
  /* Phase One */
  'iron-man': [
    { slot: 'post', role: 'setup', text: 'Nick Fury is waiting in Tony Stark\'s house to talk about the Avengers Initiative.', leadsTo: ['avengers'] },
  ],
  'incredible-hulk': [
    { slot: 'pre', role: 'setup', text: 'Not a true credits scene: just before the credits, Tony Stark finds General Ross in a bar and says a team is being put together.', leadsTo: ['avengers'] },
  ],
  'iron-man-2': [
    { slot: 'post', role: 'setup', text: 'Agent Coulson reports a find in the New Mexico desert: Thor\'s hammer, sitting in a crater.', leadsTo: ['thor'] },
  ],
  thor: [
    { slot: 'post', role: 'setup', text: 'Fury asks Erik Selvig to study the Tesseract. Selvig agrees, not knowing that an unseen Loki is steering him.', leadsTo: ['avengers'] },
  ],
  'first-avenger': [
    { slot: 'post', role: 'setup', text: 'Fury finds Steve Rogers at a punching bag and brings him a mission. The scene is cut from The Avengers.', leadsTo: ['avengers'] },
  ],
  avengers: [
    { slot: 'mid', role: 'setup', text: 'The Other reports the failed invasion to his master, who turns and smiles. It is Thanos.', leadsTo: ['gotg', 'infinity-war'] },
    { slot: 'post', role: 'fun', text: 'The exhausted team eats shawarma in complete silence.' },
  ],
  'os-item-47': [{ slot: 'mid', role: 'fun', text: 'Claire spins in an office chair at S.H.I.E.L.D. headquarters.' }],

  /* Phase Two */
  'iron-man-3': [
    { slot: 'post', role: 'fun', text: 'Tony has been telling the whole story to Bruce Banner, who fell asleep near the start.' },
  ],
  'os-agent-carter': [{ slot: 'mid', role: 'fun', text: 'Dum Dum Dugan and Howard Stark admire the newly invented bikini by a pool.' }],
  'dark-world': [
    { slot: 'mid', role: 'setup', text: 'Sif and Volstagg leave the Aether with the Collector. One down, he says, five to go.', leadsTo: ['gotg'] },
    { slot: 'post', role: 'fun', text: 'Thor returns to Jane in London, where a frost beast is still running loose.' },
  ],
  'os-all-hail-the-king': [{ slot: 'mid', role: 'fun', text: 'Justin Hammer grumbles about Trevor Slattery\'s fame from inside the same prison.' }],
  'winter-soldier': [
    { slot: 'mid', role: 'setup', text: 'Baron Strucker has Loki\'s scepter and two survivors of his experiments: Wanda and Pietro Maximoff.', leadsTo: ['age-of-ultron'] },
    { slot: 'post', role: 'setup', text: 'Bucky stands in front of his own memorial at the Smithsonian.', leadsTo: ['civil-war'] },
  ],
  gotg: [
    { slot: 'pre', role: 'fun', text: 'Baby Groot dances in his pot, but only while Drax is not looking.' },
    { slot: 'post', role: 'fun', text: 'The Collector sits in his ruined museum with Cosmo the space dog and Howard the Duck.' },
  ],
  'age-of-ultron': [
    { slot: 'mid', role: 'setup', text: 'Thanos puts on an empty gauntlet and decides to collect the Infinity Stones himself.', leadsTo: ['infinity-war'] },
  ],
  'ant-man': [
    { slot: 'mid', role: 'setup', text: 'Hank Pym shows Hope a prototype Wasp suit meant for her.', leadsTo: ['ant-man-wasp'] },
    { slot: 'post', role: 'setup', text: 'Steve and Sam have Bucky pinned and cannot call Tony. Sam says he knows a guy.', leadsTo: ['civil-war'] },
  ],

  /* Phase Three */
  'civil-war': [
    { slot: 'mid', role: 'setup', text: 'Bucky chooses to go back on ice in Wakanda until his programming can be undone.', leadsTo: ['black-panther'] },
    { slot: 'post', role: 'setup', text: 'Peter Parker tests his new web-shooter and it projects a Spider-Signal on the ceiling.', leadsTo: ['homecoming'] },
  ],
  'doctor-strange': [
    { slot: 'mid', role: 'setup', text: 'Strange offers to help Thor find Odin, on the condition that Loki leaves Earth.', leadsTo: ['ragnarok'] },
    { slot: 'post', role: 'setup', text: 'Mordo strips Jonathan Pangborn of his magic and declares there are too many sorcerers.' },
  ],
  'gotg-2': [
    { slot: 'mid', role: 'fun', text: 'Kraglin practises with Yondu\'s arrow and hits Drax.' },
    { slot: 'mid', role: 'setup', text: 'Stakar Ogord reunites his old Ravager team in Yondu\'s memory.' },
    { slot: 'mid', role: 'setup', text: 'Ayesha unveils the being she has made to destroy the Guardians. She names him Adam.', leadsTo: ['gotg-3'] },
    { slot: 'mid', role: 'fun', text: 'A teenage Groot refuses to clean his room.' },
    { slot: 'post', role: 'fun', text: 'The Watchers walk away while Stan Lee\'s astronaut is mid-story.' },
  ],
  homecoming: [
    { slot: 'mid', role: 'setup', text: 'In prison, Mac Gargan asks Toomes who Spider-Man is. Toomes says he does not know.', leadsTo: ['brand-new-day'] },
    { slot: 'post', role: 'fun', text: 'Captain America gives a talk about patience to anyone who waited this long.' },
  ],
  ragnarok: [
    { slot: 'mid', role: 'setup', text: 'The Asgardian refugee ship is dwarfed by another vessel: Thanos has found them.', leadsTo: ['infinity-war'] },
    { slot: 'post', role: 'fun', text: 'The Grandmaster tries to call the Sakaar uprising a tie.' },
  ],
  'black-panther': [
    { slot: 'mid', role: 'callback', text: 'T\'Challa tells the United Nations that Wakanda will share what it knows.' },
    { slot: 'post', role: 'setup', text: 'Bucky wakes up healed in a Wakandan village, and Shuri is waiting for him.', leadsTo: ['infinity-war'] },
  ],
  'infinity-war': [
    { slot: 'post', role: 'setup', text: 'Fury sends one last page as he turns to dust. The screen shows Captain Marvel\'s star.', leadsTo: ['captain-marvel'] },
  ],
  'ant-man-wasp': [
    { slot: 'mid', role: 'setup', text: 'Hank, Hope and Janet turn to dust while Scott is in the Quantum Realm, leaving him stranded.', leadsTo: ['endgame'] },
    { slot: 'post', role: 'fun', text: 'A giant ant plays the drums in Scott\'s empty house as an emergency broadcast runs.' },
  ],
  'captain-marvel': [
    { slot: 'mid', role: 'setup', text: 'The surviving Avengers are studying Fury\'s pager when Carol appears and asks where he is.', leadsTo: ['endgame'] },
    { slot: 'post', role: 'fun', text: 'Goose climbs on Fury\'s desk and coughs up the Tesseract.' },
  ],
  endgame: [
    { slot: 'extended', role: 'setup', only: 'Encore cut, 2026', text: 'A knock interrupts Steve and Peggy\'s dance. It is Loki, offering to help them both.', leadsTo: ['doomsday'] },
    { slot: 'mid', role: 'setup', only: 'Encore cut, 2026', text: 'Bruce Banner has locked himself away in a bunker. Doctor Doom arrives and takes him.', leadsTo: ['doomsday'] },
    { slot: 'post', role: 'setup', only: 'Encore cut, Infinity Vision screenings', text: 'The TVA watches two Earths collide, then sees alerts for thousands more.', leadsTo: ['doomsday'] },
    { slot: 'post', role: 'setup', only: 'Encore cut, 2026', text: 'Doom forges his mask.', leadsTo: ['doomsday'] },
  ],
  'far-from-home': [
    { slot: 'mid', role: 'setup', text: 'Mysterio\'s doctored video frames Spider-Man for murder and tells the world he is Peter Parker.', leadsTo: ['no-way-home'] },
    { slot: 'post', role: 'setup', text: 'Fury and Hill were the Skrulls Talos and Soren all along. The real Fury is in space.', leadsTo: ['secret-invasion'] },
  ],

  /* Phase Four */
  wandavision: [
    { slot: 'mid', role: 'setup', episode: 'Episode 7', text: 'Monica finds Agatha\'s basement and is caught by the false Pietro.' },
    { slot: 'mid', role: 'setup', episode: 'Episode 8', text: 'S.W.O.R.D. switches on Vision\'s rebuilt body. It wakes up entirely white.', leadsTo: ['visionquest'] },
    { slot: 'mid', role: 'setup', episode: 'Episode 9', text: 'A Skrull posing as an FBI agent tells Monica that a friend of her mother needs her in space.', leadsTo: ['secret-invasion', 'the-marvels'] },
    { slot: 'post', role: 'setup', episode: 'Episode 9', text: 'Alone in a cabin, Wanda studies the Darkhold and hears her sons calling for help.', leadsTo: ['multiverse-of-madness'] },
  ],
  'falcon-winter-soldier': [
    { slot: 'mid', role: 'setup', episode: 'Episode 5', text: 'John Walker builds a Captain America shield of his own out of scrap and his medal.', leadsTo: ['thunderbolts'] },
    { slot: 'mid', role: 'setup', episode: 'Episode 6', text: 'A pardoned Sharon Carter offers a contact access to government secrets.' },
  ],
  'loki-s1': [
    { slot: 'mid', role: 'setup', episode: 'Episode 4', text: 'Pruned by the TVA, Loki wakes in the Void in front of four other Lokis.' },
    { slot: 'mid', role: 'setup', episode: 'Episode 6', text: 'A stamp on a TVA file promises that Loki will return.', leadsTo: ['loki-s2'] },
  ],
  'black-widow': [
    { slot: 'post', role: 'setup', text: 'At Natasha\'s grave, Valentina gives Yelena her next target: Clint Barton.', leadsTo: ['hawkeye', 'thunderbolts'] },
  ],
  'what-if-s1': [
    { slot: 'mid', role: 'setup', episode: 'Episode 9', text: 'Captain Carter and Natasha find the Hydra Stomper armour with someone still inside.', leadsTo: ['what-if-s2'] },
  ],
  'shang-chi': [
    { slot: 'mid', role: 'setup', text: 'Wong, Banner and Danvers find that the Ten Rings are sending a signal nobody can trace.' },
    { slot: 'post', role: 'setup', text: 'Xialing takes over her father\'s organisation instead of shutting it down.' },
  ],
  eternals: [
    { slot: 'mid', role: 'setup', text: 'Eros, brother of Thanos, arrives with Pip the Troll and offers to help find the missing Eternals.' },
    { slot: 'post', role: 'setup', text: 'Dane Whitman reaches for the Ebony Blade. An unseen voice, Blade\'s, asks if he is ready.' },
  ],
  hawkeye: [
    { slot: 'mid', role: 'fun', episode: 'Episode 6', text: 'The full "Save the City" number from Rogers: The Musical.' },
  ],
  'no-way-home': [
    { slot: 'mid', role: 'setup', text: 'Eddie Brock is pulled back to his own universe but leaves a piece of the symbiote behind.' },
    { slot: 'post', role: 'setup', text: 'A teaser trailer for Multiverse of Madness. The extended cut replaces it with Betty Brant\'s school report.', leadsTo: ['multiverse-of-madness'] },
  ],
  'multiverse-of-madness': [
    { slot: 'mid', role: 'setup', text: 'Clea tells Strange he has caused an incursion, and leads him into the Dark Dimension to fix it.' },
    { slot: 'post', role: 'fun', text: 'The pizza vendor\'s spell wears off and he finally stops punching himself.' },
  ],
  'moon-knight': [
    { slot: 'mid', role: 'setup', episode: 'Episode 6', text: 'Harrow is shot by Jake Lockley, a third identity still working for Khonshu.' },
  ],
  'ms-marvel': [
    { slot: 'mid', role: 'setup', episode: 'Episode 1', text: 'Damage Control finds footage of Kamala at AvengerCon and decides to bring her in.' },
    { slot: 'mid', role: 'setup', episode: 'Episode 6', text: 'Kamala\'s bangle glows and she swaps places with Carol Danvers.', leadsTo: ['the-marvels'] },
  ],
  'love-and-thunder': [
    { slot: 'mid', role: 'setup', text: 'Zeus survived. He sends his son Hercules after Thor.' },
    { slot: 'post', role: 'callback', text: 'Jane arrives in Valhalla and is welcomed by Heimdall.' },
  ],
  'i-am-groot-s1': [{ slot: 'post', role: 'fun', episode: 'Episode 5', text: 'Groot\'s drawing of the Guardians drifts off through space.' }],
  'she-hulk': [
    { slot: 'mid', role: 'fun', episode: 'Episode 1', text: 'Bruce finally answers Jen\'s question about Steve Rogers\' love life.' },
    { slot: 'mid', role: 'fun', episode: 'Episode 2', text: 'Jen\'s parents put She-Hulk to work around the house.' },
    { slot: 'mid', role: 'fun', episode: 'Episode 3', text: 'Jen dances in her office with Megan Thee Stallion.' },
    { slot: 'mid', role: 'fun', episode: 'Episode 4', text: 'Wong and Madisynn watch television together.' },
    { slot: 'mid', role: 'setup', episode: 'Episode 9', text: 'Wong breaks Emil Blonsky out of prison for a second time.' },
  ],
  'werewolf-by-night': [],
  'wakanda-forever': [
    { slot: 'mid', role: 'callback', text: 'In Haiti, Nakia introduces Shuri to the son she had with T\'Challa. He shares his father\'s name.' },
  ],
  'gotg-holiday': [
    { slot: 'post', role: 'fun', text: 'Groot, decorated as a Christmas tree, drops his arms and every ornament with them.' },
  ],

  /* Phase Five */
  quantumania: [
    { slot: 'mid', role: 'setup', text: 'A vast council of Kang variants gathers, alarmed that the Avengers are touching the multiverse.' },
    { slot: 'post', role: 'setup', text: 'Loki and Mobius watch Victor Timely, another Kang variant, give a stage show in 1893.', leadsTo: ['loki-s2'] },
  ],
  'gotg-3': [
    { slot: 'mid', role: 'callback', text: 'Rocket\'s new team of Guardians compare favourite songs before a fight.' },
    { slot: 'post', role: 'callback', text: 'Peter Quill has breakfast with his grandfather. The Legendary Star-Lord will return.' },
  ],
  'secret-invasion': [],
  'i-am-groot-s2': [{ slot: 'post', role: 'fun', episode: 'Episode 3', text: 'Groot swats a too-hot drink straight at Rocket.' }],
  'loki-s2': [
    { slot: 'mid', role: 'setup', episode: 'Episode 1', text: 'Sylvie walks into a McDonald\'s in 1982 and asks to try everything.' },
  ],
  'the-marvels': [
    { slot: 'mid', role: 'setup', text: 'Monica wakes in another universe beside a version of her mother. Hank McCoy, Beast of the X-Men, is her doctor.', leadsTo: ['doomsday'] },
  ],
  'what-if-s2': [
    { slot: 'mid', role: 'fun', episode: 'Episode 4', text: 'The Grandmaster, now a puddle, begs Topaz to collect him.' },
  ],
  echo: [
    { slot: 'mid', role: 'setup', episode: 'Episode 5', text: 'Wilson Fisk hears that New York wants a fighter for mayor, and starts thinking.', leadsTo: ['ddba-s1'] },
  ],
  'deadpool-wolverine': [
    { slot: 'post', role: 'fun', text: 'Deadpool plays TVA footage proving that Johnny Storm really did say all of it.' },
  ],
  agatha: [],
  'brave-new-world': [
    { slot: 'post', role: 'setup', text: 'In his cell, Samuel Sterns warns Sam that other worlds are coming.', leadsTo: ['doomsday'] },
  ],
  'ddba-s1': [
    { slot: 'post', role: 'setup', episode: 'Episode 9', text: 'Frank Castle breaks a guard\'s arm and starts his escape from Fisk\'s cages.', leadsTo: ['ddba-s2', 'punisher-olk'] },
  ],
  thunderbolts: [
    { slot: 'mid', role: 'fun', text: 'Alexei tries to sell a stranger on the New Avengers cereal box.' },
    { slot: 'post', role: 'setup', text: 'Fourteen months later, the New Avengers detect a ship from another dimension marked with a 4.', leadsTo: ['f4-first-steps', 'doomsday'] },
  ],
  ironheart: [
    { slot: 'post', role: 'setup', episode: 'Episode 6', text: 'Parker Robbins asks Zelma Stanton to help him with magic.' },
  ],

  /* Phase Six */
  'f4-first-steps': [
    { slot: 'mid', role: 'setup', text: 'Four years on, Sue steps away from Franklin and returns to find Victor von Doom kneeling beside him, mask in hand.', leadsTo: ['doomsday'] },
    { slot: 'post', role: 'fun', text: 'The opening titles of the in-universe Fantastic Four cartoon.' },
  ],
  'eyes-of-wakanda': [],
  'marvel-zombies': [],
  'wonder-man': [],
  'ddba-s2': [],
  'punisher-olk': [],
  'brand-new-day': [
    { slot: 'post', role: 'setup', text: 'Ned\'s Spider-Man tracker logs a new sighting, then zooms out until the pin is no longer on Earth.', leadsTo: ['doomsday'] },
    { slot: 'mid', role: 'setup', only: 'Extended cut, December 2026', text: 'Bill Metzger slips out of New York with the universal inhibitor Peter built.' },
    { slot: 'post', role: 'setup', only: 'Extended cut, December 2026', text: 'Strange warns Wong that Doom is collecting everyone who could stop him. A green portal opens.', leadsTo: ['doomsday'] },
  ],
  visionquest: [
    { slot: 'mid', role: 'setup', episode: 'Episode 8', text: 'Ultron, in a body again, still has Jocasta\'s source code.' },
    { slot: 'mid', role: 'setup', episode: 'Episode 8', text: 'Doom digs Wanda out of Mount Wundagore and tells the Scarlet Witch to awaken. He wants her power.', leadsTo: ['doomsday'] },
  ],
  doomsday: [
    { slot: 'mid', role: 'callback', text: 'Not a story scene: a dedication to the late Patrick Stewart.' },
    { slot: 'post', role: 'setup', only: 'Infinity Vision screenings', text: 'On Doom\'s new world, a Red Hulk leads an army of Hulks riding dinosaurs.', leadsTo: ['secret-wars'] },
  ],

  /* Outside the MCU */
  'daredevil-2003': [{ slot: 'mid', role: 'fun', text: 'Bullseye, bandaged in hospital, pins a fly with a syringe.' }],
  'last-stand': [{ slot: 'post', role: 'setup', text: 'Charles Xavier\'s voice comes from another body. He is not gone.' }],
  'venom-2': [
    { slot: 'mid', role: 'setup', text: 'A flash of light moves Eddie and Venom to a world where the news is about Spider-Man.', leadsTo: ['no-way-home'] },
  ],
  morbius: [
    { slot: 'mid', role: 'setup', text: 'Adrian Toomes, the Vulture, appears in a cell in Morbius\'s universe.' },
    { slot: 'mid', role: 'setup', text: 'Toomes flies out to Morbius and suggests forming a team.' },
  ],
  'venom-3': [
    { slot: 'mid', role: 'setup', text: 'Knull promises that the universe is no longer safe from him.' },
    { slot: 'post', role: 'fun', text: 'The bartender runs from Area 51, past a cockroach that may carry some symbiote.' },
  ],
};
