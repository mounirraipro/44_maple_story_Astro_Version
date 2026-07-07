const playgamaCatalogId = "p_eb5ee739-3023-44bb-875d-81fe60b91666";

export const makePlaygamaExportUrl = (slug: string) => `https://playgama.com/export/game/${slug}?clid=${playgamaCatalogId}`;

export const mainGame = {
  title: "Maple Story",
  siteName: "Maple Story",
  slug: "minimight-fantasy-rpg",
  playgamaTitle: "MiniMight: Fantasy RPG",
  category: "Fantasy RPG",
  rating: "4.5",
  source: "Playgama",
  playgamaUrl: "https://playgama.com/game/minimight-fantasy-rpg",
  exportUrl: makePlaygamaExportUrl("minimight-fantasy-rpg"),
  directGameUrl: "https://minimight-fantasy-rpg.games.playgama.com/cmpvbcyed00auim0hxjchapox/index.html?platform_id=playgama",
  previewImage: "/maple-story-og.png",
  iconImage: "/favicon.png",
  description:
    "Play a Maple Story-inspired fantasy RPG browser experience with party progress, monster floors, and related Playgama adventure games.",
  sourceNote:
    "The old Maple Story reference repo used a non-Playgama iframe, so it was not reused. MiniMight: Fantasy RPG is the closest validated Playgama fantasy RPG match found for this Astro build.",
};
