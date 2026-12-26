import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Background } from "@/components/ui/background";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { pythonTechniques, splitIntoParts } from "@/data/pythonTechniques";
import { cn } from "@/lib/utils";

export default function PythonTechniques() {
  const [searchParams, setSearchParams] = useSearchParams();
  const found = pythonTechniques.findIndex((t) => t.slug === searchParams.get("topic"));
  const index = found === -1 ? 0 : found;
  const topic = pythonTechniques[index];
  const parts = splitIntoParts(topic.code);
  const [partIndex, setPartIndex] = useState(0);
  const part = parts[Math.min(partIndex, parts.length - 1)];
  const previous = pythonTechniques[index - 1];
  const next = pythonTechniques[index + 1];

  const openTopic = (slug: string) => {
    setSearchParams({ topic: slug });
    setPartIndex(0);
    window.scrollTo?.({ top: 0 });
  };

  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Python Techniques
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            The Python you reach for most in interview problems, one topic at a time.
          </p>
        </header>

        <div className="mb-4 lg:hidden">
          <label htmlFor="topic-select" className="sr-only">
            Topic
          </label>
          <select
            id="topic-select"
            value={topic.slug}
            onChange={(e) => openTopic(e.target.value)}
            className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground"
          >
            {pythonTechniques.map((t, i) => (
              <option key={t.slug} value={t.slug}>
                {i + 1}. {t.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <nav aria-label="Topics" className="hidden lg:block">
            <ol className="sticky top-20 space-y-0.5 rounded-lg border border-border bg-card p-2">
              {pythonTechniques.map((t, i) => (
                <li key={t.slug}>
                  <button
                    type="button"
                    onClick={() => openTopic(t.slug)}
                    aria-current={i === index ? "page" : undefined}
                    className={cn(
                      "w-full rounded-md px-3 py-2 text-left text-sm transition-colors",
                      i === index
                        ? "bg-primary/15 font-medium text-foreground"
                        : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                    )}
                  >
                    {t.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <article
            className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-6"
            data-label={`TOPIC ${String(index + 1).padStart(2, "0")} / ${pythonTechniques.length}`}
          >
            <p className="label-echo text-xs text-muted-foreground">
              Topic {index + 1} of {pythonTechniques.length}
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
              {topic.title}
            </h2>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
              {topic.description}
            </p>

            {parts.length > 1 && (
              <div role="tablist" aria-label="Parts" className="mt-5 flex flex-wrap gap-1.5">
                {parts.map((p, i) => (
                  <button
                    key={p.label + i}
                    type="button"
                    role="tab"
                    aria-selected={p === part}
                    onClick={() => setPartIndex(i)}
                    className={cn(
                      "max-w-full truncate rounded-full border px-3 py-1 text-xs transition-colors",
                      p === part
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {i + 1}. {p.label}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4">
              <CodeBlock code={part.code} />
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={!previous}
                onClick={() => previous && openTopic(previous.slug)}
                aria-label={previous ? `Previous: ${previous.title}` : "Previous"}
                className="max-w-[48%] gap-1"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">{previous ? previous.title : "Previous"}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!next}
                onClick={() => next && openTopic(next.slug)}
                aria-label={next ? `Next: ${next.title}` : "Next"}
                className="max-w-[48%] gap-1"
              >
                <span className="truncate">{next ? next.title : "Next"}</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </Button>
            </div>
          </article>
        </div>
      </div>
    </Background>
  );
}
