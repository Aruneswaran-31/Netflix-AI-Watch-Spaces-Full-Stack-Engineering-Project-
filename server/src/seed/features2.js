'use strict';

const { beat, trivia, character, glossary, variation, film } = require('./featureHelpers');

// Seven more public-domain features: noir, haunted-house horror, regional horror,
// Corman comedy and two science-fiction landmarks.

const SCARLET_STREET = film({
  slug: 'scarlet-street',
  name: 'Scarlet Street',
  year: 1945,
  synopsis:
    'A meek cashier and Sunday painter is flattered into an affair by a woman and her pimp, who sell his paintings as hers. Fritz Lang’s bleakest American film, and Edward G. Robinson’s favourite of his own performances.',
  durationSeconds: 6086,
  genres: ['Noir', 'Drama', 'Classic'],
  stream: 'https://archive.org/download/ScarletStreet/Scarlet_Street.mp4',
  accent: '#8a5a44',
  license: 'Public domain (US) — Universal Pictures',
  featured: false,
  timeline: [
    beat(110, 'A party for Chris', 'Christopher Cross is honoured for twenty-five years at the cashier’s desk, then sent home with a cheap watch.', ['opening', 'party', 'clerk', 'cashier', 'watch'], 'Bank office'),
    character(220, 'Christopher Cross', 'Christopher Cross — a timid cashier who paints on Sundays and has never been taken seriously.', ['christopher', 'chris', 'cashier', 'painter', 'protagonist'], { endTs: 6000 }),
    trivia(430, 'Lang remade his own earlier French film La Chienne (1931); Scarlet Street was banned in several American cities for its bleakness.', ['remake', 'lang', 'censorship', 'ban', 'production']),
    beat(760, 'The rescue', 'On his way home Chris sees a man beating a woman and intervenes. The woman is Kitty March.', ['rescue', 'street', 'beating', 'kitty', 'intervention'], 'Greenwich Village street'),
    character(860, 'Kitty March', 'Kitty March — an ambitious, careless woman who lets Chris believe she loves him.', ['kitty', 'march', 'woman', 'femme fatale'], { endTs: 5000 }),
    character(1180, 'Johnny Prince', 'Johnny Prince — Kitty’s boyfriend and pimp, who sees Chris as an easy mark.', ['johnny', 'prince', 'pimp', 'boyfriend', 'villain'], { endTs: 5600 }),
    trivia(1600, 'Edward G. Robinson called this his favourite of his own performances, a long way from the gangster roles he was known for.', ['robinson', 'actor', 'performance', 'casting']),
    beat(2050, 'The con', 'Kitty pretends to love Chris; Johnny takes his paintings and signs them with Kitty’s name.', ['con', 'scheme', 'paintings', 'signature', 'deception'], 'Kitty’s apartment'),
    beat(3000, 'Success', 'The “Kitty” paintings sell, and Chris is congratulated for work he is not allowed to claim.', ['success', 'gallery', 'paintings', 'sale', 'praise'], 'Art gallery'),
    glossary(3600, 'Sunday painter', 'An amateur who paints for pleasure rather than a living — Chris’s self-deprecating description of his own work.', ['sunday painter', 'term', 'amateur', 'art']),
    variation(4000, 'Choose the line that opens the final act', ['narration', 'foreshadow', 'theme', 'ending'], [
      { id: 'a', label: 'The quiet version', text: 'Some men are destroyed so slowly they never notice.', description: 'Cold, retrospective.' },
      { id: 'b', label: 'The blunt version', text: 'He had one life, and they spent it for him.', description: 'Angrier, closer to the film’s tone.' },
    ]),
    beat(4500, 'The murder', 'Chris finds Kitty and Johnny together and kills Kitty with an ice pick in a single, terrible movement.', ['murder', 'ice pick', 'violence', 'climax', 'kitty'], 'Kitty’s apartment'),
    trivia(5050, 'The Production Code office objected to Kitty’s profession and to an ending in which the killer is never punished.', ['production code', 'censorship', 'ending', 'controversy']),
    beat(5550, 'The nightmare', 'Johnny is executed for the murder. Chris lives on, unnoticed, hearing Kitty’s voice in the street.', ['ending', 'execution', 'guilt', 'haunting', 'nightmare'], 'City street'),
  ],
});

const HOUSE_ON_HAUNTED_HILL = film({
  slug: 'house-on-haunted-hill',
  name: 'House on Haunted Hill',
  year: 1959,
  synopsis:
    'Five strangers are offered ten thousand dollars each to spend a night in a house where seven people have died. William Castle’s gimmick film, with Vincent Price at his silkiest.',
  durationSeconds: 4483,
  genres: ['Horror', 'Mystery', 'Classic'],
  stream: 'https://archive.org/download/house_on_haunted_hill_ipod/house_on_haunted_hill.mp4',
  accent: '#7a3b3b',
  license: 'Public domain (US) — Allied Artists',
  featured: true,
  timeline: [
    beat(110, 'Invitations', 'Five guests arrive at a house on a hill, each invited by the Loren couple for their own reasons.', ['opening', 'guests', 'invitations', 'arrival'], 'The house'),
    character(210, 'Frederick Loren', 'Frederick Loren — the millionaire host who is enjoying himself far too much.', ['frederick', 'loren', 'host', 'millionaire', 'vincent price'], { endTs: 4300 }),
    character(320, 'Annabelle Loren', 'Annabelle Loren — his wife, who may be the one in danger.', ['annabelle', 'wife', 'loren'], { endTs: 4300 }),
    trivia(560, 'William Castle staged “Emergo”: a glow-in-the-dark skeleton flew over the audience on a wire at the climax.', ['castle', 'gimmick', 'emergo', 'cinema', 'promotion']),
    beat(880, 'The rules', 'Loren offers ten thousand dollars to anyone who survives the night. The doors lock at midnight and no one may leave.', ['rules', 'money', 'midnight', 'doors', 'locked'], 'Drawing room'),
    trivia(1180, 'Vincent Price’s performance here made him a horror star for the next two decades.', ['price', 'actor', 'career', 'horror']),
    beat(1480, 'The blood on the ceiling', 'A guest is found hanging, and blood drips from the ceiling onto the guests below.', ['hanging', 'blood', 'ceiling', 'death', 'shock'], 'Upstairs landing'),
    glossary(1850, 'Emergo', 'Castle’s in-theatre gimmick: a skeleton on a wire that appeared to fly out over the audience.', ['emergo', 'gimmick', 'term', 'promotion']),
    beat(2400, 'The ghosts', 'Doors close by themselves, a ghost appears at a window, and the guests begin to turn on each other.', ['ghost', 'window', 'apparition', 'fear', 'tension'], 'Hallway'),
    beat(3000, 'The vat of acid', 'In the cellar, a vat of acid waits under a loose grating.', ['cellar', 'acid', 'vat', 'danger'], 'Cellar'),
    trivia(3760, 'The picture was shot quickly on a low budget, and the house set was dressed to look far older than it was.', ['budget', 'set', 'production', 'schedule']),
    beat(4200, 'The reveal', 'The haunting was staged — the plan was to frighten Annabelle to death and inherit her fortune.', ['reveal', 'plan', 'inheritance', 'twist'], 'Drawing room'),
  ],
});

const CARNIVAL_OF_SOULS = film({
  slug: 'carnival-of-souls',
  name: 'Carnival of Souls',
  year: 1962,
  synopsis:
    'A woman walks out of a river after a drag race and takes a job as a church organist in a new town, where a pale man follows her and an abandoned pavilion pulls at her. A $33,000 regional horror film that became a midnight-movie staple.',
  durationSeconds: 4980,
  genres: ['Horror', 'Mystery', 'Classic'],
  stream: 'https://archive.org/download/CarnivalofSouls/CarnivalOfSouls.mp4',
  accent: '#3f4f5f',
  license: 'Public domain (US) — Herts-Lion International',
  featured: true,
  timeline: [
    beat(80, 'The drag race', 'Three young women are challenged to a race; the car goes off a bridge into the river.', ['opening', 'drag race', 'bridge', 'crash', 'car'], 'Bridge'),
    character(200, 'Mary Henry', 'Mary Henry — the organist who survives the crash and cannot remember how.', ['mary', 'henry', 'organist', 'survivor', 'heroine'], { endTs: 4980 }),
    trivia(400, 'Carnival of Souls was made for about $33,000 by a five-person crew, shooting in Lawrence, Kansas, and Salt Lake City.', ['budget', 'production', 'crew', 'kansas', 'regional']),
    beat(700, 'The new job', 'Mary drives to a new town and takes the organist post at a church, politely refusing the minister’s concern.', ['job', 'church', 'organ', 'new town', 'minister'], 'Church'),
    character(1180, 'The Man', 'The Man — a pale, gaunt figure who appears wherever Mary goes, and never speaks.', ['the man', 'pale man', 'stalker', 'ghost', 'figure'], { endTs: 4980 }),
    glossary(1550, 'Organ', 'The pipe organ Mary plays — sacred music that she turns, in one scene, into something wild.', ['organ', 'music', 'instrument', 'term']),
    trivia(1850, 'The abandoned Salt Lake City pavilion, with its crumbling ballroom, gave the film its most famous images.', ['pavilion', 'location', 'salt lake city', 'architecture']),
    beat(2350, 'The pavilion', 'Mary is drawn to the shuttered lakeside pavilion and sees figures moving inside.', ['pavilion', 'lake', 'compulsion', 'figures', 'abandoned'], 'Lakeside pavilion'),
    beat(2980, 'The invisible woman', 'For a stretch of the day, Mary becomes inaudible and unseen — shop assistants and strangers look straight through her.', ['invisible', 'unseen', 'isolation', 'supernatural'], 'Department store'),
    trivia(3560, 'The film later played as a midnight movie for years and is often cited as an influence on Night of the Living Dead.', ['influence', 'midnight movie', 'legacy', 'romero']),
    beat(4300, 'The dance', 'In the pavilion, the dead waltz in formal dress while Mary watches from the floor.', ['dance', 'waltz', 'ghouls', 'ballroom', 'dead'], 'Pavilion ballroom'),
    beat(4820, 'The beach', 'Her footprints lead down to the water’s edge and stop. The search party finds her body in the river.', ['ending', 'beach', 'footprints', 'body', 'river'], 'River bank'),
  ],
});

const LITTLE_SHOP = film({
  slug: 'little-shop-of-horrors',
  name: 'The Little Shop of Horrors',
  year: 1960,
  synopsis:
    'A hapless florist’s assistant grows a plant that talks, demands blood, and starts eating the customers. Roger Corman shot it in two days and a night, and it became a musical and a cult favourite.',
  durationSeconds: 4289,
  genres: ['Comedy', 'Horror', 'Classic'],
  stream: 'https://archive.org/download/TheLittleShopOfHorrors1960_765/TheLittleShopOfHorrors1960.mp4',
  accent: '#4f7a4a',
  license: 'Public domain (US) — Filmgroup',
  featured: false,
  timeline: [
    beat(100, 'Skid Row', 'Mushnick’s failing flower shop on Skid Row, where Seymour works for almost nothing.', ['opening', 'skid row', 'flower shop', 'florist', 'mushnick'], 'Mushnick’s shop'),
    character(170, 'Seymour Krelboyne', 'Seymour Krelboyne — the shop’s nervous assistant and the plant’s keeper.', ['seymour', 'krelboyne', 'assistant', 'protagonist', 'florist'], { endTs: 4200 }),
    character(330, 'Audrey Fulquard', 'Audrey Fulquard — Seymour’s co-worker, the object of his hopeless affection.', ['audrey', 'fulquard', 'coworker', 'love interest'], { endTs: 4200 }),
    trivia(520, 'Corman shot the film in two days and a night, reusing sets and props from his earlier A Bucket of Blood.', ['corman', 'budget', 'schedule', 'sets', 'production']),
    beat(820, 'The strange plant', 'Seymour shows Mushnick a hybrid plant he bred himself. He names it Audrey Jr.', ['plant', 'audrey jr', 'hybrid', 'discovery', 'shop'], 'Shop window'),
    character(940, 'Audrey Jr.', 'Audrey Jr. — the plant, which talks, demands food, and grows.', ['audrey jr', 'plant', 'monster', 'voice'], { endTs: 4289 }),
    glossary(1230, 'Audrey II', 'In the 1982 stage musical the plant is called Audrey II. The 1960 film’s plant is Audrey Jr., named for Audrey Fulquard.', ['audrey ii', 'musical', 'difference', 'term']),
    trivia(1420, 'Jonathan Haze and Jackie Joseph played Seymour and Audrey; the cast is filled with Corman regulars.', ['casting', 'haze', 'joseph', 'corman']),
    beat(1700, 'Feed me', 'The plant faints from hunger. Seymour feeds it blood from his finger, then something larger.', ['feeding', 'blood', 'hunger', 'demand'], 'Back room'),
    character(2180, 'Gravis Mushnick', 'Gravis Mushnick — the shop owner, dying of a toothache and convinced he is being swindled.', ['mushnick', 'owner', 'toothache', 'boss'], { endTs: 4200 }),
    trivia(2620, 'The dentist scene, with a very young Jack Nicholson as a masochistic patient, was largely improvised.', ['nicholson', 'dentist', 'cameo', 'improvisation']),
    beat(3400, 'Business booms', 'Crowds come to see the plant, and the shop’s fortunes turn while Seymour’s conscience does not.', ['customers', 'business', 'success', 'crowds'], 'Shop front'),
    beat(4050, 'The end', 'The plant is destroyed in the shop, and Seymour’s brief fame collapses with it.', ['ending', 'destruction', 'plant', 'fame'], 'Shop'),
  ],
});

const LAST_MAN = film({
  slug: 'last-man-on-earth',
  name: 'The Last Man on Earth',
  year: 1964,
  synopsis:
    'A scientist barricades his house every night against the plague victims who now hunt him, and spends his days clearing the streets. The first adaptation of Richard Matheson’s I Am Legend, with Vincent Price.',
  durationSeconds: 5190,
  genres: ['Sci-Fi', 'Horror', 'Classic'],
  stream: 'https://archive.org/download/TheLastManOnEarth_72/the_last_man_on_earth.mp4',
  accent: '#6a6a52',
  license: 'Public domain (US) — American International Pictures',
  featured: false,
  timeline: [
    beat(90, 'Routine', 'Dr Morgan seals the house at dusk: garlic at the windows, mirrors on the doors, a stake by the bed.', ['routine', 'barricade', 'garlic', 'mirrors', 'night'], 'Morgan’s house'),
    character(200, 'Dr Robert Morgan', 'Dr Robert Morgan — the last uninfected man in the city, and the film’s exhausted survivor.', ['morgan', 'robert', 'scientist', 'survivor', 'vincent price'], { endTs: 5190 }),
    trivia(420, 'This was the first adaptation of Richard Matheson’s I Am Legend; Matheson co-wrote the screenplay under a pseudonym.', ['adaptation', 'matheson', 'i am legend', 'screenplay']),
    beat(800, 'The plague', 'Flashback: a dust-borne plague sweeps the world, turning the dead into vampire-like creatures.', ['plague', 'flashback', 'disease', 'infection', 'outbreak'], 'Flashback, city'),
    character(1120, 'Ruth Collins', 'Ruth Collins — a woman Morgan finds in daylight, who is not what she appears to be.', ['ruth', 'collins', 'woman', 'survivor', 'infected'], { endTs: 5000 }),
    trivia(1420, 'The film was shot in Rome at Cinecittà with an Italian crew, which is why its streets look nothing like American suburbs.', ['location', 'rome', 'cinecitta', 'production']),
    beat(1800, 'The daily sweep', 'By day Morgan drives the empty streets, drags bodies from doorways and burns them in a pit.', ['day', 'driving', 'bodies', 'burning', 'clearing'], 'City streets'),
    glossary(2380, 'Vampirism', 'The film’s plague behaves like folklore vampirism: the infected avoid sunlight, fear mirrors and garlic, and need blood.', ['vampirism', 'plague', 'folklore', 'term']),
    beat(3000, 'Ruth appears', 'A woman walks in daylight. Morgan takes her in, suspicious and desperate for company.', ['ruth', 'daylight', 'company', 'suspicion'], 'Morgan’s house'),
    trivia(3800, 'Vincent Price named this among the films he was proudest of, for its grim, quiet tone.', ['price', 'actor', 'career', 'tone']),
    beat(4200, 'The betrayal', 'Ruth’s people come for her. Morgan learns the infected have begun to rebuild a society — one that has no place for him.', ['betrayal', 'society', 'infected', 'new order'], 'Street at night'),
    beat(4820, 'The church', 'Morgan is speared in a church and dies among the new people, the last of the old world.', ['ending', 'church', 'death', 'spear', 'new world'], 'Church'),
  ],
});

const PLAN_9 = film({
  slug: 'plan-9',
  name: 'Plan 9 from Outer Space',
  year: 1957,
  synopsis:
    'Aliens resurrect the dead in a California cemetery to stop humanity from destroying the universe. Ed Wood’s legendary production, with Bela Lugosi’s last footage, toy flying saucers and hubcaps on strings.',
  durationSeconds: 4824,
  genres: ['Sci-Fi', 'Horror', 'Cult'],
  stream: 'https://archive.org/download/774-plan-9-from-outer-space/774-Plan9FromOuterSpace.mp4',
  accent: '#59607a',
  license: 'Public domain (US) — Distributors Corporation of America',
  featured: false,
  timeline: [
    beat(60, 'Criswell’s warning', 'The psychic Criswell addresses the audience directly and promises the film will show thefuture.', ['opening', 'narrator', 'criswell', 'warning', 'future'], 'Studio set'),
    character(160, 'The Ruler', 'The Ruler — the alien leader who orders the resurrection of Earth’s dead.', ['ruler', 'alien', 'leader', 'villain'], { endTs: 4800 }),
    trivia(340, 'Plan 9 is routinely called the worst film ever made. It was shot in about five days on a tiny budget.', ['worst film', 'budget', 'production', 'reputation']),
    beat(620, 'The cemetery', 'A woman is killed in a cemetery and rises from her grave; a cardboard saucer wobbles overhead.', ['cemetery', 'grave', 'saucer', 'resurrection', 'killing'], 'Cemetery'),
    character(980, 'Eros', 'Eros — the alien second-in-command who does most of the talking.', ['eros', 'alien', 'commander', 'henchman'], { endTs: 4700 }),
    beat(1250, 'Plan 9', 'The aliens explain their plan: raise the dead as an army, because humanity will not listen.', ['plan 9', 'plan', 'explanation', 'army', 'dead'], 'Saucer interior'),
    glossary(1560, 'Ed Wood', 'The director, famous for stock footage, borrowed props and unshakeable optimism. Plan 9 was his passion project.', ['ed wood', 'director', 'term', 'cult']),
    trivia(1920, 'The flying saucers were toy models hung on visible strings, and hubcaps stood in for ships in some shots.', ['saucer', 'effects', 'props', 'strings', 'low budget']),
    beat(2400, 'The military', 'Generals and police argue in offices while the dead walk outside and the saucers hover.', ['military', 'police', 'generals', 'offices'], 'Military office'),
    character(3000, 'Jeff Trent', 'Jeff Trent — the airline pilot who keeps seeing saucers and cannot get anyone to believe him.', ['jeff', 'trent', 'pilot', 'witness'], { endTs: 4700 }),
    trivia(3600, 'Bela Lugosi died early in production; his remaining scenes were shot with Wood’s chiropractor holding a cape over his face.', ['lugosi', 'death', 'double', 'production', 'chiropractor']),
    beat(4200, 'The spaceship', 'The aliens’ ship is destroyed on the ground and the dead collapse where they stand.', ['climax', 'spaceship', 'destruction', 'collapse'], 'Saucer landing site'),
    beat(4550, 'Criswell returns', 'The narrator steps back in front of the camera to close the story with a warning about the future.', ['ending', 'narrator', 'criswell', 'warning'], 'Studio set'),
  ],
});

const CALIGARI = film({
  slug: 'caligari',
  name: 'The Cabinet of Dr. Caligari',
  year: 1920,
  synopsis:
    'A fairground showman exhibits a somnambulist who can be commanded to kill. Painted sets lean at impossible angles, and the film that defined German Expressionism turns out to be about the story’s teller.',
  durationSeconds: 3061,
  genres: ['Horror', 'Mystery', 'Silent', 'Classic'],
  stream: 'https://archive.org/download/DasKabinettdesDoktorCaligariTheCabinetofDrCaligari/The_Cabinet_of_Dr._Caligari_512kb.mp4',
  accent: '#6d6a8a',
  license: 'Public domain (US) — Decla-Bioscop',
  featured: true,
  timeline: [
    beat(90, 'Holstenwall', 'A small German town prepares for its fair while a killer stalks its streets.', ['opening', 'town', 'fair', 'murders', 'holstenwall'], 'Holstenwall'),
    character(160, 'Dr. Caligari', 'Dr. Caligari — the showman with the somnambulist, and the film’s controlling intelligence.', ['caligari', 'showman', 'doctor', 'villain'], { endTs: 2950 }),
    character(320, 'Cesare', 'Cesare — the somnambulist who has slept for twenty-three years and wakes only to obey.', ['cesare', 'somnambulist', 'sleepwalker', 'assassin'], { endTs: 2950 }),
    trivia(520, 'The sets were painted canvases with forced perspective and shadows painted on the walls, an attempt to make the world look like a mind.', ['expressionism', 'sets', 'design', 'shadow', 'production']),
    beat(720, 'The booth', 'At the fair, Caligari opens his booth and presents Cesare, who wakes on command.', ['booth', 'fairground', 'presentation', 'wake'], 'Fairground booth'),
    glossary(960, 'German Expressionism', 'A movement in art and film that distorts sets, light and performance to show subjective inner states rather than realistic surfaces.', ['expressionism', 'movement', 'term', 'style']),
    beat(1200, 'The murders', 'A town clerk is killed in his bed. Then a student is murdered after asking Cesare how long he has to live.', ['murder', 'bedroom', 'student', 'prediction', 'killing'], 'Town houses'),
    trivia(1520, 'The framing story, set in an asylum, was reportedly added late to soften the film’s meaning for audiences.', ['ending', 'frame story', 'asylum', 'production']),
    beat(1900, 'Jane abducted', 'Cesare carries Jane from her window across the rooftops before he collapses.', ['abduction', 'jane', 'window', 'rooftops', 'chase'], 'Rooftops'),
    beat(2400, 'The asylum', 'Francis follows Caligari to an asylum and finds he is its director, treating the somnambulist as a patient.', ['asylum', 'director', 'investigation', 'reveal'], 'Asylum'),
    trivia(2760, 'To save lighting costs, the sets had shadows painted onto them, and actors were directed to move in exaggerated, jerky ways.', ['lighting', 'shadows', 'acting', 'budget']),
    beat(2900, 'The twist', 'Francis finishes his story in the asylum garden — and the film reveals that he is a patient, and Caligari his doctor.', ['twist', 'ending', 'asylum', 'patient', 'unreliable narrator'], 'Asylum garden'),
  ],
});

module.exports = [SCARLET_STREET, HOUSE_ON_HAUNTED_HILL, CARNIVAL_OF_SOULS, LITTLE_SHOP, LAST_MAN, PLAN_9, CALIGARI];
