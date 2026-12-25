const LIGHT_THEMES = new Set(["light", "gen-x-soft-club"]);

export const toasterTheme = (theme: string): "light" | "dark" =>
  LIGHT_THEMES.has(theme) ? "light" : "dark";
