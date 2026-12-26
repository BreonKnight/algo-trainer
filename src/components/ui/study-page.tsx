import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useLocation } from "react-router-dom";

import { Background } from "@/components/ui/background";
import { Button } from "@/components/ui/button";
import { reviewDueAt, reviewWhen } from "@/lib/study-plan";
import { type CheckPage, saveCheckResult } from "@/lib/study-state";
import { cn } from "@/lib/utils";

export interface StudyItem {
  slug: string;
  title: string;
}

export interface StudyGroup {
  label: string;
  items: StudyItem[];
}

export function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-6 scroll-mt-24">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

export function CheckYourself({
  question,
  answer,
  page,
  slug,
}: {
  question: string;
  answer: string;
  page?: CheckPage;
  slug?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const [scheduled, setScheduled] = useState("");

  const rate = (gotIt: boolean) => {
    if (!page || !slug) return;
    const now = Date.now();
    const result = saveCheckResult(page, slug, gotIt, now);
    setScheduled(`This comes back for review ${reviewWhen(reviewDueAt(result), now)}.`);
  };

  return (
    <Section title="Check yourself" id="check">
      <div className="rounded-md border border-border p-4">
        <p className="leading-relaxed text-foreground">{question}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          aria-expanded={revealed}
          onClick={() => setRevealed(!revealed)}
        >
          {revealed ? "Hide answer" : "Show answer"}
        </Button>
        {revealed && (
          <p className="mt-3 border-l-2 border-primary pl-3 leading-relaxed text-foreground">
            {answer}
          </p>
        )}
        {revealed && page && slug && !scheduled && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>Did you get it?</span>
            <Button variant="outline" size="sm" onClick={() => rate(true)}>
              Got it
            </Button>
            <Button variant="outline" size="sm" onClick={() => rate(false)}>
              Not yet
            </Button>
          </div>
        )}
        {scheduled && (
          <p role="status" className="mt-3 text-sm text-muted-foreground">
            {scheduled}
          </p>
        )}
      </div>
    </Section>
  );
}

function NavButton({
  active,
  label,
  studied = false,
  onClick,
}: {
  active: boolean;
  label: string;
  studied?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex w-full items-center justify-between gap-2 rounded-md px-3 py-1.5 text-left text-sm transition-colors",
        active
          ? "bg-primary/15 font-medium text-foreground before:absolute before:-left-[9px] before:inset-y-1 before:w-0.5 before:rounded-full before:bg-primary"
          : "text-foreground/75 hover:bg-primary/10 hover:text-foreground"
      )}
    >
      <span>{label}</span>
      {studied && (
        <>
          <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="sr-only">, studied</span>
        </>
      )}
    </button>
  );
}

export function StudyLayout({
  title,
  description,
  headerExtra,
  groups,
  extras = [],
  current,
  completed = [],
  onOpen,
  label,
  children,
}: {
  title: string;
  description: string;
  headerExtra?: React.ReactNode;
  groups: StudyGroup[];
  extras?: StudyItem[];
  current: string;
  completed?: string[];
  onOpen: (slug: string) => void;
  label: string;
  children: React.ReactNode;
}) {
  const pickerId = useId();
  const pages = [...groups.flatMap((g) => g.items), ...extras];
  const index = pages.findIndex((p) => p.slug === current);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const studied = new Set(completed);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [hash, current]);

  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
          {headerExtra}
        </header>

        <div className="mb-4 lg:hidden">
          <label htmlFor={pickerId} className="sr-only">
            Topic
          </label>
          <select
            id={pickerId}
            value={current}
            onChange={(e) => onOpen(e.target.value)}
            className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground"
          >
            {groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                  </option>
                ))}
              </optgroup>
            ))}
            {extras.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <nav aria-label="Topics" className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] space-y-4 overflow-y-auto rounded-lg border border-border bg-card p-3">
              {groups.map((group, index) => (
                <div key={group.label}>
                  <p
                    id={`${pickerId}-group-${index}`}
                    className="px-1 pb-1.5 text-xs font-semibold uppercase tracking-wider text-foreground"
                  >
                    {group.label}
                  </p>
                  <ul
                    aria-labelledby={`${pickerId}-group-${index}`}
                    className="ml-1 space-y-0.5 border-l border-border pl-2"
                  >
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <NavButton
                          active={item.slug === current}
                          label={item.title}
                          studied={studied.has(item.slug)}
                          onClick={() => onOpen(item.slug)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {extras.length > 0 && (
                <div className="ml-1 space-y-0.5 border-t border-border pl-2 pt-3">
                  {extras.map((item) => (
                    <NavButton
                      key={item.slug}
                      active={item.slug === current}
                      label={item.title}
                      studied={studied.has(item.slug)}
                      onClick={() => onOpen(item.slug)}
                    />
                  ))}
                </div>
              )}
            </div>
          </nav>

          <article
            className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-6"
            data-label={label}
          >
            {children}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={!previous}
                onClick={() => previous && onOpen(previous.slug)}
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
                onClick={() => next && onOpen(next.slug)}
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
