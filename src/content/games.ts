/**
 * The studio's games.
 *
 * ⚠️ PLACEHOLDER COPY ⚠️
 * Claude does not know anything about these projects, so rather than invent
 * genres and story beats, every `tagline` / `description` below is deliberately
 * non-committal and every `tags` array is empty. Replace them with the real
 * details — the cards are built to look right either way. See the filled-in
 * example at the bottom of this file for the shape of a complete entry.
 */

export type GameStatus =
  | "In development"
  | "Prototype"
  | "Coming soon"
  | "Released";

export type GameLink = {
  label: string;
  href: string;
};

export type Game = {
  slug: string;
  title: string;
  status: GameStatus;
  /** One-line hook shown directly under the title. */
  tagline: string;
  /** Card body copy. Two or three sentences reads best. */
  description: string;
  /** Genre / vibe chips. An empty array simply hides the row. */
  tags: string[];
  /** Accent colour, sampled from the fruit on the studio logo. */
  accent: string;
  /** Store, wishlist or devlog links. An empty array hides the row. */
  links: GameLink[];
};

export const games: Game[] = [
  {
    slug: "quasar-keep",
    title: "Quasar Keep",
    status: "In development",
    tagline: "Something is being built out past the edge of the map.",
    description:
      "Quasar Keep is in active development at Team Banana Bread. We are not ready to talk specifics yet, but the build is playable in-house and growing every week.",
    tags: [],
    accent: "#4a86dd",
    links: [],
  },
  {
    slug: "grassroots",
    title: "Grassroots",
    status: "In development",
    tagline: "Small beginnings, deep roots.",
    description:
      "Grassroots is one of the studio's current projects. Details are still under wraps while the core loop settles — follow along and you will hear about it first.",
    tags: [],
    accent: "#8bc34a",
    links: [],
  },
  {
    slug: "netherkin",
    title: "Netherkin",
    status: "In development",
    tagline: "Not everything down there stayed buried.",
    description:
      "Netherkin is in development at Team Banana Bread. We will have more to show once it is further along; until then, expect the occasional devlog.",
    tags: [],
    accent: "#d1332e",
    links: [],
  },
];

/**
 * Example of a fully filled-in entry — copy this shape over one of the
 * placeholders above once a project is ready to be announced properly:
 *
 * {
 *   slug: "quasar-keep",
 *   title: "Quasar Keep",
 *   status: "Coming soon",
 *   tagline: "Hold the last lighthouse at the end of the galaxy.",
 *   description:
 *     "A roguelite base defender where every run rewrites the star chart. Salvage
 *      what the last crew left behind, and decide how much of it is worth carrying.",
 *   tags: ["Roguelite", "Base building", "Sci-fi"],
 *   accent: "#4a86dd",
 *   links: [
 *     { label: "Wishlist on Steam", href: "https://store.steampowered.com/app/..." },
 *     { label: "Devlog", href: "https://teambananabread.itch.io/quasar-keep" },
 *   ],
 * }
 */
