import { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function MediaCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-testid="media-card"
      className={cn("bg-background rounded-2xl shadow-xl border-2 border-accent/30 p-6", className)}
    >
      {children}
    </div>
  );
}
