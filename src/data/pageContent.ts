import { mainGame } from "@/data/mainGame";
import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const gameName = siteConfig.name;
const contact = siteConfig.contactEmail;
const updated = "July 3, 2026";

export const pageContent = {
  about: {
    title: `About ${gameName}`,
    seoTitle: `About ${gameName} - Free Fantasy RPG Browser Game`,
    description: `Learn about ${gameName}, a browser site built around a Playgama fantasy RPG and related adventure games.`,
    keywords: ["about Maple Story", "fantasy RPG browser game", "Maple Story online"],
    schemaType: "AboutPage",
    intro: `${gameName} helps players open a fantasy RPG browser game with no download or account.`,
    sections: [
      {
        heading: "What this site offers",
        body: `${gameName} is a standalone browser site for casual fantasy RPG fans. The main playable frame uses a validated Playgama export and the surrounding library points to related Playgama games with dungeon, dragon, monster, merge, and adventure themes.`,
      },
      {
        heading: "Why the Playgama source matters",
        body: `The old reference site used a non-Playgama iframe, so this Astro version does not reuse it. This build uses ${mainGame.playgamaTitle} as the closest Playgama-hosted fantasy RPG found during validation.`,
      },
      {
        heading: "Related games",
        body: "The games library focuses on Playgama titles with similar fantasy progression, combat, creature collection, quest, and colorful adventure appeal.",
      },
    ],
  },
  accessibility: {
    title: "Accessibility",
    seoTitle: `${gameName} Accessibility Statement`,
    description: `Read the accessibility approach for ${gameName}, including browser compatibility, keyboard navigation, contrast, and feedback channels.`,
    keywords: ["Maple Story accessibility", "accessible browser games", "web game accessibility"],
    schemaType: "WebPage",
    updated,
    intro: `${gameName} is designed to keep pages readable, navigable, and usable across modern devices.`,
    sections: [
      { heading: "Our commitment", body: "We aim to keep text clear, navigation predictable, contrast strong, and controls understandable." },
      {
        heading: "Game frame limits",
        body: "The playable game itself is provided by Playgama, so some controls, captions, or embedded-game behavior may be controlled by the game publisher rather than this site.",
      },
      { heading: "Feedback", body: `If you find an accessibility issue, contact us at ${contact} with the page URL, device, browser, and a short description of the problem.` },
    ],
  },
  blog: {
    title: `${gameName} Blog`,
    seoTitle: `${gameName} Blog - RPG Guides and Related Playgama Picks`,
    description: `Read Maple Story tips, Playgama related-game notes, and family-friendly browser RPG guidance.`,
    keywords: ["Maple Story blog", "fantasy RPG guide", "Playgama games"],
    schemaType: "Blog",
    intro: "Guides and notes for fantasy RPG, adventure, and browser-game players.",
    sections: [{ heading: "What we publish", body: "The blog focuses on practical play advice, related Playgama picks, safe browser play, and short strategy notes for fantasy RPG and adventure games." }],
  },
  contact: {
    title: "Contact",
    seoTitle: `Contact ${gameName}`,
    description: `Contact the ${gameName} team for feedback, game suggestions, accessibility reports, and site questions.`,
    keywords: ["contact Maple Story", "Maple Story support", "browser game feedback"],
    schemaType: "ContactPage",
    intro: "Send feedback, corrections, or support notes.",
    sections: [
      { heading: "Email", body: `You can reach us at ${contact}. Include the page URL, your device, browser, and what you expected to happen.` },
      {
        heading: "Game source questions",
        body: "If a Playgama game does not load in your country or browser, tell us the exact message you see. Some embedded games can have regional availability limits.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: `${gameName} Cookie Policy`,
    description: `Learn how ${gameName} uses essential browser storage, third-party embeds, ads, and analytics-related technologies.`,
    keywords: ["Maple Story cookies", "browser game cookies", "cookie policy"],
    schemaType: "WebPage",
    updated,
    intro: "This policy explains cookies and similar technologies on this site.",
    sections: [
      { heading: "Essential technology", body: "The site may use basic browser storage required for page delivery, security, preferences, and embedded-game behavior." },
      { heading: "Third-party embeds", body: "The game frame is loaded from Playgama. Playgama and its partners may use cookies or similar technologies under their own policies." },
      { heading: "Advertising and measurement", body: "This site may include Google Tag Manager and advertising-related scripts only when configured. You can manage cookies through your browser settings." },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: `${gameName} Disclaimer`,
    description: `Read the disclaimer for ${gameName}, including third-party game embeds, availability, ads, and content accuracy.`,
    keywords: ["Maple Story disclaimer", "third party game embed", "Playgama disclaimer"],
    schemaType: "WebPage",
    updated,
    intro: `${gameName} is provided for general entertainment and informational use.`,
    sections: [
      { heading: "Third-party games", body: "Playable game content is provided through Playgama. We do not control every asset, update, availability rule, ad, or technical behavior inside the embedded game." },
      { heading: "Availability", body: "Games can change, move, or become unavailable by region. If the embedded game stops working, we may update the iframe source to another suitable Playgama game." },
      { heading: "No warranties", body: "The site is offered as is and may not work perfectly on every browser, device, network, or location." },
    ],
  },
  faq: {
    title: "FAQ",
    seoTitle: `${gameName} FAQ - Free Online Fantasy RPG`,
    description: `Answers to common questions about ${gameName}, Playgama embeds, mobile play, safety, and related games.`,
    keywords: ["Maple Story FAQ", "Maple Story online questions", "Playgama RPG"],
    schemaType: "FAQPage",
    intro: "Quick answers before you play.",
    sections: [
      { heading: "Is Maple Story free?", body: "Yes. The site is free to open in a modern browser with no account required." },
      {
        heading: "What game source is used?",
        body: `${gameName} uses a Playgama export. The old reference used a non-Playgama iframe, so this build uses ${mainGame.playgamaTitle} as the closest validated Playgama-hosted fantasy RPG.`,
      },
      { heading: "Does it work on mobile?", body: "The site is responsive, and Playgama games usually support mobile browsers. Exact touch controls depend on the embedded game." },
      { heading: "Are the related games from Playgama?", body: "Yes. Every related game card links to a local detail page that loads a Playgama-hosted or Playgama export URL." },
    ],
  },
  "how-to-play": {
    title: "How to Play",
    seoTitle: `How to Play ${gameName} - Controls and RPG Tips`,
    description: `Learn how to play ${gameName}, manage a fantasy party, clear monster floors, and use related Playgama RPG habits.`,
    keywords: ["how to play Maple Story", "Maple Story controls", "fantasy RPG tips"],
    schemaType: "HowTo",
    intro: "The goal is simple: build momentum, protect your party, and make each monster floor cleaner than the last.",
    sections: [
      { heading: "Start the game", body: "Open the Play page, let the Playgama frame load, and use fullscreen if you want a larger view." },
      { heading: "Watch the party", body: "A good RPG run starts by noticing which hero is under pressure and which upgrade would help the next fight most." },
      { heading: "Clear threats in order", body: "Focus on enemies that can overwhelm the team first. Clean target choices prevent panic later in the floor." },
      { heading: "Try related games", body: "Use the games library for more Playgama fantasy, dungeon, monster, merge, and adventure challenges." },
    ],
  },
  parents: {
    title: "Parents Guide",
    seoTitle: `${gameName} Parents Guide - Safe Browser RPG Play`,
    description: `A parent-focused overview of ${gameName}, including gameplay, ads, supervision, session length, and safe browser habits.`,
    keywords: ["Maple Story parents", "safe online games", "RPG games kids"],
    schemaType: "Article",
    intro: `${gameName} can be a simple fantasy browser break when played with sensible rules.`,
    sections: [
      { heading: "What children do in the game", body: "Players interact with a fantasy RPG-style browser game and related adventure challenges. The main habits are observation, planning, and retrying after mistakes." },
      { heading: "What parents should supervise", body: "Because the game is embedded from Playgama, parents should supervise third-party ads, links, and any prompts that appear around or inside the game frame." },
      { heading: "Session length", body: "Short sessions work best. Ten to twenty minutes is usually enough for practice without turning repeated failures into frustration." },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: `${gameName} Strategy Guide - Better Party Runs`,
    description: `Improve your ${gameName} sessions with practical strategy for party upgrades, monster waves, restarts, and related fantasy games.`,
    keywords: ["Maple Story strategy", "fantasy RPG strategy", "RPG browser game tips"],
    schemaType: "Article",
    intro: "Better runs come from calm party planning, not frantic corrections.",
    sections: [
      { heading: "Read the floor first", body: "Before committing, identify which enemies threaten the team and which lane or target choice keeps the fight stable." },
      { heading: "Upgrade one weakness at a time", body: "If the party loses to damage, invest in survival. If fights drag too long, improve attack power or ability timing." },
      { heading: "Reset after a mistake", body: "If the route falls apart, use the next attempt to solve one specific problem instead of repeating the same rushed choice." },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: `${gameName} Difficulty Guide - Monster Floors and Upgrades`,
    description: `Understand what makes Maple Story style RPG play harder, from enemy waves and party pressure to upgrade timing and survival decisions.`,
    keywords: ["Maple Story difficulty", "fantasy RPG difficulty", "monster floor guide"],
    schemaType: "Article",
    intro: "Difficulty comes from how quickly enemies pressure the party and how much recovery space remains after each mistake.",
    sections: [
      { heading: "Easy sections", body: "Early fights let players learn controls, enemy spacing, and upgrade basics without constant pressure." },
      { heading: "Medium sections", body: "Mixed enemy groups require earlier planning and cleaner target choices." },
      { heading: "Hard sections", body: "Dense monster floors and repeated pressure leave little room for rushed upgrades or careless positioning." },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: `${gameName} Mechanics - Party Progress and Monster Floors`,
    description: `Learn the core mechanics behind ${gameName} style browser play: party growth, combat rhythm, upgrades, goals, and restarts.`,
    keywords: ["Maple Story mechanics", "RPG party upgrades", "monster battle game"],
    schemaType: "Article",
    intro: "Fantasy RPG browser games are built around clear combat choices, steady upgrades, and fast learning after mistakes.",
    sections: [
      { heading: "Party progress", body: "The party becomes stronger through repeated choices. Each upgrade should support the way you want to survive the next floor." },
      { heading: "Enemy pressure", body: "Monster waves create urgency. Calm target selection and upgrade timing matter more than random clicking." },
      { heading: "Restarts", body: "Quick restarts make the game easy to practice. Each failed run should teach one safer target order or better upgrade choice." },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: `${gameName} Privacy Policy`,
    description: `Read how ${gameName} handles privacy, browser data, third-party game embeds, contact messages, and advertising technologies.`,
    keywords: ["Maple Story privacy", "browser game privacy policy", "Playgama embed privacy"],
    schemaType: "PrivacyPolicy",
    updated,
    intro: "We aim to collect as little direct personal information as possible.",
    sections: [
      { heading: "Information you provide", body: `If you contact us at ${contact}, we receive the information you choose to send, such as your email address, message, device, browser, and page URL.` },
      { heading: "Third-party services", body: "The Playgama iframe, Google Tag Manager if later configured, ads, hosting providers, and browser tools may process technical data under their own policies." },
      { heading: "Children", body: "The site is intended for general audiences. We do not knowingly request personal information from children." },
      { heading: "Your choices", body: "You can control cookies through browser settings and contact us to ask about messages you have sent." },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: `${gameName} Terms of Service`,
    description: `Read the terms for using ${gameName}, including acceptable use, third-party games, intellectual property, and limitations.`,
    keywords: ["Maple Story terms", "browser game terms", "online game usage"],
    schemaType: "TermsOfService",
    updated,
    intro: `By using ${gameName}, you agree to these terms.`,
    sections: [
      { heading: "Use of the site", body: "You may use the site for personal entertainment and informational purposes. Do not misuse, attack, scrape aggressively, or interfere with the site." },
      { heading: "Third-party content", body: "Playable game content is provided by Playgama and may be subject to Playgama's own terms, availability rules, and content policies." },
      { heading: "Intellectual property", body: "Site text, layout, and original assets belong to this site or its licensors. Game trademarks and third-party assets belong to their respective owners." },
      { heading: "Limitation of liability", body: "The site is provided as is. We are not liable for indirect losses, interrupted access, third-party content, or device-specific compatibility issues." },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
