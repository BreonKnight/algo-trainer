import { Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { CATEGORIES, allConcepts, conceptView } from "@/components/features/CSMath/concepts";
import { symbols } from "@/components/features/CSMath/symbols";
import type { Concept } from "@/components/features/CSMath/types";
import { problems } from "@/components/features/interview/problems";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";
import { CheckYourself, Section, StudyLayout } from "@/components/ui/study-page";
import { chipClass, practiceChipClass, useTopicParam } from "@/components/ui/study-page-utils";
import { trainerHref } from "@/lib/study-links";
import { useCheckedSlugs } from "@/lib/use-checked-slugs";

const SYMBOLS = "symbols";
const pages = [...allConcepts.map((c) => c.slug), SYMBOLS];
const problemTitles = new Map(problems.map((p) => [p.id, p.title]));
const titleFor = (slug: string) => allConcepts.find((c) => c.slug === slug)?.title ?? slug;

function ConceptPage({ concept, monsterHunter }: { concept: Concept; monsterHunter: boolean }) {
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
              <Link to={trainerHref(pattern)} className={chipClass}>
                {pattern} in the trainer
              </Link>
            </li>
          ))}
          {concept.problems.map((id) => (
            <li key={id}>
              <Link to={`/interview/${id}`} className={practiceChipClass}>
                Practice: {problemTitles.get(id)}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CheckYourself key={concept.slug} {...concept.check} page="cs-math" slug={concept.slug} />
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
  const checked = useCheckedSlugs("cs-math");
  const { enabled: monsterHunter } = useMonsterHunterMode();
  const [slug, openTopic] = useTopicParam(pages);
  const concept = allConcepts.find((c) => c.slug === slug);
  const groups = CATEGORIES.map((category) => ({
    label: category,
    items: allConcepts
      .filter((c) => c.category === category)
      .map((c) => ({ slug: c.slug, title: conceptView(c, monsterHunter).title })),
  }));

  return (
    <StudyLayout
      title="CS Math"
      description="The math behind algorithm analysis, with the interview problems that use it."
      headerExtra={<MonsterHunterToggle className="flex-wrap" />}
      groups={groups}
      extras={[{ slug: SYMBOLS, title: "Symbol reference" }]}
      current={slug}
      completed={checked}
      onOpen={openTopic}
      label={
        concept
          ? `TOPIC ${String(pages.indexOf(slug) + 1).padStart(2, "0")} / ${allConcepts.length}`
          : "REFERENCE"
      }
    >
      {concept ? (
        <ConceptPage concept={concept} monsterHunter={monsterHunter} />
      ) : (
        <SymbolPage openTopic={openTopic} />
      )}
    </StudyLayout>
  );
}
