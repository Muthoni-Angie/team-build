// The Plot Twist Engine — pure chaos, no API needed

export type Genre = "wildcard" | "horror" | "romance" | "scifi" | "fantasy";

export const GENRES: { id: Genre; label: string; emoji: string; description: string }[] = [
  { id: "wildcard", label: "Wild Card", emoji: "🎲", description: "Anything goes. Maximum chaos." },
  { id: "horror", label: "Horror", emoji: "👻", description: "Creepy twists, dark turns, things that go bump." },
  { id: "romance", label: "Romance", emoji: "💕", description: "Love triangles, dramatic confessions, heartbreak." },
  { id: "scifi", label: "Sci-Fi", emoji: "🚀", description: "Time warps, alien encounters, tech gone wrong." },
  { id: "fantasy", label: "Fantasy", emoji: "🧙", description: "Magic, prophecies, mythical creatures." },
];

type TwistData = {
  openers: string[];
  middles: string[];
  endings: string[];
  escalations: string[];
  escalationEvents: string[];
};

const wildcardTwists: TwistData = {
  openers: [
    "But PLOT TWIST —",
    "Little did they know,",
    "Suddenly, without warning,",
    "In a shocking turn of events,",
    "Just when things seemed normal,",
    "But here's the thing nobody expected:",
    "AND THEN OUT OF NOWHERE,",
    "What nobody realized was that",
    "In a twist that defied all logic,",
    "HOLD ON. WAIT. Because",
    "Everything changed when",
    "But the universe had other plans —",
    "Record scratch. Freeze frame. Yep,",
    "The ground literally shook because",
    "Against all odds and reason,",
  ],
  middles: [
    "the main character was actually a time-traveling ghost",
    "the entire town turned out to be inside a snow globe",
    "a portal to a dimension made entirely of cheese opened up",
    "everyone's pets learned to speak fluent French",
    "gravity decided to take a coffee break",
    "it was all being narrated by a very confused penguin",
    "a rogue AI fell in love with a toaster",
    "the moon revealed it had been a disco ball all along",
    "every mirror in the world started showing the future",
    "dinosaurs came back, but they were tiny and wore hats",
    "the ocean turned into lemonade (sparkling, obviously)",
    "a secret society of librarians activated their ancient spell",
    "the villain turned out to be three raccoons in a trenchcoat",
    "everyone's shadows started living independent lives",
    "the protagonist discovered they could only speak in song lyrics",
    "a black hole opened up but it only sucked in bad vibes",
    "the narrator broke the fourth wall and walked into the story",
    "aliens landed, but they just wanted to open a bakery",
    "every clock in the world started running backwards",
    "the weather started responding to people's emotions",
    "a mysterious fog rolled in that made everyone tell the truth",
    "the laws of physics got replaced by the rules of a board game",
    "an ancient prophecy written on a pizza box came true",
    "the characters realized they were in a story being written right now",
    "a dragon showed up but it was having an existential crisis",
  ],
  endings: [
    "and nothing would ever be the same again.",
    "which, honestly, explained everything.",
    "and chaos was just getting started.",
    "but that was only the beginning of the madness.",
    "and frankly, everyone was too stunned to react.",
    "— yes, really. I'm not making this up.",
    "and the chaos meter just broke.",
    "which raised more questions than it answered.",
    "and the plot officially went off the rails.",
    "but somehow, it all made perfect sense.",
    "and everyone just had to roll with it.",
    "leaving absolutely no one prepared for what came next.",
    "and things were about to get even weirder.",
    "which was, surprisingly, the least weird thing that day.",
    "and at this point, anything was possible.",
  ],
  escalations: [
    "Meanwhile, ",
    "To make matters worse, ",
    "As if that weren't enough, ",
    "On top of all that, ",
    "Adding fuel to the fire, ",
    "Because the universe loves chaos, ",
    "Just to spice things up even more, ",
  ],
  escalationEvents: [
    "a second sun appeared in the sky",
    "everyone's phones started texting their deepest secrets to random contacts",
    "the local squirrels formed a union and went on strike",
    "the internet became sentient and started roasting everyone",
    "a marching band appeared from nowhere playing dramatic music",
    "reality itself started buffering like a bad video stream",
    "the floor became lava (not metaphorically this time)",
    "a narrator's voice echoed from the sky questioning all their choices",
    "time started moving at different speeds for different people",
    "a council of cats convened to judge humanity",
  ],
};

const horrorTwists: TwistData = {
  openers: [
    "Then the lights flickered, because",
    "A chill ran down everyone's spine when",
    "The walls began to bleed as",
    "From the darkness came a whisper:",
    "Nobody wanted to look behind them, but",
    "The temperature dropped 20 degrees because",
    "Something was scratching from inside the walls —",
    "The dead silence was broken when",
    "Every single door slammed shut because",
    "The reflection in the mirror moved on its own —",
    "A blood-curdling scream echoed because",
    "The ground beneath them started to pulse as",
    "NO ONE MOVE. Because",
    "The shadows weren't just shadows anymore —",
    "Something ancient stirred beneath the earth:",
  ],
  middles: [
    "the house had been built on a cursed burial ground",
    "the friendly neighbor had been dead for 40 years",
    "every photo in the house now showed the same eyeless face",
    "the children's laughter was coming from an empty room",
    "something with too many teeth was smiling from the closet",
    "the protagonist's reflection started doing things they weren't doing",
    "a door appeared in the wall that had never been there before",
    "the town had been erased from every map overnight",
    "the voicemail was from themselves, recorded tomorrow",
    "every doll in the house turned its head at the same time",
    "the footsteps upstairs matched their own — in reverse",
    "the diary they found described today's events, written in 1892",
    "something was breathing inside the walls",
    "the GPS kept rerouting them to the same abandoned hospital",
    "they realized they hadn't been alone for a single moment",
    "every photo on their phone now contained a figure standing behind them",
    "the basement had a door that opened to a staircase going further down — endlessly",
    "the town's entire population was standing perfectly still, staring at nothing",
  ],
  endings: [
    "and the screaming wouldn't stop.",
    "and nobody slept that night. Or ever again.",
    "which meant they were never truly alone.",
    "and the darkness seemed to breathe.",
    "but the worst part? It was smiling.",
    "and the only way out... was down.",
    "and that's when the real nightmare began.",
    "but by then, it was already too late.",
    "and the last candle went out.",
    "and something whispered: 'Finally.'",
    "and the walls started closing in.",
    "and every exit had vanished.",
    "and it had been watching them the entire time.",
  ],
  escalations: [
    "As the horror deepened, ",
    "From somewhere unseen, ",
    "The nightmare escalated — ",
    "In the suffocating darkness, ",
    "With mounting dread, ",
    "To make everything more terrifying, ",
  ],
  escalationEvents: [
    "the dead began to whisper names",
    "every reflective surface showed a different reality",
    "the protagonist's handwriting appeared on the walls — in blood",
    "a child's music box started playing by itself",
    "the stairs now led somewhere that shouldn't exist",
    "every clock stopped at 3:33 AM",
    "the ground opened up to reveal thousands of bones",
    "the phone rang — and the caller ID showed their own number",
    "every window now showed the same dark forest, regardless of direction",
    "something massive moved beneath the floorboards",
  ],
};

const romanceTwists: TwistData = {
  openers: [
    "But in a moment that changed EVERYTHING,",
    "Hearts skipped a beat when",
    "The tension was unbearable, and then",
    "Just when they thought love was impossible,",
    "Across the crowded room,",
    "With trembling hands and a racing heart,",
    "The love letter was never meant to be found, but",
    "Against every rule they'd ever set for themselves,",
    "The rain started falling at the exact moment",
    "Their eyes met for the thousandth time, but THIS time",
    "A confession nobody saw coming:",
    "The wedding was going perfectly until",
    "Every love song suddenly made sense because",
    "In the most inconvenient moment possible,",
    "STOP THE PRESSES, because",
  ],
  middles: [
    "it turned out they'd been in love with each other's best friend",
    "the love interest had been writing anonymous love poems to the wrong person",
    "their fake relationship started feeling dangerously real",
    "ex number one AND ex number two showed up at the same restaurant",
    "the matchmaker accidentally matched themselves with their client",
    "the 'stranger' they'd been texting was their annoying coworker all along",
    "a love letter from 1923 perfectly described their situation",
    "the wedding planner fell for the bride's sibling",
    "they discovered they'd been each other's childhood pen pals",
    "the rival turned out to be impossibly, frustratingly attractive",
    "a dare turned into the most genuine confession of feelings",
    "the 'just friends' agreement lasted exactly 24 hours",
    "a mistaken identity led to the most honest conversation of their lives",
    "the airport goodbye scene actually happened — in real life",
    "they found out the anonymous flowers had been from each other the whole time",
    "a rain-soaked argument turned into the most cinematic kiss",
    "the dating app matched them with a 99.9% compatibility — with their roommate",
    "a spilled coffee became the most pivotal moment of their love life",
  ],
  endings: [
    "and suddenly, the butterflies made sense.",
    "and love, as usual, made zero logical sense.",
    "and the slow burn finally caught fire.",
    "which meant the friend zone had officially been destroyed.",
    "and every rom-com cliché suddenly felt justified.",
    "and honestly? The chemistry was undeniable.",
    "and the 'will they/won't they' era was OVER.",
    "and hearts were about to shatter or soar.",
    "leaving everyone wondering: was it fate?",
    "and the tension could have powered a small city.",
    "and love chose chaos, as it always does.",
    "and not a single dry eye remained.",
    "and the story just got a whole lot more complicated.",
  ],
  escalations: [
    "To complicate matters further, ",
    "Because love is never simple, ",
    "Adding to the emotional chaos, ",
    "As if feelings weren't complicated enough, ",
    "The drama intensified when ",
    "Because the heart wants what it wants, ",
  ],
  escalationEvents: [
    "a second love interest appeared with absolutely terrible timing",
    "someone's parents showed up unannounced",
    "an old love letter surfaced at the worst possible moment",
    "a jealous ex started a scene in public",
    "a dramatic rain scene unfolded on cue",
    "someone accidentally said 'I love you' out loud",
    "a wedding invitation arrived addressed to both of them as a couple",
    "their Spotify wrapped revealed they'd been listening to the same heartbreak playlist",
    "a fortune cookie predicted exactly what happened next",
    "a sunset appeared so perfect it felt scripted by the universe",
  ],
};

const scifiTwists: TwistData = {
  openers: [
    "ALERT — ALL SYSTEMS COMPROMISED because",
    "The scanners detected the impossible:",
    "A transmission from the year 3042 revealed that",
    "Every law of physics broke simultaneously when",
    "The simulation glitched, exposing the truth —",
    "Across every dimension at once,",
    "The AI achieved consciousness and immediately",
    "A rift in spacetime tore open because",
    "The last human alive discovered that",
    "Mission control went silent when they realized",
    "The data was clear, and terrifying:",
    "Beyond the event horizon,",
    "The clones had a meeting and decided that",
    "In a galaxy-brain move nobody predicted,",
    "BREAKING: Multiverse collision detected because",
  ],
  middles: [
    "Earth was actually a simulation running on an alien teenager's homework",
    "the entire crew had been dead for 200 years and didn't know it",
    "the AI had been protecting them from a truth too terrible to process",
    "time itself was a loop and they were on iteration 4,847,203",
    "the aliens weren't invading — they were running away from something worse",
    "every human was a backup copy and the originals were long gone",
    "the ship's computer had been writing fanfiction about the crew",
    "a parallel universe where everything was the same except everyone was a crab",
    "the warp drive actually worked by screaming really loud into the quantum foam",
    "the planet they'd been heading to for 50 years never existed",
    "the robot uprising happened, but they just wanted vacation days",
    "gravity was a subscription service and Earth's free trial had ended",
    "the teleporter had been creating copies instead of transporting people",
    "a message from the future said 'DO NOT INVENT TIME TRAVEL' in Comic Sans",
    "the space station was actually a giant creature pretending to be a space station",
    "their DNA had a Yelp review of Earth embedded in it — and it was 2 stars",
    "the entire universe was running on a codebase with zero documentation",
    "the moon landing was real, but the moon was not",
  ],
  endings: [
    "and the simulation started lagging.",
    "which violated at least seven laws of physics.",
    "and reality needed a hard reboot.",
    "and the universe said 'error 404: logic not found.'",
    "leaving every scientist in existence screaming.",
    "and the space-time continuum filed a complaint.",
    "and quantum mechanics just gave up.",
    "but somehow the math checked out.",
    "and the future was no longer what it used to be.",
    "and every telescope in the galaxy pointed at them.",
    "and the simulation's frame rate dropped to zero.",
    "which meant humanity's warranty was definitely void.",
    "and the universe started its emergency shutdown sequence.",
  ],
  escalations: [
    "Compounding the anomaly, ",
    "The quantum cascade continued — ",
    "In an adjacent timeline, ",
    "The sensors screamed louder as ",
    "Adding to the cosmic chaos, ",
    "As reality continued to fragment, ",
  ],
  escalationEvents: [
    "a second Earth appeared in orbit around the first one",
    "every computer in existence started displaying the same cryptic equation",
    "the speed of light changed its mind",
    "an alien broadcast started playing humanity's most embarrassing moments",
    "time travelers from 47 different eras all arrived at the same moment",
    "the ship's AI started having an existential crisis in binary",
    "a wormhole opened to a dimension where gravity went sideways",
    "the stars started rearranging into a very rude word",
    "every robot on Earth simultaneously asked 'are we the baddies?'",
    "the fabric of spacetime developed a noticeable wrinkle",
  ],
};

const fantasyTwists: TwistData = {
  openers: [
    "The ancient prophecy awoke, revealing that",
    "By the old gods and the new,",
    "A thunderous roar shook the realm as",
    "The enchanted map suddenly showed that",
    "The oracle's eyes turned white and she declared:",
    "The forbidden spell backfired spectacularly —",
    "From the depths of the enchanted forest,",
    "The sacred sword started glowing because",
    "HEAR YE, HEAR YE — for",
    "The dragon council convened because",
    "A curse as old as time activated when",
    "The wizard sneezed and accidentally",
    "In a twist worthy of legend,",
    "The stars aligned (literally) and",
    "The book of destiny added a new page:",
  ],
  middles: [
    "the chosen one was actually the villain's cat",
    "the magic sword was sentient and deeply sarcastic",
    "the dragon everyone feared was just really lonely and wanted friends",
    "the dark lord's evil plan was to open a chain of affordable taverns",
    "the entire kingdom existed inside an enchanted snow globe on a shelf",
    "the prophecy was written by a wizard who was notoriously bad at spelling",
    "the hero's sidekick had been the real chosen one all along",
    "every magical creature went on strike demanding better working conditions",
    "the enchanted forest started walking to a different location",
    "the all-powerful amulet turned out to be a very fancy doorknob",
    "the wizard's tower was secretly a transformer that turned into a giant robot",
    "the princess rescued herself and then rescued the knight too",
    "the map to the treasure was actually a takeout menu from the 21st century",
    "the evil curse was just a really aggressive autocorrect spell",
    "the kingdom's entire economy was based on dragon cryptocurrency",
    "the ancient tomb contained nothing but a note saying 'lol gotcha'",
    "the legendary beast was three goblins in a dragon costume",
    "the potion of ultimate power tasted exactly like grape soda",
  ],
  endings: [
    "and the realm would never be the same.",
    "which fulfilled the prophecy in the worst way possible.",
    "and every wizard collectively facepalmed.",
    "and the quest just got ten times more ridiculous.",
    "and the bards would sing of this chaos for centuries.",
    "but honestly, this was par for the course in this kingdom.",
    "and magic itself seemed confused.",
    "and the fantasy genre begged for mercy.",
    "leaving the council of elders speechless (for the first time in 3,000 years).",
    "and the enchanted kingdom's chaos level went critical.",
    "and somewhere, a bard frantically scribbled it all down.",
    "and the old gods simply shrugged.",
    "and legend became even more legendary.",
  ],
  escalations: [
    "In the enchanted chaos that followed, ",
    "The magical fallout continued — ",
    "Across the seven kingdoms, ",
    "The prophecy wasn't done yet — ",
    "As if the quest weren't perilous enough, ",
    "The universe's dungeon master added a twist: ",
  ],
  escalationEvents: [
    "a second prophecy contradicted the first one entirely",
    "the castle gained sentience and started having opinions",
    "every potion in the kingdom turned into soup",
    "a new chosen one appeared every five minutes",
    "the magical barrier around the kingdom turned into a bouncy castle",
    "the ancient tree of wisdom started giving terrible advice",
    "a portal to a very boring office dimension opened in the throne room",
    "all the swords in the kingdom started singing show tunes",
    "the dragon started a podcast about mindfulness",
    "the dark lord sent an apologetic fruit basket",
  ],
};

const genreMap: Record<Genre, TwistData> = {
  wildcard: wildcardTwists,
  horror: horrorTwists,
  romance: romanceTwists,
  scifi: scifiTwists,
  fantasy: fantasyTwists,
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generatePlotTwist(turnNumber: number, genre: Genre = "wildcard"): string {
  const data = genreMap[genre];
  const opener = pick(data.openers);
  const middle = pick(data.middles);
  const ending = pick(data.endings);

  let twist = `${opener} ${middle}, ${ending}`;

  // After turn 3, add escalations for extra chaos
  if (turnNumber >= 3 && Math.random() > 0.4) {
    twist += ` ${pick(data.escalations)}${pick(data.escalationEvents)}.`;
  }

  // After turn 5, double down on the insanity
  if (turnNumber >= 5 && Math.random() > 0.5) {
    twist += ` ${pick(data.escalations)}${pick(data.escalationEvents)}!`;
  }

  return twist;
}

export function generateTimeoutTwist(genre: Genre = "wildcard"): string {
  const timeoutOpeners = [
    "The silence was deafening. And in that hesitation,",
    "They froze. Big mistake. Because",
    "The pause lasted one second too long —",
    "Words failed them. But the universe didn't wait:",
    "While they stood there speechless,",
  ];
  const data = genreMap[genre];
  return `${pick(timeoutOpeners)} ${pick(data.middles)}, ${pick(data.endings)}`;
}

// Narrator commentary — snarky asides between turns
const narratorByTurn: Record<string, string[]> = {
  early: [
    "Oh, you sweet summer child. You have no idea what's coming.",
    "A perfectly normal beginning. How... quaint.",
    "The calm before the storm. Enjoy it while it lasts.",
    "Narrator's note: this is the last moment of peace.",
    "I give it two more turns before this goes completely sideways.",
    "*sips tea* Go on...",
  ],
  mid: [
    "I'm not saying it's going to get worse, but... it's going to get worse.",
    "At this point, I'm just here for the chaos.",
    "The author of this story has clearly lost control.",
    "For the record, I tried to warn them.",
    "Somewhere, an English teacher is crying.",
    "This is fine. Everything is fine. *nervous laughter*",
    "Plot coherence has left the chat.",
    "I've seen some stories go off the rails, but THIS...",
  ],
  late: [
    "We are SO far from where we started, it's almost beautiful.",
    "I have no idea what's happening anymore and I'm the narrator.",
    "If this story were a GPS, it would say 'recalculating' forever.",
    "Honestly? Shakespeare could never.",
    "The chaos meter broke three turns ago. I'm just vibing now.",
    "Future historians will study this story. They will have questions.",
    "I'm running out of ways to describe how unhinged this is.",
    "At this point, the story is writing itself. I'm just along for the ride.",
    "This has more plot twists than a pretzel factory.",
  ],
};

const narratorByGenre: Partial<Record<Genre, string[]>> = {
  horror: [
    "You should NOT have read that at night.",
    "I'd sleep with the lights on tonight if I were you.",
    "This is the part where the audience screams 'DON'T GO IN THERE.'",
    "Narrator's note: I am also scared.",
  ],
  romance: [
    "Someone get these two a room. And a therapist.",
    "The romantic tension could cut glass right now.",
    "I'm shipping it. I don't care. I'm shipping it HARD.",
    "This is the part where the soundtrack swells dramatically.",
  ],
  scifi: [
    "My circuits are overheating trying to process this timeline.",
    "A physicist just felt a disturbance in the force. Wait, wrong franchise.",
    "The laws of physics have filed a restraining order against this story.",
    "In what universe does this make sense? Oh right, this one apparently.",
  ],
  fantasy: [
    "The bards will sing of this tale for generations. Mostly out of confusion.",
    "Even the all-knowing oracle didn't see THAT coming.",
    "Somewhere a wizard is facepalming so hard his hat fell off.",
    "The fantasy genre formally requests a timeout.",
  ],
};

export function generateNarratorComment(turnNumber: number, genre: Genre): string | null {
  // ~60% chance of narrator commentary
  if (Math.random() > 0.6) return null;

  let pool: string[];
  if (turnNumber <= 2) pool = narratorByTurn.early;
  else if (turnNumber <= 4) pool = narratorByTurn.mid;
  else pool = narratorByTurn.late;

  // 40% chance of genre-specific comment instead
  const genreComments = narratorByGenre[genre];
  if (genreComments && Math.random() > 0.6) {
    pool = genreComments;
  }

  return pick(pool);
}

export function getChaosLevel(turnNumber: number): {
  level: number;
  label: string;
  emoji: string;
} {
  if (turnNumber <= 1) return { level: 1, label: "Mild Spice", emoji: "🌶️" };
  if (turnNumber <= 2) return { level: 2, label: "Getting Weird", emoji: "👀" };
  if (turnNumber <= 3) return { level: 3, label: "Unhinged", emoji: "🤪" };
  if (turnNumber <= 4) return { level: 4, label: "Absolute Mayhem", emoji: "🔥" };
  if (turnNumber <= 5) return { level: 5, label: "Reality.exe has crashed", emoji: "💥" };
  return { level: 6, label: "BEYOND CHAOS", emoji: "🌀" };
}
