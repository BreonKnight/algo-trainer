export const THEMES = [
  "dracula",
  "solarized",
  "light",
  "nord",
  "snes",
  "ps2",
  "re2",
  "mh",
  "kingdom-hearts",
  "fortnite",
  "gen-x-soft-club",
] as const;

export const POLISHED_THEMES = ["gen-x-soft-club", "light", "nord", "dracula"] as const;

export type Theme = (typeof THEMES)[number];
