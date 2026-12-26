const themeColor = (variable) => {
  const color = /^(var|color-mix)\(/.test(variable) ? variable : `var(${variable})`;
  return ({ opacityValue }) => {
    if (opacityValue === undefined || opacityValue === "1") return color;
    const amount = Number.isNaN(Number(opacityValue))
      ? `calc(${opacityValue} * 100%)`
      : `${Math.round(Number(opacityValue) * 100)}%`;
    return `color-mix(in srgb, ${color} ${amount}, transparent)`;
  };
};

export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: themeColor("--bg-main"),
        foreground: themeColor("--text-main"),
        card: themeColor("var(--card-bg, var(--bg-secondary))"),
        primary: { DEFAULT: themeColor("--accent"), foreground: themeColor("--bg-main") },
        secondary: themeColor("--bg-secondary"),
        muted: { DEFAULT: themeColor("--bg-secondary"), foreground: themeColor("color-mix(in srgb, var(--text-main) 70%, var(--bg-main))") },
        accent: themeColor("--accent"),
        accent2: themeColor("--accent2"),
        accent3: themeColor("--accent3"),
        accent4: themeColor("--accent4"),
        border: themeColor("--border"),
        input: themeColor("--border"),
        ring: themeColor("var(--focus-ring, var(--accent))"),
        destructive: themeColor("--error"),
        success: themeColor("var(--success, var(--accent))"),
        "retro-purple": "#7c5cbf",
        "retro-lavender": "#b9aee0",
        "retro-dark": "#6d6d6d",
        // Add more SNES colors if needed
      },
    },
  },
  plugins: [],
  safelist: [
    "text-accent",
    "hover:text-accent",
    "text-accent/80",
    "text-accent2",
    "hover:text-accent2",
    "text-accent2/80",
    "text-blue-600",
    "hover:text-blue-600",
    "text-blue-600/80",
    "text-accent4",
    "hover:text-accent4",
    "text-accent4/80",
  ],
};
