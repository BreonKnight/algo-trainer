import { Switch } from "@headlessui/react";
import { PawPrint } from "lucide-react";

import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { cn } from "@/lib/utils";

export function MonsterHunterToggle({
  className,
  showNotice = true,
}: {
  className?: string;
  showNotice?: boolean;
}) {
  const { enabled, toggle } = useMonsterHunterMode();

  return (
    <Switch.Group>
      <div className={cn("flex items-center gap-3", className)}>
        <Switch.Label className="font-semibold text-sm select-none cursor-pointer text-foreground">
          Monster Hunter mode
        </Switch.Label>
        <Switch
          checked={enabled}
          onChange={(checked: boolean) => {
            if (checked !== enabled) toggle();
          }}
          className={cn(
            "relative inline-flex h-7 w-14 items-center rounded-full border border-border/50 transition-colors duration-300",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            enabled ? "bg-primary" : "bg-muted"
          )}
        >
          <span
            className={cn(
              "absolute left-0 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300",
              enabled ? "translate-x-[1.75rem]" : "translate-x-1"
            )}
          >
            {enabled && <PawPrint className="h-3 w-3 text-primary" aria-hidden="true" />}
          </span>
        </Switch>
        {showNotice && (
          <span className="text-xs italic text-muted-foreground">
            Unofficial fan content. Not affiliated with Capcom.
          </span>
        )}
      </div>
    </Switch.Group>
  );
}
