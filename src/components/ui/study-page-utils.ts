import { useSearchParams } from "react-router-dom";

export function useTopicParam(slugs: string[]) {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("topic");
  const slug = requested && slugs.includes(requested) ? requested : slugs[0];
  const open = (target: string) => {
    setSearchParams({ topic: target });
    window.scrollTo?.({ top: 0 });
  };
  return [slug, open] as const;
}

export const chipClass =
  "inline-flex rounded-full border border-border px-3 py-1 text-xs text-foreground transition-colors hover:border-primary hover:bg-primary/10";
export const practiceChipClass =
  "inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground transition-colors hover:bg-primary/20";
