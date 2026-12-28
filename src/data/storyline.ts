import type { Chapter } from './types.ts';

/**
 * The main MCU storyline told as prose, chapter by chapter, in in-universe order.
 *
 * cover: title whose poster fills the chapter banner
 * watch: titles that tell this chapter, shown as a poster strip with watch progress
 * body:  paragraphs; `{ img, text }` floats that title's poster beside the paragraph
 * quote: optional [line, speaker]
 *
 * Every id must exist in titles.js (checked by `npm run validate`).
 */
export const STORYLINE: Chapter[] = [
  {
    id: 'origins',
    title: 'Before the Heroes',
    when: 'The Big Bang – 1896',
    cover: 'black-panther',
    watch: ['eyes-of-wakanda', 'eternals', 'black-panther', 'thor', 'shang-chi'],
    body: [
      "Before the universe existed there were six singularities. When the Big Bang tore through them, their remnants were forged into six concentrated ingots of power: the Infinity Stones of Space, Mind, Reality, Power, Time and Soul. Whoever holds all six can bend existence itself. For billions of years they drift, hide and change hands, and almost every story that follows is pulled toward them.",
      {
        img: 'eternals',
        text: "Life is seeded across the cosmos by the Celestials, god-sized beings who plant their young inside populated worlds. In 5000 BC the Celestial Arishem sends ten immortal Eternals to Earth and tells them their mission is to protect humanity from the monstrous Deviants. The truth is darker: humanity is being grown to power the birth of a new Celestial, Tiamut, sleeping in the planet's core.",
      },
      {
        img: 'black-panther',
        text: "In Africa, a meteorite of vibranium, the strongest metal on Earth, crashes into the land. Five tribes go to war over it until a warrior shaman eats a heart-shaped herb grown in its glow and becomes the first Black Panther. Four tribes unite as the nation of Wakanda, while the Jabari retreat into the mountains. Wakanda hides its wealth and technology from the world behind the disguise of a poor farming country.",
      },
      {
        img: 'eyes-of-wakanda',
        text: "The secret is never perfectly kept. Wakanda's spies, the Hatut Zeraze or War Dogs, are sent across the centuries to bring home vibranium that has slipped beyond its borders, from the Bronze Age Mediterranean and the Trojan War all the way to the Battle of Adwa in 1896.",
      },
      {
        img: 'thor',
        text: "Far above, Asgard rules the Nine Realms. Odin first conquers them alongside his daughter Hela, the goddess of death, then locks her away and rewrites history as a peacemaker. In 965 AD he drives the Frost Giants out of Midgard, as Asgardians call Earth, and takes home a baby abandoned in their temple, raising him as his own son: Loki. Meanwhile in China, a warlord named Xu Wenwu finds ten mysterious rings that make him immortal, and spends a thousand years building the Ten Rings into a shadow empire.",
      },
    ],
  },
  {
    id: 'first-avenger',
    title: 'The First Avenger',
    when: '1942 – 1949',
    cover: 'first-avenger',
    watch: ['first-avenger', 'os-agent-carter', 'agent-carter-s1', 'agent-carter-s2'],
    quote: ['I can do this all day.', 'Steve Rogers'],
    body: [
      {
        img: 'first-avenger',
        text: "During the Second World War, Johann Schmidt, head of the Nazi science division HYDRA, steals the Tesseract from a church in Norway. The glowing cube holds the Space Stone, and Schmidt, now the Red Skull, uses its energy to build weapons decades ahead of their time.",
      },
      "In Brooklyn, a sickly young man named Steve Rogers keeps trying to enlist. Dr. Abraham Erskine sees his courage and picks him for Project Rebirth, and the Super Soldier Serum turns Steve into the peak of human ability. Erskine is assassinated moments later, so Steve is the only one. Sold to the public as a propaganda mascot, he goes rogue to rescue captured soldiers, including his best friend Bucky Barnes, and forms the Howling Commandos with Agent Peggy Carter and the inventor Howard Stark.",
      "Bucky falls from a HYDRA train in the Alps and is presumed dead. Steve stops the Red Skull's bomber from reaching America by crashing it into the Arctic ice. The Skull touches the Tesseract and vanishes; much later we learn it banished him to the planet Vormir to guard the Soul Stone. Howard Stark fishes the cube out of the ocean, but never finds Steve.",
      {
        img: 'agent-carter-s1',
        text: "Peggy fights on at the Strategic Scientific Reserve, unmasking the Leviathan conspiracy in New York in 1946 and following trouble west to Los Angeles in 1947. With Howard she goes on to found S.H.I.E.L.D. But HYDRA is not dead. The scientist Arnim Zola is recruited into S.H.I.E.L.D. and quietly grows HYDRA inside it, and a captured Bucky is brainwashed into the Winter Soldier, an assassin kept frozen between missions.",
      },
    ],
  },
  {
    id: 'captain-marvel',
    title: 'Higher, Further, Faster',
    when: '1989 – 1995',
    cover: 'captain-marvel',
    watch: ['captain-marvel'],
    quote: ['Higher, further, faster, baby.', 'Carol Danvers'],
    body: [
      "In 1989, Air Force test pilot Carol Danvers flies an experimental light-speed engine built by Dr. Wendy Lawson, secretly a Kree scientist named Mar-Vell, and powered by the Tesseract. The Kree commander Yon-Rogg shoots them down. Carol destroys the engine to keep it from him and absorbs its energy. The Kree take her, wipe her memory, and train her as one of their soldiers under the name Vers.",
      {
        img: 'captain-marvel',
        text: "In 1995 she crash-lands on Earth, straight through the roof of a Blockbuster, while chasing Skrulls, shapeshifters the Kree call terrorists. A young S.H.I.E.L.D. agent named Nick Fury helps her piece her past back together, and they discover the Skrulls are refugees the Kree are hunting to extinction. Carol breaks free of the Kree's Supreme Intelligence, unleashes her full power, and leaves Earth to help the Skrulls find a new home.",
      },
      "Before she goes, she gives Fury a modified pager, to be used only in an emergency. Fury, inspired, drafts a plan to find more people like her and names it after her old fighter-jet call sign: the Avengers Initiative. The Tesseract ends up at S.H.I.E.L.D. too, after a detour through the stomach of Goose, a cat who turns out to be a tentacled alien Flerken.",
    ],
  },
  {
    id: 'big-week',
    title: "Fury's Big Week",
    when: '2010 – 2011',
    cover: 'iron-man',
    watch: ['iron-man', 'incredible-hulk', 'iron-man-2', 'os-funny-thing', 'thor', 'os-consultant'],
    quote: ['I am Iron Man.', 'Tony Stark'],
    body: [
      {
        img: 'iron-man',
        text: "Tony Stark, genius billionaire and arms dealer, is ambushed in Afghanistan by the Ten Rings. Shrapnel creeps toward his heart, and a fellow prisoner, Yinsen, keeps him alive with an electromagnet. Ordered to build a missile, Tony builds an armored suit instead and escapes. Back home he shuts down Stark Industries' weapons business, defeats his treacherous partner Obadiah Stane, and tells the world the truth: he is Iron Man.",
      },
      {
        img: 'incredible-hulk',
        text: "Bruce Banner, a scientist turned into the Hulk by a gamma-radiation experiment, is hiding in Brazil from General Thaddeus \u201cThunderbolt\u201d Ross, who wants the monster as a weapon. Ross pumps the soldier Emil Blonsky full of a super-soldier formula, and an overdose of gamma turns him into the Abomination. Hulk beats him in the streets of Harlem, and Bruce disappears again.",
      },
      {
        img: 'iron-man-2',
        text: "Tony's arc reactor is slowly poisoning him. While the U.S. Senate demands his suits, the Russian physicist Ivan Vanko attacks with reactor-powered whips, backed by rival weapons maker Justin Hammer. Tony's friend James Rhodes takes a suit and becomes War Machine, S.H.I.E.L.D. agent Natasha Romanoff, the Black Widow, keeps watch undercover, and Tony finds the new element he needs hidden in his late father's plans.",
      },
      {
        img: 'thor',
        text: "On Asgard, the arrogant Thor reignites the war with the Frost Giants, and Odin banishes him to Earth without his powers, his hammer Mjolnir stuck in the New Mexico desert. Loki discovers he was born a Frost Giant and seizes the throne. Thor, humbled and helped by the scientist Jane Foster, proves himself worthy again, but has to shatter the Bifrost bridge to stop Loki from wiping out the Frost Giants' world. Loki falls into the void.",
      },
      "All of this lands in the same few days, later known as Fury's Big Week. By the end, Nick Fury has a list of names, Agent Phil Coulson has a hammer to study, and the Tesseract sits in a S.H.I.E.L.D. lab with Dr. Erik Selvig, unaware that Loki is alive and whispering in his ear. In the Arctic, a team finds a frozen plane, and Steve Rogers wakes up in 2011, almost seventy years late.",
    ],
  },
  {
    id: 'avengers',
    title: 'Avengers Assemble',
    when: '2012',
    cover: 'avengers',
    watch: ['avengers', 'os-item-47'],
    quote: ["That's my secret, Captain. I'm always angry.", 'Bruce Banner'],
    body: [
      "Loki returns from the void with an army. Thanos, a warlord obsessed with the Infinity Stones, has given him a scepter, secretly holding the Mind Stone, and the alien Chitauri, in exchange for the Tesseract. Loki steals the cube from S.H.I.E.L.D. and takes control of the archer Clint Barton and Dr. Selvig.",
      {
        img: 'avengers',
        text: "Nick Fury activates the Avengers Initiative: Steve Rogers, Tony Stark, Bruce Banner, Thor, Natasha Romanoff and, once freed, Clint Barton. They bicker, nearly bring down the flying Helicarrier, and only come together after Loki kills Agent Coulson. Above Manhattan, Selvig's machine opens a portal and the Chitauri pour through.",
      },
      "The Battle of New York turns six strangers into a team. When the World Security Council fires a nuclear missile at the city, Tony flies it through the portal into deep space, glimpsing the vast fleet waiting beyond before he tumbles back to Earth. Loki is dragged home to Asgard in chains along with the Tesseract. Somewhere far away, Thanos smiles.",
      "The cleanup crews haul away tons of alien wreckage, and some of it falls into the wrong hands. The world now knows it is not alone, and the people who saved it will spend years living with what they saw.",
    ],
  },
  {
    id: 'cracks',
    title: 'Cracks in the Shield',
    when: '2013 – 2014',
    cover: 'winter-soldier',
    watch: ['dark-world', 'iron-man-3', 'os-all-hail-the-king', 'winter-soldier', 'gotg', 'gotg-2', 'i-am-groot-s1'],
    quote: ['We are Groot.', 'Groot'],
    body: [
      {
        img: 'iron-man-3',
        text: "Tony can't sleep after New York. He builds suit after suit to feel safe, while a terrorist called the Mandarin bombs America. The Mandarin turns out to be Trevor Slattery, a washed-up actor hired by the scientist Aldrich Killian to cover for his explosive Extremis soldiers. Tony stops Killian, with a lot of help from an Extremis-powered Pepper Potts, has the shrapnel removed from his chest, and blows up his armor collection.",
      },
      {
        img: 'dark-world',
        text: "Thor is restoring peace to the Nine Realms when Jane Foster stumbles onto the Aether, the Reality Stone in liquid form. Its ancient owner, the Dark Elf Malekith, wakes to reclaim it. Thor's mother Frigga is killed, Thor and Loki reluctantly team up to stop Malekith in London, and Loki fakes his own death and quietly takes Odin's place on the throne. The Aether is handed to a cosmic hoarder called the Collector for safekeeping.",
      },
      {
        img: 'winter-soldier',
        text: "Steve now works for S.H.I.E.L.D., but something is rotten. Fury is gunned down by a masked assassin, and Steve learns that HYDRA has been growing inside S.H.I.E.L.D. ever since Zola joined. With Natasha and a new friend, the pararescue veteran Sam Wilson, the Falcon, he stops Project Insight, three Helicarriers built to kill millions of HYDRA's enemies at once. The assassin is Bucky, brainwashed and unable to recognize him. S.H.I.E.L.D. collapses, its secrets go public, and Fury, who faked his death, goes underground.",
      },
      {
        img: 'gotg',
        text: "Across the galaxy, Peter Quill, abducted from Earth as a boy on the night his mother died, is now Star-Lord, a small-time thief. He steals an orb that turns out to hold the Power Stone and lands in prison with Gamora, Thanos's adopted daughter, the vengeful Drax, a genetically engineered raccoon named Rocket and a tree named Groot. Together they stop Ronan the Accuser from destroying the planet Xandar by holding the stone between them. Groot sacrifices himself and grows back as a sapling.",
      },
      {
        img: 'gotg-2',
        text: "Months later, Quill meets his father, Ego, a Celestial who lives as a planet and wants to remake the universe in his own image. Ego admits he gave Quill's mother the tumor that killed her. The Guardians destroy him, Quill's adoptive father Yondu dies saving him, and Gamora's sister Nebula starts to become family. Baby Groot gets into plenty of trouble of his own.",
      },
    ],
  },
  {
    id: 'ultron',
    title: 'The Age of Ultron',
    when: '2015',
    cover: 'age-of-ultron',
    watch: ['dd-s1', 'jj-s1', 'age-of-ultron', 'ant-man', 'dd-s2', 'lc-s1'],
    quote: ['There are no strings on me.', 'Ultron'],
    body: [
      {
        img: 'age-of-ultron',
        text: "The Avengers raid HYDRA's last base and recover Loki's scepter. Inside it, Tony and Bruce find the Mind Stone and use it to finish Ultron, an artificial intelligence meant to protect the planet. Ultron decides the only way to save Earth is to end humanity. He recruits the Sokovian twins Wanda and Pietro Maximoff, who gained powers from HYDRA's experiments with the stone and blame Tony for the Stark missile that killed their parents.",
      },
      "Ultron plans to upload himself into a perfect body made of vibranium, but the twins switch sides when they see what he really wants. The body becomes Vision, a new being born from Tony's AI J.A.R.V.I.S., the Mind Stone and Ultron's work. Ultron lifts the city of Sokovia into the sky to drop it like a meteor. The Avengers evacuate it and destroy him, but Pietro dies, and the guilt over Sokovia will tear the team apart.",
      "Afterward, Hulk flies off into space, Thor leaves to chase a vision of the Infinity Stones, and a new team trains upstate. Far away, Thanos, tired of failing servants, picks up an empty golden gauntlet: he will collect the stones himself.",
      {
        img: 'ant-man',
        text: "Scott Lang, a thief trying to be a good father, is recruited by Hank Pym, who quit S.H.I.E.L.D. in 1989 so it couldn't copy his shrinking technology. Hank's wife Janet, the first Wasp, was lost in the subatomic Quantum Realm in 1987. In the Ant-Man suit, Scott stops Darren Cross from selling the tech as a weapon, and shrinks into the Quantum Realm himself, then makes it back. That isn't supposed to be possible, and it will matter later.",
      },
      {
        img: 'dd-s1',
        text: "On the ground, in a Hell's Kitchen still rebuilding from the Battle of New York, the blind lawyer Matt Murdock fights crime at night as Daredevil and brings down the city's crime lord, Wilson Fisk. Nearby, the private investigator Jessica Jones and the bulletproof Luke Cage fight their own battles. Soon they'll join Danny Rand, the Iron Fist, as the Defenders.",
      },
    ],
  },
  {
    id: 'civil-war',
    title: 'Civil War',
    when: '2016 – 2017',
    cover: 'civil-war',
    watch: ['civil-war', 'black-widow', 'black-panther', 'homecoming', 'doctor-strange', 'defenders'],
    quote: ['In times of crisis, the wise build bridges, while the foolish build barriers.', "T'Challa"],
    body: [
      {
        img: 'civil-war',
        text: "After a mission in Lagos goes wrong, the world says enough. The Sokovia Accords would put the Avengers under United Nations control. Tony, haunted by the people he's hurt, signs. Steve, who watched S.H.I.E.L.D. rot from within, refuses. When a bombing at the U.N. kills Wakanda's King T'Chaka and the Winter Soldier is framed for it, Steve goes rogue to protect Bucky.",
      },
      "The split becomes a brawl at a German airport: Tony, Rhodey, Natasha, Vision, T'Chaka's son T'Challa as the Black Panther and a teenager from Queens, Peter Parker, against Steve, Bucky, Sam, Wanda, Clint and Scott Lang. The real villain is Helmut Zemo, a Sokovian who lost his family to Ultron. In Siberia he shows Tony footage of a brainwashed Bucky killing Tony's parents in 1991. The friendship breaks. Steve drops his shield and disappears.",
      {
        img: 'black-widow',
        text: "On the run after the Accords, Natasha is pulled back to her past: her fake Soviet family, made up of her sister Yelena Belova, the washed-up super soldier Alexei, known as the Red Guardian, and the scientist Melina, and the Red Room, where she was trained as a child assassin. Together they destroy it and free the brainwashed Widows.",
      },
      {
        img: 'black-panther',
        text: "T'Challa goes home to be crowned king. His American cousin Erik \u201cKillmonger\u201d Stevens, son of a prince T'Chaka killed, challenges him for the throne and nearly wins, planning to arm oppressed people around the world with vibranium. T'Challa takes the throne back but takes Killmonger's anger to heart, and Wakanda finally reveals itself to the world. His sister Shuri begins freeing Bucky from HYDRA's programming.",
      },
      {
        img: 'homecoming',
        text: "Back in Queens, Peter Parker wants to be an Avenger. Tony gives him a high-tech suit, then takes it away when Peter gets in over his head chasing the Vulture, Adrian Toomes, a salvage worker building weapons out of alien tech left over from New York. Peter stops him in a homemade suit and turns down Tony's offer to join the team, for now.",
      },
      {
        img: 'doctor-strange',
        text: "And in Nepal, the brilliant, arrogant surgeon Stephen Strange, his hands ruined in a car crash, finds the Ancient One and learns the mystic arts. He uses the Eye of Agamotto, which holds the Time Stone, to trap the dark god Dormammu in a time loop until he gives up on Earth, and becomes guardian of the New York Sanctum.",
      },
    ],
  },
  {
    id: 'infinity-war',
    title: 'Thanos Arrives',
    when: 'Late 2017 – 2018',
    cover: 'infinity-war',
    watch: ['ragnarok', 'ant-man-wasp', 'infinity-war'],
    quote: ['You should have gone for the head.', 'Thanos'],
    body: [
      {
        img: 'ragnarok',
        text: "Thor returns to Asgard and catches Loki pretending to be Odin. Their real father dies, which frees Hela, their forgotten older sister. She crushes Mjolnir and takes Asgard. Thor is stranded on the garbage planet Sakaar and forced to fight its arena champion: the Hulk. With Hulk, Loki and the warrior Valkyrie, Thor goes home and triggers Ragnarok itself, destroying Asgard to destroy Hela. The Asgardians flee aboard a ship, and Loki has quietly brought the Tesseract along.",
      },
      {
        img: 'ant-man-wasp',
        text: "On Earth, Scott Lang is under house arrest for the airport fight. Hank and his daughter Hope van Dyne, now the Wasp, open a tunnel to the Quantum Realm and bring Janet home after thirty years. Scott shrinks back down to collect quantum energy, just before the moment the world changes.",
      },
      {
        img: 'infinity-war',
        text: "Thanos believes the universe will die of overpopulation unless half of all life is wiped out. With the Power Stone already taken from Xandar, he guts the Asgardian refugee ship, kills Loki for the Space Stone, and sends his Black Order to Earth. He takes the Reality Stone on Knowhere, and on Vormir, where the Red Skull still waits, he sacrifices the thing he loves most, Gamora, for the Soul Stone.",
      },
      "The heroes are scattered. Thor, rescued by the Guardians, forges a new axe, Stormbreaker. On Thanos's ruined homeworld Titan, Doctor Strange, Iron Man, Spider-Man and the Guardians nearly pull the gauntlet off. Strange, having seen 14,000,605 possible futures with only one win, hands Thanos the Time Stone to save Tony's life. In Wakanda, Vision begs Wanda to destroy the Mind Stone in his head. She does, and Thanos simply turns back time and takes it.",
      "Thor arrives and drives Stormbreaker into Thanos's chest. It isn't enough. Thanos snaps his fingers, and half of all living things turn to dust: Bucky, T'Challa, Sam, Wanda, Groot, Strange, Peter Parker, most of the Guardians, Hank, Janet, Hope, and Nick Fury, who manages to send one last page to Carol Danvers. Thanos sits down to watch the sunrise.",
    ],
  },
  {
    id: 'endgame',
    title: 'Whatever It Takes',
    when: '2018 – 2023',
    cover: 'endgame',
    watch: ['endgame'],
    quote: ['I love you 3000.', 'Tony Stark'],
    body: [
      "Carol answers Fury's page. She brings Tony and Nebula home from deep space, and the survivors track Thanos to a quiet garden planet. He has already destroyed the stones so nobody can undo his work. Thor cuts off his head. It changes nothing.",
      {
        img: 'endgame',
        text: "Five years pass. Half the world is gone and the rest is grieving. Natasha keeps what's left of the Avengers running, Clint, whose family was dusted, becomes a killer called Ronin, Thor drinks himself numb in New Asgard, Bruce merges his mind with the Hulk, and Tony and Pepper raise a daughter, Morgan, in a cabin by a lake.",
      },
      "Then Scott Lang escapes the Quantum Realm, where five years felt like five hours, with an idea: time travel. Tony cracks it, and the Avengers plan a time heist to borrow the stones from the past: New York in 2012, Asgard in 2013, Morag and Vormir in 2014. Natasha gives her life on Vormir so Clint can bring back the Soul Stone. Bruce wears a new gauntlet and snaps, and everyone comes back.",
      "But the Thanos of 2014 has followed them through Nebula's memories, and his army flattens the Avengers compound. Steve lifts Mjolnir. Portals open and every returned hero arrives: \u201cAvengers... assemble.\u201d When Thanos claims the gauntlet and declares he is inevitable, nothing happens. Tony has slipped the stones onto his own hand. \u201cAnd I... am Iron Man.\u201d His snap wipes out Thanos and his army, and it kills him.",
      "At Tony's funeral, the heroes say goodbye. Thor hands New Asgard to Valkyrie and leaves with the Guardians. Steve travels back in time to return the stones, then chooses to stay in the past and live his life with Peggy, coming back as an old man to hand his shield to Sam. One loose end remains: during the 2012 heist, Loki slipped away with the Tesseract.",
    ],
  },
  {
    id: 'after',
    title: 'After the Snap',
    when: '2023 – 2024',
    cover: 'loki-s1',
    watch: ['loki-s1', 'what-if-s1', 'marvel-zombies', 'wandavision', 'falcon-winter-soldier', 'shang-chi', 'far-from-home', 'eternals'],
    quote: ['What is grief, if not love persevering?', 'Vision'],
    body: [
      {
        img: 'loki-s1',
        text: "The Loki who escaped in 2012 doesn't get far. He is arrested by the Time Variance Authority, a bureaucracy outside time that \u201cprunes\u201d any branch from the one Sacred Timeline. Agent Mobius recruits him to hunt a dangerous variant, who turns out to be another Loki, Sylvie. At the end of time they meet the man behind the TVA: He Who Remains, a variant of a conqueror named Kang, who ended a war between universes by locking reality onto one path. Sylvie kills him, and the timeline splinters into a multiverse.",
      },
      {
        img: 'what-if-s1',
        text: "Those branches are watched over by Uatu, the Watcher, a cosmic observer sworn never to interfere. He sees Peggy Carter take the serum instead of Steve, T'Challa become Star-Lord, and an Earth where the heroes turn into a zombie plague, a world whose last survivors keep fighting in Marvel Zombies.",
      },
      {
        img: 'wandavision',
        text: "Three weeks after the final battle, Wanda Maximoff's grief for Vision explodes over the town of Westview, New Jersey, trapping it inside a sitcom where she lives with a recreated Vision and twin sons, Billy and Tommy. Monica Rambeau, daughter of Carol's best friend, gains powers crossing into the town. The witch Agatha Harkness reveals what Wanda really is: the Scarlet Witch. Wanda lets the town go, and her family fades with it. The real Vision, rebuilt in white by the government agency S.W.O.R.D., recovers his memories and flies away.",
      },
      {
        img: 'falcon-winter-soldier',
        text: "Sam Wilson doesn't feel he can carry Steve's shield, so the government hands it to the soldier John Walker. Sam and Bucky chase the Flag Smashers, super soldiers who want back the borderless world of the Blip, with Zemo's uneasy help. Sam meets Isaiah Bradley, a Black super soldier the country jailed and erased, and decides to become Captain America anyway. A disgraced Walker is recruited by the mysterious Contessa Valentina Allegra de Fontaine.",
      },
      {
        img: 'shang-chi',
        text: "In San Francisco, a hotel valet named Shaun is really Shang-Chi, the son Wenwu trained as an assassin. Wenwu, convinced his dead wife is calling to him, attacks her hidden homeland of Ta Lo and frees the soul-eating Dweller-in-Darkness. He dies saving his son, and Shang-Chi inherits the Ten Rings, which start sending a signal somewhere unknown.",
      },
      {
        img: 'far-from-home',
        text: "Peter Parker, mourning Tony, just wants a school trip to Europe. Quentin Beck, a bitter ex-Stark employee, poses as Mysterio, a hero from another Earth fighting giant monsters that are really illusions, to trick Peter into handing over Tony's E.D.I.T.H. glasses. Peter beats him, but Beck's doctored last video frames Spider-Man for murder and reveals his name to the world.",
      },
      {
        img: 'eternals',
        text: "The return of half the world's population is enough to trigger the Emergence of Tiamut. The Eternals reunite after centuries apart and learn their true purpose. Ikaris sides with the plan, Sersi refuses, and she turns the rising Celestial to stone in the Indian Ocean. Arishem drags her and two others away to decide whether humanity deserves to live.",
      },
    ],
  },
  {
    id: 'multiverse',
    title: 'The Multiverse Opens',
    when: '2024',
    cover: 'no-way-home',
    watch: ['no-way-home', 'itsv', 'venom-3', 'multiverse-of-madness', 'hawkeye', 'moon-knight'],
    quote: ['With great power, there must also come great responsibility.', 'May Parker'],
    body: [
      {
        img: 'no-way-home',
        text: "With his identity exposed, Peter Parker asks Doctor Strange to make the world forget. Peter keeps interrupting the spell, and it tears open the multiverse, pulling in people from other realities who know Peter Parker is Spider-Man: Doctor Octopus, the Green Goblin, Electro, the Sandman and the Lizard. Peter tries to cure them instead of sending them home to die, and Aunt May pays for it with her life.",
      },
      "Two other Spider-Men arrive, the Peter Parkers of other worlds, and help him cure the villains. To seal the multiverse, Peter asks Strange to make everyone forget Peter Parker ever existed. MJ and Ned no longer know him. He starts over alone, in a homemade suit. Those other worlds have their own stories, told in the Raimi and Webb films, Sony's Venom films and the animated Spider-Verse, and Eddie Brock spends one night in the MCU before he is sent home, leaving a little piece of his symbiote behind.",
      {
        img: 'multiverse-of-madness',
        text: "Strange then meets America Chavez, a teenager who can punch holes between universes. She is being hunted by Wanda, who, corrupted by the dark book called the Darkhold, wants America's power so she can reach a universe where her sons are real. Wanda tears through Strange's allies and the Illuminati of another Earth before seeing herself through her sons' frightened eyes. She destroys the Darkhold, and seemingly herself with it.",
      },
      {
        img: 'hawkeye',
        text: "At Christmas, Clint Barton just wants to get home to his family, until a young archer named Kate Bishop puts on his old Ronin suit and lands them both in the sights of the Tracksuit Mafia, the deaf warrior Maya Lopez, and the man behind them all, Wilson Fisk. Yelena Belova, told by Valentina that Clint got her sister killed, comes for revenge, but learns the truth about Natasha's sacrifice.",
      },
      {
        img: 'moon-knight',
        text: "In London, a mild museum gift-shop worker named Steven Grant discovers he shares a body with Marc Spector, a mercenary who serves as the fist of the Egyptian moon god Khonshu. Together they stop the cult leader Arthur Harrow from freeing the goddess Ammit. There is also a third personality nobody told them about.",
      },
    ],
  },
  {
    id: 'new-generation',
    title: 'A New Generation',
    when: '2025',
    cover: 'wakanda-forever',
    watch: ['wakanda-forever', 'echo', 'she-hulk', 'ms-marvel', 'love-and-thunder', 'ironheart', 'werewolf-by-night', 'gotg-holiday'],
    quote: ['Wakanda forever!', 'Shuri'],
    body: [
      {
        img: 'wakanda-forever',
        text: "T'Challa dies of an illness Shuri could not cure. With the world hungry for vibranium, a new power surfaces: Talokan, a hidden underwater civilization also built on vibranium, ruled by the centuries-old Namor. He demands Wakanda help him kill the inventor of a vibranium detector, a teenage MIT student named Riri Williams. The conflict costs Queen Ramonda her life. Shuri becomes the new Black Panther and chooses mercy, and we learn T'Challa left behind a young son.",
      },
      {
        img: 'ms-marvel',
        text: "In Jersey City, sixteen-year-old Avengers superfan Kamala Khan puts on her great-grandmother's bangle and gains powers of hard light. It leads her into her family's history and the 1947 Partition of India, and to the discovery that she is a mutant. At the very end, the bangle flashes and she swaps places with Captain Marvel.",
      },
      {
        img: 'she-hulk',
        text: "A car crash and a few drops of Bruce Banner's blood turn his cousin, the lawyer Jennifer Walters, into She-Hulk. She takes on superhuman legal cases, including parole for the Abomination, crosses paths in and out of court with Matt Murdock, and argues with her own show about its ending. Bruce comes home from space with a son, Skaar.",
      },
      {
        img: 'echo',
        text: "Maya Lopez shoots Fisk and flees home to Oklahoma, where she reconnects with her Choctaw family and discovers an ancestral power. Fisk survives and comes after her, but she stands up to him, and he heads back to New York with a new goal: running for mayor.",
      },
      {
        img: 'love-and-thunder',
        text: "Thor is adrift, adventuring with the Guardians, when Gorr the God Butcher starts murdering gods with a cursed blade. The hammer Thor once lost re-forms for Jane Foster, who is dying of cancer, making her the Mighty Thor. Gorr reaches the cosmic being Eternity and could wish every god dead, but chooses to bring back his daughter, Love, instead. Jane dies a hero, and Thor raises Love as his own.",
      },
      {
        img: 'ironheart',
        text: "Riri Williams, kicked out of MIT and back home in Chicago, builds her own armored suit and falls in with a heist crew led by Parker Robbins, the Hood, whose power comes from a demonic cloak. Her search for a way to bring back the people she has lost puts her face to face with the devil himself, Mephisto.",
      },
      {
        img: 'werewolf-by-night',
        text: "In the shadows, monster hunters gather to compete for a powerful relic, the Bloodstone, and a quiet competitor named Jack Russell turns out to be a werewolf. That Christmas, the Guardians, now living on Knowhere, try to cheer up a heartbroken Quill by kidnapping Kevin Bacon, and Mantis reveals that she is Quill's half-sister.",
      },
    ],
  },
  {
    id: 'kang',
    title: 'Conquerors and Keepers',
    when: '2026',
    cover: 'quantumania',
    watch: ['gotg-3', 'quantumania', 'secret-invasion', 'the-marvels', 'loki-s2', 'what-if-s2'],
    quote: ['I know what kind of god I need to be.', 'Loki'],
    body: [
      {
        img: 'gotg-3',
        text: "Rocket is gravely wounded, and the only way to save him is to confront his creator, the High Evolutionary, a geneticist building a perfect society one experiment at a time. The Guardians rescue Rocket and hundreds of the High Evolutionary's creations, and then go their separate ways. Gamora, a version from 2014 who never knew Quill, rejoins the Ravagers, Quill goes home to Earth to see his grandfather, and Rocket leads a new team.",
      },
      {
        img: 'quantumania',
        text: "Scott, Hope, Hank, Janet and Scott's now-teenage daughter Cassie are pulled into the Quantum Realm, where Janet has been hiding a secret: she helped trap Kang the Conqueror there, a variant of He Who Remains exiled by his own variants. Kang wants out so he can resume conquering timelines. The family stops this Kang, but thousands more, the Council of Kangs, are gathering.",
      },
      {
        img: 'secret-invasion',
        text: "Nick Fury returns to Earth after years in space and finds that rebel Skrulls, tired of waiting for the home he promised them, have infiltrated governments worldwide. Their leader Gravik wants to provoke a world war. Fury loses Maria Hill and his old friend Talos, and learns Rhodey had been replaced by a Skrull. Talos's daughter G'iah ends up with the powers of every hero whose DNA the Skrulls had collected.",
      },
      {
        img: 'the-marvels',
        text: "Carol Danvers, Monica Rambeau and Kamala Khan find their powers entangled: whenever they use them, they swap places. The cause is Dar-Benn, a Kree leader using a bangle like Kamala's to tear holes in space and save her dying world, which Carol had once left in ruins. The three stop her, but the last rift traps Monica in another universe, where her mother is still alive and a mutant named Beast is one of the X-Men. Kamala starts recruiting young heroes, beginning with Kate Bishop.",
      },
      {
        img: 'loki-s2',
        text: "With He Who Remains gone, the TVA's Temporal Loom is failing under the weight of endless new timelines, and Loki has started slipping uncontrollably through time. He, Mobius and Sylvie track down Victor Timely, another Kang variant, but nothing saves the Loom. So Loki makes the ultimate sacrifice: he takes the dying timelines in his own hands and becomes their keeper, seated forever at the heart of a great tree of branching realities so that the multiverse can live.",
      },
    ],
  },
  {
    id: 'mutants',
    title: 'Mutants, Mercs and Witches',
    when: 'Other worlds – 2026',
    cover: 'deadpool-wolverine',
    watch: ['xmen-2000', 'dofp', 'logan', 'deadpool', 'deadpool-wolverine', 'agatha', 'what-if-s3'],
    quote: ['Maximum effort!', 'Deadpool'],
    body: [
      {
        img: 'logan',
        text: "In another universe entirely, the one from Fox's X-Men films, mutants have lived alongside humans for decades. Charles Xavier and Magneto fought over how mutants should survive, and Logan, the Wolverine, was there for all of it. Logan dies in 2029 protecting a young mutant girl named Laura. His death makes him that universe's \u201canchor being,\u201d and without him, his world begins to fade.",
      },
      {
        img: 'deadpool-wolverine',
        text: "That same universe has Wade Wilson, an unkillable, wisecracking mercenary called Deadpool. When the TVA's Mr. Paradox reveals a plan to speed up the end of Wade's world, Wade hunts across the multiverse for a replacement Logan and finds the worst one there is, a Wolverine who failed his own X-Men. The pair are dumped in the Void, a wasteland for pruned things ruled by Charles Xavier's twin sister, Cassandra Nova.",
      },
      "With help from forgotten heroes stranded there, including Blade, Elektra, Laura and Gambit, they escape, stop Paradox and save Wade's world. The new Logan stays, and finds an unlikely home with Deadpool.",
      {
        img: 'agatha',
        text: "Back in the main universe, Agatha Harkness, finally free of the spell Wanda left on her, sets off down the legendary Witches' Road with a new coven, Death herself walking alongside in the form of Rio Vidal, and a mysterious Teen who turns out to be Billy Maximoff, Wanda's son, reborn in another boy's body. Agatha ends up a ghost, and Billy, now calling himself Wiccan, sets out to find his brother Tommy.",
      },
      "Out in the multiverse, the Watcher's stories close with a fight against one of his own kind, as Captain Carter and the other heroes of the What If…? worlds take their final stand.",
    ],
  },
  {
    id: 'new-avengers',
    title: 'A World Without Avengers',
    when: '2026 – 2028',
    cover: 'thunderbolts',
    watch: ['ddba-s1', 'brave-new-world', 'thunderbolts', 'f4-first-steps', 'wonder-man', 'ddba-s2', 'punisher-olk', 'visionquest', 'brand-new-day'],
    body: [
      {
        img: 'ddba-s1',
        text: "In New York, Matt Murdock hangs up the Daredevil suit after Bullseye murders his best friend, Foggy Nelson. A year later, Wilson Fisk is elected mayor. Fisk builds an anti-vigilante task force out of crooked cops, and as the city slides into a police state, Matt puts the horns back on and starts organizing a resistance.",
      },
      {
        img: 'brave-new-world',
        text: "Sam Wilson is now Captain America, with Joaquin Torres as the new Falcon. Thaddeus Ross, the general who once hunted the Hulk, is President of the United States, and the world is fighting over adamantium found on Tiamut's frozen body, now called Celestial Island. Ross has been secretly poisoned by Samuel Sterns, the Leader, and transforms into the Red Hulk outside the White House. Sam talks him down, and decides it is time to bring the Avengers back.",
      },
      {
        img: 'thunderbolts',
        text: "Valentina de Fontaine, now head of the CIA and facing impeachment, tries to bury her dirty work by sending her off-the-books operatives, Yelena Belova, John Walker, Ghost and Taskmaster, to kill each other. Instead the survivors team up with Bucky Barnes and the Red Guardian, and meet Bob, a test subject turned near-omnipotent hero called the Sentry, whose dark side, the Void, swallows New York in shadow. They save the city by refusing to let Bob face his darkness alone, and Valentina introduces them to the world as the New Avengers.",
      },
      {
        img: 'f4-first-steps',
        text: "In a separate universe, Earth-828, a retro-futuristic 1960s world, Reed Richards, Sue Storm, Johnny Storm and Ben Grimm have spent four years as the Fantastic Four. Sue is expecting when the Silver Surfer arrives to announce that the planet-eater Galactus is coming, and Galactus offers to spare Earth if they hand over their unborn son, Franklin. They refuse, and with the whole planet behind them, they drive Galactus away. Years later, someone comes to see Franklin: Doctor Doom.",
      },
      {
        img: 'wonder-man',
        text: "In Los Angeles, Simon Williams, an aspiring actor quietly hiding superpowers, chases the lead role in a remake of an old superhero movie called Wonder Man, with an unlikely mentor in Trevor Slattery, the actor who once played the Mandarin.",
      },
      "Back in New York, Matt and his allies, Jessica Jones among them, keep up the fight against Mayor Fisk's crackdown, and Frank Castle, the Punisher, sets out on one last war of his own.",
      {
        img: 'visionquest',
        text: "The white Vision who flew away from Westview is hiding in an Edinburgh pub, sharing his mind with Tony Stark's old AIs and a captive Ultron. A teenager named Thomas Shepherd turns out to be carrying the soul of his son Tommy, and Vision goes on the run to protect him from the bounty hunter Paladin and the android killer Jocasta. He finally accepts his memories, and Tommy, as his own. Ultron walks away with a new body, and beneath the rubble of Mount Wundagore, Doctor Doom wakes Wanda.",
      },
      {
        img: 'brand-new-day',
        text: "And Peter Parker, four years after the world forgot him, is a full-time Spider-Man whose powers are starting to change. A telepath tearing through Damage Control's prisons turns out to be Jean Grey, a teenager hunting for the people who took her sister. With help from Frank Castle and Bruce Banner, and after a fight with the Hulk, Peter gets through to her. He stops trying to do it all alone, and introduces himself to Ned again.",
      },
      "In December 2028, fourteen months after New York's darkest day, the New Avengers spot a ship entering Earth's atmosphere. It carries the emblem of the Fantastic Four. The multiverse is crashing in.",
    ],
  },
  {
    id: 'doomsday',
    title: 'Doomsday',
    when: '2028 and beyond',
    cover: 'doomsday',
    watch: ['doomsday', 'secret-wars'],
    body: [
      {
        img: 'doomsday',
        text: "Universes are colliding in incursions until only three remain: the Avengers' Earth-616, the Fantastic Four's Earth-828 and the X-Men's Earth-10005. Reed Richards has a plan to hold them apart with giant plasma cannons, and asks his estranged friend Victor von Doom, ruler of Latveria, to help. On Earth-828 they find Steve Rogers and Peggy Carter living quietly with their son James, hidden there by Loki. Steve brings the Avengers and the New Avengers to the table.",
      },
      "Thor and Steve travel to the end of time and find Loki dead, the World Heart torn out of the tree that held the multiverse together. Doom did it. His wife and son died in an accident he blames on Steve and Peggy's arrival, and he means to rewrite reality. He turns the cannons on the worlds they were built to save. Scott Lang and Scott Summers give their lives to slow him down.",
      "Granted the Odinforce, Thor almost wins, but hesitates when Doom's mask comes off and Tony Stark's face looks back at him. Doom kills him. As the last two worlds collide, Doom sacrifices James to complete his ritual and builds a new world out of the wreckage, ruling as God Emperor over heroes who no longer remember who they were. Only Steve remembers, and he is made to fight as a gladiator. Then a small ship crashes down, carrying a Tony Stark from another Earth.",
      "Avengers: Secret Wars closes the Multiverse Saga in December 2027. Until then, the story so far ends here.",
    ],
  },
];
