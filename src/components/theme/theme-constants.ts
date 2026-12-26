export const THEMES = [
  "dracula",
  "solarized",
  "light",
  "nord",
  "16-bit",
  "memory-card",
  "survival-horror",
  "wilds",
  "starlight",
  "storm",
  "gen-x-soft-club",
] as const;

export const POLISHED_THEMES = ["gen-x-soft-club", "light", "nord", "dracula"] as const;

export type Theme = (typeof THEMES)[number];

const RENAMED_THEMES: Record<string, Theme> = {
  snes: "16-bit",
  ps2: "memory-card",
  re2: "survival-horror",
  mh: "wilds",
  "kingdom-hearts": "starlight",
  fortnite: "storm",
};

export function savedTheme(value: string | null): Theme | null {
  if (!value) return null;
  if ((THEMES as readonly string[]).includes(value)) return value as Theme;
  return RENAMED_THEMES[value] ?? null;
}

export function themeLabel(theme: string) {
  return theme
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
