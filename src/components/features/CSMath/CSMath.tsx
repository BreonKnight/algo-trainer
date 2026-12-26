import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { CATEGORIES, allConcepts, conceptView } from "@/components/features/CSMath/concepts";
import { symbols } from "@/components/features/CSMath/symbols";
import type { Concept } from "@/components/features/CSMath/types";
import { problems } from "@/components/features/interview/problems";
import { Background } from "@/components/ui/background";
import { Button } from "@/components/ui/button";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";
import { trainerHref } from "@/lib/study-links";
import { cn } from "@/lib/utils";

const SYMBOLS = "symbols";
const pages = [...allConcepts.map((c) => c.slug), SYMBOLS];
const problemTitles = new Map(problems.map((p) => [p.id, p.title]));
const titleFor = (slug: string) => allConcepts.find((c) => c.slug === slug)?.title ?? slug;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function ConceptPage({
  concept,
  monsterHunter,
  revealed,
  onReveal,
}: {
  concept: Concept;
  monsterHunter: boolean;
  revealed: boolean;
  onReveal: (open: boolean) => void;
}) {
  const view = conceptView(concept, monsterHunter);
  const position = allConcepts.indexOf(concept) + 1;

  return (
    <>
      <p className="label-echo text-xs text-muted-foreground">
        Topic {position} of {allConcepts.length}
      </p>
      <p className="mt-1 text-xs font-medium text-muted-foreground">{concept.category}</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{view.title}</h2>
      <p className="mt-3 max-w-prose leading-relaxed text-foreground">{concept.idea}</p>

      <Section title={view.exampleHeading}>
        <p className="max-w-prose leading-relaxed text-foreground">{view.example}</p>
      </Section>

      <Section title="Notation">
        <pre className="whitespace-pre-wrap break-words rounded-md border border-border bg-secondary/60 p-4 font-mono text-sm leading-relaxed text-foreground">
          {concept.notation}
        </pre>
        <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
          {concept.breakdown.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Section>

      <Section title="In interviews">
        <p className="max-w-prose leading-relaxed text-foreground">{concept.interview}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {concept.patterns.map((pattern) => (
            <li key={pattern}>
              <Link
                to={trainerHref(pattern)}
                className="inline-flex rounded-full border border-border px-3 py-1 text-xs text-foreground transition-colors hover:border-primary hover:bg-primary/10"
              >
                {pattern} in the trainer
              </Link>
            </li>
          ))}
          {concept.problems.map((id) => (
            <li key={id}>
              <Link
                to={`/interview/${id}`}
                className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground transition-colors hover:bg-primary/20"
              >
                Practice: {problemTitles.get(id)}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Check yourself">
        <div className="rounded-md border border-border p-4">
          <p className="leading-relaxed text-foreground">{concept.check.question}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            aria-expanded={revealed}
            onClick={() => onReveal(!revealed)}
          >
            {revealed ? "Hide answer" : "Show answer"}
          </Button>
          {revealed && (
            <p className="mt-3 border-l-2 border-primary pl-3 leading-relaxed text-foreground">
              {concept.check.answer}
            </p>
          )}
        </div>
      </Section>
    </>
  );
}

function SymbolPage({ openTopic }: { openTopic: (slug: string) => void }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = symbols.filter((s) =>
    [s.symbol, s.name, s.meaning].some((text) => text.toLowerCase().includes(q))
  );

  return (
    <>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Symbol reference</h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
        The notation used in CLRS and in these topics, with one example each. Select a name to open
        its topic.
      </p>
      <div className="relative mt-4 max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Search symbols"
          placeholder="Search symbols"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-10 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-2 pr-3 font-medium">
                Symbol
              </th>
              <th scope="col" className="py-2 pr-3 font-medium">
                Name
              </th>
              <th scope="col" className="py-2 pr-3 font-medium">
                Meaning
              </th>
              <th scope="col" className="py-2 font-medium">
                Example
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((s) => (
              <tr key={s.symbol} className="border-b border-border/60 align-top">
                <td className="whitespace-nowrap py-2 pr-3 font-mono text-base text-foreground">
                  {s.symbol}
                </td>
                <td className="py-2 pr-3 text-foreground">
                  {s.topic ? (
                    <button
                      type="button"
                      onClick={() => openTopic(s.topic!)}
                      title={`Open ${titleFor(s.topic)}`}
                      className="bg-transparent p-0 text-left text-foreground underline decoration-primary/50 underline-offset-2 hover:decoration-primary"
                    >
                      {s.name}
                    </button>
                  ) : (
                    s.name
                  )}
                </td>
                <td className="py-2 pr-3 text-muted-foreground">{s.meaning}</td>
                <td className="py-2 font-mono text-foreground">{s.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && (
          <p className="py-6 text-sm text-muted-foreground">No symbol matches “{query}”.</p>
        )}
      </div>
    </>
  );
}

export default function CSMath() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { enabled: monsterHunter } = useMonsterHunterMode();
  const [revealedSlug, setRevealedSlug] = useState<string | null>(null);

  const requested = searchParams.get("topic");
  const slug = requested && pages.includes(requested) ? requested : pages[0];
  const index = pages.indexOf(slug);
  const concept = allConcepts.find((c) => c.slug === slug);
  const pageTitle = (s: string) => {
    const c = allConcepts.find((x) => x.slug === s);
    return c ? conceptView(c, monsterHunter).title : "Symbol reference";
  };
  const previous = pages[index - 1];
  const next = pages[index + 1];

  const openTopic = (target: string) => {
    setSearchParams({ topic: target });
    window.scrollTo?.({ top: 0 });
  };

  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">CS Math</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              The math behind algorithm analysis, with the interview problems that use it.
            </p>
          </div>
          <MonsterHunterToggle className="flex-wrap" />
        </header>

        <div className="mb-4 lg:hidden">
          <label htmlFor="cs-math-topic" className="sr-only">
            Topic
          </label>
          <select
            id="cs-math-topic"
            value={slug}
            onChange={(e) => openTopic(e.target.value)}
            className="h-10 w-full rounded-md border border-border bg-card px-3 text-sm text-foreground"
          >
            {CATEGORIES.map((category) => (
              <optgroup key={category} label={category}>
                {allConcepts
                  .filter((c) => c.category === category)
                  .map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pageTitle(c.slug)}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value={SYMBOLS}>Symbol reference</option>
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <nav aria-label="Topics" className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] space-y-3 overflow-y-auto rounded-lg border border-border bg-card p-2">
              {CATEGORIES.map((category) => (
                <div key={category}>
                  <p className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {category}
                  </p>
                  <ul className="space-y-0.5">
                    {allConcepts
                      .filter((c) => c.category === category)
                      .map((c) => (
                        <li key={c.slug}>
                          <NavButton
                            active={c.slug === slug}
                            label={pageTitle(c.slug)}
                            onClick={() => openTopic(c.slug)}
                          />
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div className="border-t border-border pt-2">
                <NavButton
                  active={slug === SYMBOLS}
                  label="Symbol reference"
                  onClick={() => openTopic(SYMBOLS)}
                />
              </div>
            </div>
          </nav>

          <article
            className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-6"
            data-label={
              concept
                ? `TOPIC ${String(index + 1).padStart(2, "0")} / ${allConcepts.length}`
                : "REFERENCE"
            }
          >
            {concept ? (
              <ConceptPage
                concept={concept}
                monsterHunter={monsterHunter}
                revealed={revealedSlug === concept.slug}
                onReveal={(open) => setRevealedSlug(open ? concept.slug : null)}
              />
            ) : (
              <SymbolPage openTopic={openTopic} />
            )}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={!previous}
                onClick={() => previous && openTopic(previous)}
                aria-label={previous ? `Previous: ${pageTitle(previous)}` : "Previous"}
                className="max-w-[48%] gap-1"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="truncate">{previous ? pageTitle(previous) : "Previous"}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={!next}
                onClick={() => next && openTopic(next)}
                aria-label={next ? `Next: ${pageTitle(next)}` : "Next"}
                className="max-w-[48%] gap-1"
              >
                <span className="truncate">{next ? pageTitle(next) : "Next"}</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </Button>
            </div>
          </article>
        </div>
      </div>
    </Background>
  );
}

function NavButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "w-full rounded-md px-3 py-1.5 text-left text-sm transition-colors",
        active
          ? "bg-primary/15 font-medium text-foreground"
          : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
