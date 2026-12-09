'use strict';

const { beat, trivia, character, glossary, variation, film } = require('./featureHelpers');

// Eight classics restored from public-domain prints. Streams point at archive.org
// copies that were probed for real runtime before being added.

const NOTLD = film({
  slug: 'night-of-the-living-dead',
  name: 'Night of the Living Dead',
  year: 1968,
  synopsis:
    'Seven strangers barricade themselves in a Pennsylvania farmhouse while the recently dead walk the countryside. George A. Romero’s debut invented the modern zombie film on a budget of $114,000.',
  durationSeconds: 5745,
  genres: ['Horror', 'Thriller', 'Classic'],
  stream: 'https://archive.org/download/NightOfTheLivingDead-MPEG/NightOfTheLivingDead.mp4',
  accent: '#8b1e1e',
  license: 'Public domain (US) — Image Ten',
  featured: true,
  timeline: [
    beat(95, 'Cemetery at dusk', 'Barbra and her brother Johnny visit their father’s grave. A pale man walks slowly between the headstones.', ['cemetery', 'graveyard', 'opening', 'brother', 'johnny'], 'Country cemetery'),
    character(120, 'Barbra', 'Barbra — a young woman who survives the first attack and reaches the farmhouse in shock.', ['barbra', 'survivor', 'sister', 'young woman'], { endTs: 5745 }),
    character(300, 'Ben', 'Ben — the capable stranger who takes charge of the farmhouse and boards up the windows.', ['ben', 'protagonist', 'leader', 'stranger'], { endTs: 5700 }),
    beat(420, 'The farmhouse', 'Barbra finds a corpse at the top of the stairs and flees into the yard, where Ben pulls up in a truck.', ['farmhouse', 'house', 'corpse', 'stairs', 'truck'], 'Farmhouse interior'),
    trivia(700, 'Romero shot the film on 16mm around Evans City, Pennsylvania, with a budget of about $114,000 put up by a group of local investors.', ['budget', 'production', '16mm', 'pennsylvania', 'independent']),
    character(1100, 'Harry Cooper', 'Harry Cooper — an argumentative family man who wants everyone in the cellar instead of defending the house.', ['harry', 'cooper', 'cellar', 'father', 'argument'], { endTs: 5000 }),
    beat(1450, 'Boarding the windows', 'Ben tears boards off the porch and nails them across every window and door while the others argue.', ['boards', 'windows', 'barricade', 'nails', 'defence'], 'Farmhouse ground floor'),
    glossary(1700, 'Ghoul', 'The word used in the film for the walking dead. “Zombie” is never spoken — the creatures are ghouls, and they eat human flesh.', ['ghoul', 'zombie', 'undead', 'monster', 'term']),
    beat(2400, 'Radio reports', 'A crackling radio and a television set deliver fragments of news: the dead are rising, and no one knows why.', ['radio', 'television', 'news', 'reports', 'broadcast'], 'Farmhouse living room'),
    trivia(3300, 'The distributor released prints without a copyright notice, which under the law of the time placed the film in the public domain in the United States.', ['copyright', 'public domain', 'distribution', 'release']),
    beat(3700, 'The siege', 'Hundreds of ghouls press against the house. Ben sets a chair alight and throws it from the porch.', ['siege', 'horde', 'attack', 'fire', 'molotov'], 'Farmhouse porch'),
    trivia(4300, 'Duane Jones, a stage actor, was cast as Ben and rewrote his dialogue — an explicit choice to play the role without the racial stereotyping the script implied.', ['casting', 'duane jones', 'ben', 'actor']),
    beat(5200, 'Morning', 'A posse arrives with dogs and hooks and clears the farmhouse. Ben steps out to meet them and is shot.', ['morning', 'posse', 'ending', 'shot', 'sheriff'], 'Farmhouse yard'),
    trivia(5650, 'The closing stills show Ben’s body thrown on a bonfire with meat hooks, over which the credits roll.', ['ending', 'credits', 'bonfire', 'finale']),
  ],
});

const NOSFERATU = film({
  slug: 'nosferatu',
  name: 'Nosferatu',
  year: 1922,
  synopsis:
    'An estate agent travels to a Carpathian castle and brings a plague back to his home town. F. W. Murnau’s silent vampire film, made without permission from Bram Stoker’s estate.',
  durationSeconds: 5514,
  genres: ['Horror', 'Silent', 'Classic'],
  stream: 'https://archive.org/download/Nosferatu1922/Nosferatu.mp4',
  accent: '#5b6b7f',
  license: 'Public domain (US) — Prana Film',
  featured: true,
  timeline: [
    beat(180, 'Wisborg', 'Thomas Hutter says goodbye to his wife Ellen in the garden before a business trip to the Carpathians.', ['wisborg', 'garden', 'ellen', 'goodbye', 'home'], 'Wisborg garden'),
    character(260, 'Thomas Hutter', 'Thomas Hutter — a young estate agent sent to close a property sale with a reclusive count.', ['hutter', 'thomas', 'estate agent', 'clerk', 'protagonist'], { endTs: 5000 }),
    beat(620, 'The Carpathians', 'At an inn the locals cross themselves and refuse to drive him further. He continues on foot as night falls.', ['inn', 'villagers', 'coach', 'mountains', 'journey'], 'Carpathian inn'),
    trivia(1050, 'Murnau adapted Dracula without permission and changed the names. A court ordered every print destroyed in 1925; the film survives because copies had already circulated.', ['adaptation', 'dracula', 'lawsuit', 'copyright', 'production']),
    character(1300, 'Count Orlok', 'Count Orlok — the rat-faced vampire who buys the empty house across from Hutter’s, and casts no reflection.', ['orlok', 'vampire', 'count', 'nosferatu', 'villain'], { endTs: 5514 }),
    beat(1950, 'The castle', 'Orlok greets Hutter at midnight. Hutter cuts his thumb at dinner and the count reaches for it.', ['castle', 'dinner', 'thumb', 'blood', 'mirror'], 'Orlok’s castle'),
    glossary(2350, 'Nosferatu', 'From the Romanian “nesuferit”, meaning insufferable or unclean — an old name for a vampire, chosen to avoid the Dracula copyright.', ['nosferatu', 'term', 'romanian', 'vampire', 'name']),
    beat(2900, 'The book of the vampire', 'Hutter finds an old volume describing the vampire: it sleeps in unholy earth, hates sunlight, and feeds on blood.', ['book', 'volume', 'legend', 'sunlight', 'blood'], 'Castle chamber'),
    beat(3400, 'The Demeter', 'The ship drifts into Wisborg harbour with its crew dead and its hold full of rats and coffins.', ['ship', 'demeter', 'harbour', 'rats', 'plague'], 'Wisborg harbour'),
    trivia(3900, 'Murnau shot exteriors in the High Tatras and on the Baltic coast, and used a puppet for the vampire bat plus stop-motion for the coach.', ['locations', 'slovakia', 'baltic', 'puppet', 'stop motion']),
    character(4400, 'Ellen Hutter', 'Ellen — Hutter’s wife, who reads that only a woman’s willing sacrifice can keep the vampire until sunrise.', ['ellen', 'wife', 'heroine', 'sacrifice'], { endTs: 5514 }),
    trivia(5000, 'Orlok’s shadow climbing the staircase is one of the earliest and most quoted monster shadows in cinema.', ['shadow', 'staircase', 'image', 'iconic']),
    beat(5380, 'Sunrise', 'Ellen holds Orlok until the first cockcrow. He fades to nothing in the light, and she dies beside him.', ['sunrise', 'cockcrow', 'ending', 'death', 'light'], 'Ellen’s bedroom'),
  ],
});

const METROPOLIS = film({
  slug: 'metropolis',
  name: 'Metropolis',
  year: 1927,
  synopsis:
    'In a future city split between a pleasure garden above and machine halls below, the son of the ruling industrialist falls for the worker who preaches a coming mediator. Fritz Lang’s expressionist epic, restored in 2010.',
  durationSeconds: 7118,
  genres: ['Sci-Fi', 'Drama', 'Silent', 'Classic'],
  stream: 'https://archive.org/download/Metropolis1927EnglishVersion/Metropolis_1927_English_Version.mp4',
  accent: '#c8a24a',
  license: 'Public domain (US) — UFA',
  featured: true,
  timeline: [
    beat(200, 'Shift change', 'Workers walk in lockstep into the elevators of the machine hall while the sons of the city play in the gardens above.', ['shift', 'workers', 'elevator', 'machine hall', 'opening'], 'Machine hall'),
    character(420, 'Freder', 'Freder — the industrialist’s son, who leaves the pleasure gardens after seeing a worker collapse.', ['freder', 'son', 'protagonist', 'rich', 'fredersen'], { endTs: 7000 }),
    trivia(700, 'Metropolis was the most expensive silent film of its era, costing roughly five million Reichsmark and employing tens of thousands of extras.', ['budget', 'production', 'cost', 'extras', 'ufa']),
    beat(950, 'The machine hall', 'Gauges rise like a clock face and a worker faints at his post; Freder takes his place.', ['machine', 'worker', 'collapse', 'gauges', 'moloch'], 'Machine hall'),
    character(1450, 'Maria', 'Maria — the worker’s daughter who tells the children in the catacombs that a mediator will come.', ['maria', 'worker', 'heroine', 'preacher', 'mediator'], { endTs: 6600 }),
    beat(2100, 'Rotwang’s laboratory', 'Rotwang shows Freder the Machine-Man, a silver figure built to replace human labour.', ['rotwang', 'laboratory', 'machine man', 'robot', 'invention'], 'Rotwang’s house'),
    trivia(2600, 'Brigitte Helm played both Maria and the Machine-Man; the robot costume was rigid, heavy and took hours to put on.', ['brigitte helm', 'actor', 'costume', 'robot', 'double role']),
    beat(3000, 'The Moloch machine', 'Freder hallucinates the machinery as a furnace with a mouth, feeding workers into it.', ['hallucination', 'furnace', 'moloch', 'vision', 'horror'], 'Machine hall'),
    character(3550, 'Rotwang', 'Rotwang — the inventor with a mechanical hand, who hates Joh Fredersen and builds the false Maria.', ['rotwang', 'inventor', 'mechanical hand', 'villain'], { endTs: 6500 }),
    trivia(4100, 'The 2010 restoration added around 25 minutes recovered from a 16mm print found in Buenos Aires.', ['restoration', 'lost footage', 'buenos aires', 'archive']),
    beat(4600, 'The flood', 'The false Maria whips the workers into destroying the machines. The pumps fail and the lower city floods.', ['flood', 'false maria', 'riot', 'machines', 'children'], 'Catacombs and lower city'),
    glossary(5000, 'Mediator', 'The figure Maria promises — someone who will stand between the head (the rulers) and the hands (the workers).', ['mediator', 'term', 'head', 'hands', 'heart']),
    variation(6400, 'Choose the closing line on the cathedral steps', ['ending', 'coda', 'quote', 'heart', 'theme'], [
      { id: 'a', label: 'Head and hands need a heart', text: 'Between the head and the hands must be the heart.', description: 'The line the film closes on.' },
      { id: 'b', label: 'The heart is the mediator', text: 'The heart must mediate between the brain and the hand.', description: 'Slightly plainer, closer to the intertitles.' },
    ]),
    beat(6980, 'The cathedral steps', 'Grot takes Freder’s hand; Freder takes his father’s. The mediator stands between them.', ['cathedral', 'steps', 'handshake', 'ending', 'reconciliation'], 'Cathedral square'),
  ],
});

const GENERAL = film({
  slug: 'the-general',
  name: 'The General',
  year: 1926,
  synopsis:
    'A Southern railway engineer chases his stolen locomotive — and the woman he loves — through enemy lines during the Civil War. Buster Keaton’s favourite of his own films, and a masterclass in real stunts.',
  durationSeconds: 4724,
  genres: ['Comedy', 'Action', 'Silent', 'Classic'],
  stream: 'https://archive.org/download/The_General_Buster_Keaton/The_General.mp4',
  accent: '#8d7a5c',
  license: 'Public domain (US) — United Artists',
  featured: true,
  timeline: [
    beat(110, 'Two loves', 'Johnnie Gray drives his locomotive and courts Annabelle Lee, whose family expects a soldier.', ['opening', 'locomotive', 'engine', 'courtship', 'train'], 'Marietta, Georgia'),
    character(200, 'Johnnie Gray', 'Johnnie Gray — the engineer of the General, rejected by the army for being more useful at the throttle.', ['johnnie', 'buster keaton', 'engineer', 'protagonist', 'conductor'], { endTs: 4700 }),
    trivia(380, 'Keaton based the film on the 1862 Great Locomotive Chase, and considered it the best picture he made.', ['civil war', 'history', 'keaton', 'production']),
    beat(760, 'Rejected', 'Annabelle refuses to speak to him because he did not enlist; the recruiting office turned him down.', ['rejection', 'enlist', 'annabelle', 'recruiting'], 'Recruiting office'),
    character(900, 'Annabelle Lee', 'Annabelle Lee — Johnnie’s sweetheart, who ends up aboard the stolen train.', ['annabelle', 'girlfriend', 'heroine', 'passenger'], { endTs: 4600 }),
    beat(1350, 'The General is stolen', 'Union spies detach the General at a stop and drive it north with Annabelle trapped aboard.', ['theft', 'stolen', 'spies', 'union', 'abduction'], 'Big Shanty station'),
    trivia(1750, 'The production used real locomotives and laid its own track. The climax drops a locomotive into a river — the most expensive single shot of the silent era.', ['stunt', 'locomotive', 'derailment', 'budget', 'practical effects']),
    beat(2300, 'The chase', 'Johnnie pursues in the Texas, single-handed: water towers, burning boxcars and a cannon on a flatbed.', ['chase', 'texas', 'water tower', 'cannon', 'pursuit'], 'Rail line, Tennessee'),
    glossary(2700, 'The Great Locomotive Chase', 'The April 1862 raid in which Union volunteers stole the General near Big Shanty, Georgia, and were pursued by the train’s own crew.', ['history', 'raid', '1862', 'general', 'andrews']),
    beat(3200, 'Behind enemy lines', 'Johnnie overhears the spies’ plan, frees Annabelle, and steals the General back under cover of darkness.', ['spies', 'plan', 'rescue', 'night', 'escape'], 'Union camp'),
    trivia(3700, 'Keaton did nearly every stunt himself and broke his neck during a water-tower gag — the injury went undiagnosed for years.', ['stunt', 'injury', 'keaton', 'water tower']),
    beat(4300, 'Recapture', 'The General races home ahead of the Union attack. Johnnie warns the line and the bridge holds.', ['recapture', 'return', 'bridge', 'warning', 'climax'], 'Rock River bridge'),
    beat(4560, 'The engineer, again', 'Johnnie is commissioned, and Annabelle finally sits on his lap at the throttle.', ['ending', 'commission', 'romance', 'engine', 'happy ending'], 'Marietta engine shed'),
  ],
});

const SHERLOCK_JR = film({
  slug: 'sherlock-jr',
  name: 'Sherlock Jr.',
  year: 1924,
  synopsis:
    'A film projectionist dreams himself into the mystery he is screening, then has to solve it before the reel runs out. Forty-five minutes of Buster Keaton’s most inventive gags.',
  durationSeconds: 2685,
  genres: ['Comedy', 'Mystery', 'Silent', 'Classic'],
  stream: 'https://archive.org/download/sherlock-jr.-1924/Sherlock%20Jr.1924.mp4',
  accent: '#7c6f98',
  license: 'Public domain (US) — Metro Pictures',
  featured: false,
  timeline: [
    beat(90, 'The projectionist', 'A daydreaming projectionist sweeps out a small cinema, reading detective stories between reels.', ['opening', 'cinema', 'projectionist', 'dreamer', 'theatre'], 'Picture house'),
    character(130, 'The Boy', 'The Boy — the projectionist and aspiring detective, played by Buster Keaton.', ['boy', 'buster keaton', 'projectionist', 'protagonist', 'detective'], { endTs: 2650 }),
    trivia(300, 'Keaton broke his neck during this production — a water-tower spout knocked him to the ground — and did not find out for years.', ['stunt', 'injury', 'keaton', 'production']),
    beat(700, 'Into the movie', 'Asleep in the booth, he walks into the screen. The set cuts around him: a garden, a street, a cliff, a desert.', ['dream', 'screen', 'transition', 'surreal', 'set change'], 'Inside the film'),
    character(930, 'The Girl', 'The Girl — the cinema owner’s daughter, whose stolen watch sets the plot going.', ['girl', 'heroine', 'daughter', 'love interest'], { endTs: 2600 }),
    beat(1150, 'The train heist', 'Sherlock Jr. leaps onto a moving train and works his way along the roof toward the stolen pearls.', ['train', 'heist', 'roof', 'pearls', 'chase'], 'Moving train'),
    glossary(1300, 'Projectionist', 'The operator who runs the film projector — here both his job and the engine of the fantasy.', ['projectionist', 'cinema', 'projector', 'term']),
    trivia(1550, 'The into-the-screen trick used a measured platform, a boom and precise matching of the projection so Keaton appeared to step into the image.', ['special effects', 'in camera', 'trick', 'technique']),
    beat(1750, 'Billiards', 'In disguise, he plays a game with exploding balls and clears the table without understanding why.', ['billiards', 'pool', 'balls', 'comedy', 'disguise'], 'Billiard room'),
    beat(2050, 'The cliff and the motorcycle', 'He rides a motorcycle across a collapsing bridge and over a train, balanced on the handlebars.', ['motorcycle', 'cliff', 'jump', 'stunt', 'train'], 'Mountain road'),
    trivia(2320, 'The motorcycle jump used a dummy on wires; the empty bike carried on down the hill by itself.', ['stunt', 'motorcycle', 'dummy', 'wire']),
    beat(2560, 'The dream ends', 'He wakes in the booth and copies the film detective’s technique on his girlfriend — with mixed results.', ['ending', 'wake', 'booth', 'romance', 'comedy'], 'Projection booth'),
  ],
});

const HIS_GIRL_FRIDAY = film({
  slug: 'his-girl-friday',
  name: 'His Girl Friday',
  year: 1940,
  synopsis:
    'A newspaper editor will do anything to stop his star reporter — and ex-wife — from quitting to marry an insurance salesman. Howard Hawks’ screwball newsroom, famous for overlapping dialogue delivered at speed.',
  durationSeconds: 5505,
  genres: ['Comedy', 'Drama', 'Classic'],
  stream: 'https://archive.org/download/his_girl_friday/his_girl_friday.mp4',
  accent: '#b08d57',
  license: 'Public domain (US) — Columbia Pictures',
  featured: true,
  timeline: [
    beat(110, 'The newsroom', 'Presses run, phones ring, and the Morning Post newsroom is already at full volume.', ['newsroom', 'newspaper', 'opening', 'press', 'phones'], 'Morning Post newsroom'),
    character(220, 'Hildy Johnson', 'Hildy Johnson — the paper’s best reporter, arriving to resign and get married.', ['hildy', 'reporter', 'journalist', 'heroine', 'rosalind russell'], { endTs: 5400 }),
    character(300, 'Walter Burns', 'Walter Burns — the editor, Hildy’s ex-husband, and the film’s engine of manipulation.', ['walter', 'editor', 'ex husband', 'boss', 'cary grant'], { endTs: 5400 }),
    trivia(520, 'Hawks remade The Front Page (1931) and changed the reporter into a woman; the resulting sparring became the film’s signature.', ['remake', 'front page', 'casting', 'production', 'hawks']),
    beat(760, 'The announcement', 'Hildy introduces Bruce and her plan to leave for Albany. Walter offers lunch and starts scheming.', ['announcement', 'engagement', 'lunch', 'leaving', 'fiance'], 'Restaurant'),
    beat(1250, 'Earl Williams escapes', 'A condemned man escapes from the courthouse, and the story snaps Hildy back to the city desk.', ['escape', 'earl williams', 'courthouse', 'story', 'news'], 'Criminal courts building'),
    trivia(1650, 'The dialogue runs at roughly 240 words a minute, far faster than normal speech, with actors deliberately overlapping each other.', ['dialogue', 'overlap', 'speed', 'style', 'sound']),
    character(2000, 'Bruce Baldwin', 'Bruce Baldwin — the mild insurance salesman Hildy intends to marry.', ['bruce', 'fiance', 'insurance', 'husband'], { endTs: 5200 }),
    beat(2400, 'The press room', 'Reporters scheme for access while Walter keeps Hildy on the story with a mix of flattery and sabotage.', ['press room', 'reporters', 'scheming', 'access', 'manipulation'], 'Press room'),
    trivia(3000, 'The newsroom set was one of the largest built at Columbia, and the newsroom scenes were shot with several cameras running at once.', ['set', 'studio', 'cameras', 'columbia']),
    beat(3450, 'The jail interview', 'Hildy gets the exclusive interview with Earl Williams while the mayor’s people try to bury the story.', ['interview', 'jail', 'exclusive', 'mayor', 'corruption'], 'Jail cell'),
    beat(4800, 'The wedding that wasn’t', 'Walter arranges for Bruce to be arrested and the wedding to collapse. Hildy takes the story instead.', ['wedding', 'arrest', 'sabotage', 'ending', 'choice'], 'City room'),
    trivia(5350, 'Reporters typed on real machines throughout, and the typewriter bells and carriage returns became part of the soundtrack.', ['typewriter', 'sound', 'detail', 'newsroom']),
  ],
});

const CHARADE = film({
  slug: 'charade',
  name: 'Charade',
  year: 1963,
  synopsis:
    'A newly widowed woman in Paris is pursued by three men who want the quarter-million dollars her husband stole. Cary Grant and Audrey Hepburn in a thriller so light on its feet it is often called the best Hitchcock film Hitchcock never made.',
  durationSeconds: 6785,
  genres: ['Thriller', 'Mystery', 'Romance', 'Classic'],
  stream:
    'https://archive.org/download/charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie/Charade_READY.mp4',
  accent: '#c46b7a',
  license: 'Public domain (US) — Universal Pictures',
  featured: true,
  timeline: [
    beat(110, 'Paris, winter', 'Regina Lambert arrives at her apartment to find it emptied and her husband gone.', ['opening', 'paris', 'apartment', 'husband', 'winter'], 'Paris apartment'),
    character(210, 'Regina Lampert', 'Regina “Reggie” Lampert — the widow, sharp, funny and completely out of her depth.', ['regina', 'reggie', 'widow', 'heroine', 'audrey hepburn'], { endTs: 6700 }),
    character(390, 'Peter Joshua', 'Peter Joshua — charming, helpful, and not remotely who he says he is.', ['peter', 'joshua', 'cary grant', 'stranger', 'love interest'], { endTs: 6700 }),
    trivia(600, 'The film is routinely described as the best Hitchcock thriller Hitchcock never directed, thanks to its Paris locations and Mancini score.', ['hitchcock', 'comparison', 'score', 'mancini', 'production']),
    beat(900, 'The funeral', 'Three men watch the funeral from a distance: Tex, Herman and Leopold.', ['funeral', 'three men', 'villains', 'watching'], 'Cimetière de Passy'),
    beat(1500, 'The briefing', 'Bartholomew of the CIA explains that Reggie’s husband stole $250,000 during the war and never shared it.', ['cia', 'briefing', 'money', 'stolen', 'explanation'], 'CIA office, Paris'),
    trivia(1900, 'Cary Grant insisted the age gap be addressed on screen, and that Hepburn’s character be the one doing the pursuing.', ['casting', 'age gap', 'grant', 'hepburn']),
    beat(2400, 'The chase', 'Reggie is followed through a crowded market; Joshua appears just in time, again.', ['chase', 'market', 'followed', 'rescue', 'crowd'], 'Les Halles market'),
    glossary(3000, 'MacGuffin', 'The object everyone is chasing. Here it is the stolen money — the hunt matters, not the money itself.', ['macguffin', 'term', 'plot device', 'money']),
    beat(4400, 'The stamps', 'The fortune was converted into rare stamps and mailed to Reggie, which is why three men are watching her mail.', ['stamps', 'fortune', 'mail', 'collector', 'reveal'], 'Apartment'),
    trivia(5200, 'The final rooftop confrontation was shot on a Paris stage; Hepburn’s costumes were designed by Givenchy.', ['rooftop', 'set', 'givenchy', 'costume']),
    beat(6100, 'The rooftop', 'The double-cross collapses on the roof of a theatre; Joshua’s real identity is finally settled.', ['rooftop', 'climax', 'double cross', 'identity', 'theatre'], 'Théâtre du Gymnase'),
    variation(6500, 'Choose the subtitle for the final embrace', ['ending', 'subtitle', 'localization', 'romance'], [
      { id: 'a', label: 'French, as released', text: 'Voulez-vous m’épouser, chérie ?', description: 'The line plays in French on the Paris print.' },
      { id: 'b', label: 'English subtitle', text: 'Will you marry me, darling?', description: 'Localized subtitle for the English track.' },
    ], { kind: 'localization', defaultOptionId: 'a' }),
  ],
});

const DETOUR = film({
  slug: 'detour',
  name: 'Detour',
  year: 1945,
  synopsis:
    'A pianist hitchhiking to Los Angeles takes a ride he should have refused, and spends the rest of the film paying for it. Made in six days on Poverty Row, it is the purest of all film noirs.',
  durationSeconds: 4058,
  genres: ['Noir', 'Crime', 'Classic'],
  stream: 'https://archive.org/download/Detour/Detour.mp4',
  accent: '#6b7280',
  license: 'Public domain (US) — Producers Releasing Corporation',
  featured: true,
  timeline: [
    beat(80, 'A man walks into a diner', 'Al Roberts sits down in a roadside diner and begins to tell the story of how he got there.', ['opening', 'diner', 'narration', 'hitchhiker'], 'Roadside diner'),
    character(140, 'Al Roberts', 'Al Roberts — a nightclub pianist hitchhiking west to join his girlfriend, and the film’s unreliable narrator.', ['al', 'pianist', 'narrator', 'protagonist', 'hitchhiker'], { endTs: 4000 }),
    trivia(420, 'Detour was shot in about six days for Producers Releasing Corporation, one of the smallest studios in Hollywood.', ['budget', 'production', 'poverty row', 'prc', 'six days']),
    beat(700, 'The ride', 'Charles Haskell picks Al up and talks about a woman he picked up in New Orleans.', ['ride', 'haskell', 'car', 'conversation', 'lift'], 'Highway, Arizona'),
    character(820, 'Charles Haskell', 'Charles Haskell — the driver whose death forces Al to take his identity.', ['haskell', 'driver', 'death', 'identity'], { endTs: 1900 }),
    beat(1200, 'The death', 'Haskell dies of a heart attack at a rain-soaked switch. Al panics, hides the body and drives on in his car.', ['death', 'heart attack', 'body', 'rain', 'panic'], 'Highway at night'),
    beat(1600, 'Vera', 'A woman in a motel and then in a car recognizes the car and the man driving it.', ['motel', 'vera', 'stranger', 'recognition'], 'Arizona motel'),
    character(1700, 'Vera', 'Vera — brittle, sharp-tongued, and holding Al’s secret over his head.', ['vera', 'blackmailer', 'woman', 'femme fatale'], { endTs: 3900 }),
    trivia(2400, 'The film’s fatalism is total: Al tells the story from a place he cannot come back from, and the ending does not let him off.', ['fatalism', 'noir', 'ending', 'narration']),
    beat(2750, 'Blackmail', 'Vera threatens to call the police unless Al does what she wants, and the money keeps changing hands.', ['blackmail', 'threat', 'police', 'money'], 'Los Angeles apartment'),
    trivia(3400, 'A twenty-dollar bill passes between characters again and again, a small prop that carries the whole plot.', ['twenty dollars', 'prop', 'motif', 'detail']),
    beat(3850, 'Picked up again', 'Al is back on the road, thumb out, telling himself the same story over.', ['ending', 'road', 'loop', 'thumb', 'narration'], 'Highway'),
  ],
});

const DOA = film({
  slug: 'doa',
  name: 'D.O.A.',
  year: 1949,
  synopsis:
    'An accountant walks into a police station to report his own murder. He has days to live and no idea who poisoned him. Edmond O’Brien runs through San Francisco in one of the great noir premises.',
  durationSeconds: 4990,
  genres: ['Noir', 'Mystery', 'Classic'],
  stream: 'https://archive.org/download/thoseguysontheradio_gmail_Doa/doa_1949.mp4',
  accent: '#7f5d4b',
  license: 'Public domain (US) — United Artists',
  featured: false,
  timeline: [
    beat(70, 'Police headquarters', 'Frank Bigelow walks into a homicide detail and tells the desk sergeant he wants to report a murder: his own.', ['opening', 'police', 'murder', 'confession'], 'Police station'),
    character(150, 'Frank Bigelow', 'Frank Bigelow — a small-town accountant who has been given a slow-acting poison and has days to find the man who did it.', ['frank', 'bigelow', 'accountant', 'protagonist', 'doomed'], { endTs: 4900 }),
    trivia(330, 'The opening — a man reporting his own murder — is one of the most quoted hooks in film noir.', ['opening', 'hook', 'screenplay', 'noir']),
    beat(520, 'The diagnosis', 'Doctors tell Bigelow he has been given a luminous toxin. There is no antidote and no time.', ['diagnosis', 'doctor', 'poison', 'toxin', 'news'], 'Hospital'),
    glossary(700, 'Luminous toxin', 'The invented poison of the film: it glows under the right light, has no cure, and gives the plot its countdown.', ['toxin', 'poison', 'term', 'invented']),
    beat(950, 'The week before', 'Flashback: Bigelow leaves his fiancée for a convention in San Francisco, where a stranger swaps his drink.', ['flashback', 'convention', 'san francisco', 'drink', 'bar'], 'San Francisco hotel bar'),
    beat(1500, 'The jazz club', 'Bigelow works the bars and the clubs, chasing a name through the city’s night life.', ['jazz', 'club', 'bars', 'night', 'chase'], 'Nightclub'),
    character(1650, 'Paula Gibson', 'Paula Gibson — the woman at the club who becomes Bigelow’s last ally.', ['paula', 'ally', 'woman', 'club'], { endTs: 4700 }),
    beat(2200, 'The ledger', 'The murder turns on a stolen IOU and a deal in industrial iridium; Bigelow’s signature was forged on the paperwork.', ['ledger', 'iou', 'iridium', 'forgery', 'deal'], 'Office'),
    trivia(2800, 'Edmond O’Brien plays the whole film at a sprint — the performance is the engine of the picture.', ['o brien', 'performance', 'actor', 'pace']),
    beat(3300, 'The killer', 'Bigelow finds the man who slipped him the poison and gets the confession, too late to matter.', ['killer', 'confession', 'reveal', 'too late'], 'Apartment'),
    beat(4600, 'Time runs out', 'Bigelow collapses on the stairs of the station and dies among the people he came to tell.', ['ending', 'collapse', 'death', 'stairs'], 'Police station'),
    trivia(4870, 'The film was remade in 1988, but the 1949 original remains the reference point for the “doomed investigator” noir.', ['remake', 'legacy', 'influence']),
  ],
});

module.exports = [NOTLD, NOSFERATU, METROPOLIS, GENERAL, SHERLOCK_JR, HIS_GIRL_FRIDAY, CHARADE, DETOUR, DOA];
