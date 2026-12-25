import {
  Sun,
  Moon,
  ChevronDown,
  Heart,
  Skull,
  Flame,
  Gamepad2,
  Snowflake,
  Star,
  Droplet,
  Check,
  Disc3,
  LucideProps,
} from "lucide-react";

import { THEMES } from "@/components/theme/theme-constants";
import { useTheme } from "@/components/theme/use-theme";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemedButton } from "@/components/ui/themed-button";
import { cn } from "@/lib/utils";

// Format theme name for display
const formatThemeName = (themeName: string) => {
  return themeName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

interface IconConfig {
  IconComponent: React.FC<LucideProps>;
  props?: LucideProps;
}

const themeTriggerIcons: Record<string, IconConfig> = {
  fortnite: { IconComponent: Star, props: { className: "h-4 w-4 text-yellow-400" } },
  light: { IconComponent: Moon, props: { className: "h-4 w-4 group-hover:animate-pulse" } },
  solarized: { IconComponent: Moon, props: { className: "h-4 w-4 group-hover:animate-pulse" } },
  nord: {
    IconComponent: Snowflake,
    props: { className: "h-4 w-4 text-[#88c0d0] group-hover:animate-spin" },
  },
  snes: {
    IconComponent: Star,
    props: { className: "h-4 w-4 text-[#ffa500] group-hover:animate-bounce" },
  },
  "gen-x-soft-club": { IconComponent: Disc3, props: { className: "h-4 w-4 text-sky-600" } },
  default: { IconComponent: Sun, props: { className: "h-4 w-4 group-hover:animate-pulse" } },
};

const themeItemIcons: Record<string, IconConfig> = {
  "kingdom-hearts": { IconComponent: Heart, props: { className: "h-4 w-4 text-pink-500" } },
  re2: { IconComponent: Skull, props: { className: "h-4 w-4 text-red-500" } },
  mh: { IconComponent: Flame, props: { className: "h-4 w-4 text-orange-500" } },
  ps2: { IconComponent: Gamepad2, props: { className: "h-4 w-4 text-blue-500" } },
  nord: { IconComponent: Snowflake, props: { className: "h-4 w-4 text-cyan-500" } },
  snes: { IconComponent: Star, props: { className: "h-4 w-4 text-yellow-500" } },
  dracula: { IconComponent: Droplet, props: { className: "h-4 w-4 text-purple-500" } },
  solarized: { IconComponent: Sun, props: { className: "h-4 w-4" } },
  fortnite: { IconComponent: Star, props: { className: "h-4 w-4 text-yellow-400" } },
  "gen-x-soft-club": { IconComponent: Disc3, props: { className: "h-4 w-4 text-sky-600" } },
  default: { IconComponent: Moon, props: { className: "h-4 w-4" } }, // Default for items, e.g., for 'light' theme
};

export function ThemeSelectorDropdown() {
  const { theme, setTheme } = useTheme();

  const { IconComponent: TriggerIcon, props: triggerIconProps = {} } =
    themeTriggerIcons[theme] || themeTriggerIcons.default;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ThemedButton
          variant="ghost"
          className="group h-8 rounded-md border border-border bg-transparent px-3 text-sm text-foreground shadow-none hover:bg-secondary flex items-center gap-2"
        >
          <TriggerIcon {...triggerIconProps} />
          <span className="font-medium">{formatThemeName(theme)}</span>
          <ChevronDown className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
        </ThemedButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={cn(
          "glassmorphism border border-border/40 shadow-2xl rounded-xl p-2 min-w-[180px] max-h-[60vh] overflow-y-auto backdrop-blur-lg bg-background/80"
        )}
        side="bottom"
        align="end"
      >
        {THEMES.map((t) => {
          const { IconComponent: ItemIcon, props: itemIconProps = {} } =
            themeItemIcons[t] || themeItemIcons.default;
          const isCurrentTheme = t === theme;
          // Use theme directly for fortnite check in item specific styles
          const fortniteSelectedItem = theme === "fortnite" && isCurrentTheme;

          return (
            <DropdownMenuItem
              key={t}
              onClick={() => setTheme(t)}
              className={cn(
                "flex items-center gap-2 cursor-pointer rounded-lg px-2 py-2 text-sm transition-all duration-150 border-l-4 border-transparent",
                isCurrentTheme
                  ? fortniteSelectedItem // Use specific check for fortnite when selected
                    ? "bg-accent/80 text-black border-l-accent shadow-lg"
                    : "bg-accent/80 text-foreground border-l-accent shadow-lg"
                  : "hover:bg-accent/30 hover:text-foreground focus:bg-accent/30 focus:text-foreground"
              )}
            >
              <ItemIcon {...itemIconProps} />
              <span className="flex-1 truncate">{formatThemeName(t)}</span>
              {isCurrentTheme && <Check className="h-4 w-4 text-accent2 ml-2 shrink-0" />}
              {isCurrentTheme && (
                <span className="ml-auto text-xs opacity-50 shrink-0">Current</span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
