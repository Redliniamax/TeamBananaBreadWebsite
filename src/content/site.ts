/**
 * Studio-wide content and configuration.
 *
 * This file is the single place to edit copy, links and contact details —
 * nothing here requires touching a component.
 */

export const site = {
  name: "Team Banana Bread",
  domain: "teambananabread.com",
  url: "https://teambananabread.com",
  tagline: "An independent game studio.",
  description:
    "Team Banana Bread is an independent studio of game developers building Quasar Keep, Grassroots, and Netherkin.",
  /** TODO: confirm this inbox exists (or swap it for the address you use). */
  email: "hello@teambananabread.com",
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Games", href: "#games" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

export type SocialLink = {
  label: string;
  /**
   * TODO: paste the studio's real profile URLs here.
   * Any entry left as an empty string renders as a muted, non-clickable chip,
   * so the site stays honest until the account exists.
   */
  href: string;
};

export const socialLinks: SocialLink[] = [
  { label: "itch.io", href: "" },
  { label: "Steam", href: "" },
  { label: "Discord", href: "" },
  { label: "YouTube", href: "" },
  { label: "Bluesky", href: "" },
];

/** Short "how we work" points shown in the Studio section. */
export const studioValues = [
  {
    title: "Independent",
    body: "No publisher, no roadmap handed down from above. We pick the projects we actually want to spend years inside.",
  },
  {
    title: "Small and hands-on",
    body: "A tight team where the people designing the systems are the people building them. Ideas reach a playable build fast.",
  },
  {
    title: "Built in the open",
    body: "We share progress as it happens — devlogs, playtests and rough edges included. Player feedback shapes what ships.",
  },
];
