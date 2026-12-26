import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

import {
  GUIDE_CATEGORIES,
  guideEntries,
  practiceTips,
} from "@/components/features/algorithm-practice/guide";
import type { GuideEntry } from "@/components/features/algorithm-practice/guide";
import { problems } from "@/components/features/interview/problems";
import { CodeBlock } from "@/components/ui/code-block";
import { CheckYourself, Section, StudyLayout } from "@/components/ui/study-page";
import { chipClass, practiceChipClass, useTopicParam } from "@/components/ui/study-page-utils";
import { trainerHref } from "@/lib/study-links";
import { useCheckedSlugs } from "@/lib/use-checked-slugs";

const TIPS = "how-to-practice";
const pages = [...guideEntries.map((e) => e.slug), TIPS];
const problemTitles = new Map(problems.map((p) => [p.id, p.title]));

function EntryPage({ entry }: { entry: GuideEntry }) {
  const position = guideEntries.indexOf(entry) + 1;
  return (
    <>
      <p className="label-echo text-xs text-muted-foreground">
        Algorithm {position} of {guideEntries.length}
      </p>
      <p className="mt-1 text-xs font-medium text-muted-foreground">{entry.category}</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{entry.name}</h2>
      <p className="mt-3 max-w-prose leading-relaxed text-foreground">{entry.what}</p>

      <Section title="When to reach for it">
        <p className="max-w-prose leading-relaxed text-foreground">{entry.why}</p>
        <p className="mt-3 text-xs text-muted-foreground">Words in a problem that point here:</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          {entry.clues.map((clue) => (
            <li
              key={clue}
              className="rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-foreground"
            >
              {clue}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How it works">
        <p className="max-w-prose leading-relaxed text-foreground">{entry.explanation}</p>
      </Section>

      <Section title="Code">
        <CodeBlock code={entry.code} />
      </Section>

      <Section title="Complexity">
        <dl className="grid gap-2 text-sm sm:grid-cols-[6rem_minmax(0,1fr)]">
          <dt className="font-medium text-foreground">Time</dt>
          <dd className="text-muted-foreground">{entry.time}</dd>
          <dt className="font-medium text-foreground">Space</dt>
          <dd className="text-muted-foreground">{entry.space}</dd>
        </dl>
      </Section>

      <Section title="Practice">
        <ul className="flex flex-wrap gap-2">
          {entry.patterns.map((pattern) => (
            <li key={pattern}>
              <Link to={trainerHref(pattern)} className={chipClass}>
                {pattern} in the trainer
              </Link>
            </li>
          ))}
          {entry.problems.map((id) => (
            <li key={id}>
              <Link to={`/interview/${id}`} className={practiceChipClass}>
                Practice: {problemTitles.get(id)}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-3 space-y-1.5 text-sm">
          {entry.leetCode.map((p) => (
            <li key={p.slug}>
              <a
                href={`https://leetcode.com/problems/${p.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground underline decoration-primary/50 underline-offset-2 hover:decoration-primary"
              >
                {p.title}
                <span className="text-xs text-muted-foreground no-underline">
                  LeetCode, {p.difficulty}
                </span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <CheckYourself key={entry.slug} {...entry.check} page="algo-guide" slug={entry.slug} />
    </>
  );
}

function TipsPage() {
  return (
    <>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">How to practice</h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Reading these pages is the start. These habits make the patterns stick.
      </p>
      {practiceTips.map((tip) => (
        <section key={tip.title} className="mt-6">
          <h3 className="text-lg font-semibold text-foreground">{tip.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{tip.desc}</p>
          <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 leading-relaxed text-foreground">
            {tip.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export default function AlgoGuide() {
  const checked = useCheckedSlugs("algo-guide");
  const [slug, openTopic] = useTopicParam(pages);
  const entry = guideEntries.find((e) => e.slug === slug);
  const groups = GUIDE_CATEGORIES.map((category) => ({
    label: category.name,
    items: guideEntries
      .filter((e) => e.category === category.name)
      .map((e) => ({ slug: e.slug, title: e.name })),
  }));

  return (
    <StudyLayout
      title="Algo Guide"
      description="The algorithms that come up most, the words in a problem that point to them, and code you can write from memory."
      groups={groups}
      extras={[{ slug: TIPS, title: "How to practice" }]}
      current={slug}
      completed={checked}
      onOpen={openTopic}
      label={
        entry
          ? `ALGORITHM ${String(pages.indexOf(slug) + 1).padStart(2, "0")} / ${guideEntries.length}`
          : "PRACTICE"
      }
    >
      {entry ? <EntryPage entry={entry} /> : <TipsPage />}
    </StudyLayout>
  );
}
