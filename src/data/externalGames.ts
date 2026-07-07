import { makePlaygamaExportUrl } from "@/data/mainGame";

export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  accent: string;
  accentClass: string;
};

export const externalGames = [
  {
    slug: "heroes-of-the-dungeons-match3-rpg",
    title: "Heroes of the Dungeons: Match-3 RPG",
    shortTitle: "Dungeon Heroes",
    description: "Match gems, trigger hero attacks, and push through dungeon fights with RPG team energy.",
    seoOverview:
      "Heroes of the Dungeons: Match-3 RPG is a strong related Playgama pick for Maple Story players because it combines fantasy characters, dungeon pressure, upgrades, and fast decisions in short browser sessions.",
    howToPlay:
      "Match tiles to charge attacks, clear enemies, and keep the hero team moving through each dungeon encounter.",
    strategyGuide:
      "Look for matches that set up chains rather than single clears. Saving stronger moves for dense enemy waves keeps later fights manageable.",
    playerTips: [
      "Scan the full board before moving.",
      "Prioritize matches that trigger attacks.",
      "Build chains when enemies are grouped.",
      "Use each retry to learn enemy timing.",
    ],
    category: "Match-3 RPG",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-117433/preview/497a4d03aa7a3ef9f9e129fe8268111359376d44b2359eeb6527070fe6557053?width=448",
    iframeUrl: makePlaygamaExportUrl("heroes-of-the-dungeons-match3-rpg"),
    accent: "#8b5cf6",
    accentClass: "accent-violet",
  },
  {
    slug: "dragon-hunter",
    title: "Dragon Hunter",
    shortTitle: "Dragon Hunter",
    description: "Hunt dragons, improve your combat rhythm, and survive fantasy action encounters.",
    seoOverview:
      "Dragon Hunter fits the monster-battle side of Maple Story. It keeps the fantasy stakes high while giving players clear enemy targets and quick action feedback.",
    howToPlay:
      "Move through the arena, attack dragons when openings appear, and avoid taking unnecessary hits during enemy pressure.",
    strategyGuide:
      "Do not tunnel on one attack line. Reposition after damage, keep space between enemies, and strike when the next opening is safe.",
    playerTips: [
      "Stay mobile between attacks.",
      "Watch enemy windups.",
      "Use open space before committing.",
      "Reset your route after risky fights.",
    ],
    category: "Dragon action",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-120483/preview/28a9ee274494659dcc40b2878d6449e6fba5d35b52f3d2e29db8927499c1513c?width=448",
    iframeUrl: makePlaygamaExportUrl("dragon-hunter"),
    accent: "#ef4444",
    accentClass: "accent-red",
  },
  {
    slug: "elemental-monsters-merge",
    title: "Elemental Monsters: Merge",
    shortTitle: "Elemental Merge",
    description: "Merge elemental creatures, grow a stronger team, and prepare for monster encounters.",
    seoOverview:
      "Elemental Monsters: Merge is related through creature collection and steady team growth. It gives Maple Story visitors a simpler monster-upgrade loop with a Playgama-hosted game URL.",
    howToPlay:
      "Combine matching elemental monsters, unlock stronger forms, and use the upgraded team to progress.",
    strategyGuide:
      "Merge in a clean order so your board stays open. Avoid scattering low-level creatures across spaces you may need later.",
    playerTips: [
      "Keep similar monsters grouped.",
      "Merge before the board clutters.",
      "Save space for new drops.",
      "Watch for upgrade chains.",
    ],
    category: "Monster merge",
    thumbnail: "https://static.playgama.com/p-img/pg/preview/afb8b2cc5a2243bca828cfb9aa4728c3?width=448",
    iframeUrl: "https://elemental-monsters-merge.games.playgama.com/cmql0u5r9013fn40hd1e15fto/index.html?platform_id=playgama",
    accent: "#12b8d8",
    accentClass: "accent-sky",
  },
  {
    slug: "crazy-vikings-life",
    title: "Crazy Vikings Life",
    shortTitle: "Crazy Vikings",
    description: "Live through a bright medieval adventure with character growth, quests, and light survival pressure.",
    seoOverview:
      "Crazy Vikings Life gives Maple Story players another fantasy-adventure route with a playful medieval world and short browser-friendly goals.",
    howToPlay:
      "Explore the viking setting, gather what you need, complete tasks, and keep your character ready for the next obstacle.",
    strategyGuide:
      "Treat each task as a small quest. Gather resources when safe, then spend them only when they remove a real blocker.",
    playerTips: [
      "Explore before spending resources.",
      "Keep the next task in view.",
      "Upgrade only when it helps progress.",
      "Use short sessions for quest loops.",
    ],
    category: "Medieval quest",
    thumbnail: "https://static.playgama.com/p-img/pg/crazy-vikings-life/preview/1f6baa9a3d664746a4ced7e567b1bf88?width=448",
    iframeUrl: "https://crazy-vikings-life.games.playgama.net/cmqy4qkxf014jmg0h0q7bw0y5/index.html?platform_id=playgama",
    accent: "#f97316",
    accentClass: "accent-orange",
  },
  {
    slug: "merge--fight",
    title: "Merge & Fight",
    shortTitle: "Merge & Fight",
    description: "Merge units, form a stronger battle line, and win compact action-strategy fights.",
    seoOverview:
      "Merge & Fight is a related Playgama title for players who like building strength before combat. It is more tactical than Maple Story, but the upgrade-to-battle loop fits the fantasy RPG audience.",
    howToPlay:
      "Merge matching fighters, place the stronger units where they can help most, and start each battle with a better team shape.",
    strategyGuide:
      "Build a balanced front line before the fight begins. A single strong unit is useful, but mixed coverage handles more enemy patterns.",
    playerTips: [
      "Merge before starting combat.",
      "Keep front-line units protected.",
      "Balance strength and coverage.",
      "Use losses to adjust placement.",
    ],
    category: "Merge battle",
    thumbnail: "https://static.playgama.com/p-img/pg/preview/48e2ac4ce4f54bc88de405cc78ebccce?width=448",
    iframeUrl: "https://merge--fight.games.playgama.com/cmqfe7rni00e2lr0hhh4299y4/index.html?platform_id=playgama",
    accent: "#2563eb",
    accentClass: "accent-blue",
  },
  {
    slug: "dogs-vs-aliens",
    title: "Dogs vs Aliens",
    shortTitle: "Dogs vs Aliens",
    description: "Evolve brave pets, fight alien enemies, and unlock new territories in a quest-driven adventure.",
    seoOverview:
      "Dogs vs Aliens is related through character evolution, enemy waves, and light quest progression. It gives Maple Story visitors another Playgama adventure with upgrades and rescue goals.",
    howToPlay:
      "Defeat aliens, collect resources, evolve your dogs, and push into new areas as the team becomes stronger.",
    strategyGuide:
      "Upgrade consistently instead of rushing into stronger enemies. New regions are easier when your team has enough power to survive mistakes.",
    playerTips: [
      "Collect resources after fights.",
      "Evolve pets before harder areas.",
      "Do not skip safe upgrades.",
      "Explore new territories gradually.",
    ],
    category: "Pet adventure",
    thumbnail: "https://static.playgama.com/p-img/pg/backfill/game-121737/preview/f86445329fe79af44cdfc24992cf06d08d7d89f6fb06d228755bd0ff1128c852?width=448",
    iframeUrl: makePlaygamaExportUrl("dogs-vs-aliens"),
    accent: "#2cd089",
    accentClass: "accent-green",
  },
  {
    slug: "magical-diary-paper-dress-up",
    title: "Magical Diary: Paper Dress Up",
    shortTitle: "Magical Diary",
    description: "Create a magical character look with fantasy outfits, paper-doll styling, and cozy storybook energy.",
    seoOverview:
      "Magical Diary: Paper Dress Up is a gentler related pick for visitors who like Maple Story character style, cute outfits, and fantasy presentation more than combat.",
    howToPlay:
      "Choose outfits, accessories, and character details to build a magical paper-doll scene.",
    strategyGuide:
      "Start with a color theme, then add accessories that match the main outfit instead of mixing every bright option at once.",
    playerTips: [
      "Pick a main color first.",
      "Use accessories to support the outfit.",
      "Try fantasy and casual looks.",
      "Save favorite combinations mentally.",
    ],
    category: "Fantasy style",
    thumbnail: "https://static.playgama.com/p-img/pg/magical-diary-paper-dress-up/preview/d31f62b99c3e46468a74f3c97586b77e?width=448",
    iframeUrl: "https://magical-diary-paper-dress-up.games.playgama.net/cmqq2ltcl00pfmi0hi51pjewt/index.html?platform_id=playgama",
    accent: "#ec4899",
    accentClass: "accent-coral",
  },
  {
    slug: "bounce-ball-adventure",
    title: "Bounce Ball Adventure",
    shortTitle: "Bounce Adventure",
    description: "Roll and bounce through bright adventure stages with platform timing and quick restarts.",
    seoOverview:
      "Bounce Ball Adventure is related through colorful adventure progression and readable stage movement. It gives Maple Story players a lighter platforming break between RPG-style games.",
    howToPlay:
      "Guide the bouncing hero through platforms, avoid hazards, and keep momentum under control until the end of the stage.",
    strategyGuide:
      "Line up jumps before speeding forward. A slower clean bounce beats a rushed move that sends the character into a hazard.",
    playerTips: [
      "Check the next platform first.",
      "Use short controlled movements.",
      "Recover before accelerating.",
      "Memorize hazard placement.",
    ],
    category: "Platform adventure",
    thumbnail: "https://static.playgama.com/p-img/pg/bounce-ball-adventure/preview/ef739372b5cd4ee5822de17cd44921d9?width=448",
    iframeUrl: "https://bounce-ball-adventure-ef49-1.games.playgama.net/cmqymwlq501c1mg0h75epoiu4/index.html?platform_id=playgama",
    accent: "#ffc824",
    accentClass: "accent-gold",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
