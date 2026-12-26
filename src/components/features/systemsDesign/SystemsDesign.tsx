import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";
import { CheckYourself, Section, StudyLayout } from "@/components/ui/study-page";
import { useTopicParam } from "@/components/ui/study-page-utils";
import { useCheckedSlugs } from "@/lib/use-checked-slugs";

import { BOOK_PARTS, chapters } from "./chapters";
import type { Chapter } from "./chapters";

const BOOK_URL =
  "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/";

function List({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose list-disc space-y-1.5 pl-5 leading-relaxed text-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ChapterPage({ chapter, monsterHunter }: { chapter: Chapter; monsterHunter: boolean }) {
  const part = BOOK_PARTS.find((p) => p.chapters.includes(chapter.number))!;
  return (
    <>
      <p className="text-xs font-medium text-muted-foreground">
        Chapter {chapter.number}, {part.name} · {chapter.difficulty} · {chapter.readingTime}
      </p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
        {monsterHunter ? chapter.monsterHunter.title : chapter.title}
      </h2>
      {monsterHunter && (
        <div className="mt-3 max-w-prose rounded-lg border border-border bg-secondary/40 p-3 text-sm leading-relaxed">
          <p className="text-xs text-muted-foreground">The Monster Hunter version</p>
          <p className="mt-1 text-foreground">{chapter.monsterHunter.summary}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            The book notes for {chapter.title} follow.
          </p>
        </div>
      )}
      <p className="mt-3 max-w-prose leading-relaxed text-foreground">{chapter.summary}</p>

      <Section title="Key ideas">
        <dl className="max-w-prose space-y-3">
          {chapter.keyIdeas.map((idea) => (
            <div key={idea.term}>
              <dt className="font-medium text-foreground">{idea.term}</dt>
              <dd className="mt-0.5 leading-relaxed text-muted-foreground">{idea.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Takeaways">
        <List items={chapter.takeaways} />
      </Section>

      <Section title="Terms to know">
        <ul className="flex flex-wrap gap-1.5">
          {chapter.terms.map((term) => (
            <li key={term} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-foreground">
              {term}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="In interviews">
        <p className="max-w-prose leading-relaxed text-foreground">{chapter.interview}</p>
        <p className="mt-3 text-xs text-muted-foreground">Examples worth sketching:</p>
        <List items={chapter.examples} />
      </Section>

      <Section title="Pitfalls">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Avoid</p>
            <List items={chapter.pitfalls} />
          </div>
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Do instead</p>
            <List items={chapter.practices} />
          </div>
        </div>
      </Section>

      <CheckYourself
        key={chapter.slug}
        {...chapter.check}
        page="systems-design"
        slug={chapter.slug}
      />

      <p className="mt-8 text-xs text-muted-foreground">
        Source: Martin Kleppmann,{" "}
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="italic underline underline-offset-2"
        >
          Designing Data-Intensive Applications
        </a>
        , O&apos;Reilly Media, 2017. These are study notes, not a substitute for the book.
      </p>
    </>
  );
}

export default function SystemsDesign() {
  const checked = useCheckedSlugs("systems-design");
  const { enabled: monsterHunter } = useMonsterHunterMode();
  const [slug, openChapter] = useTopicParam(chapters.map((c) => c.slug));
  const chapter = chapters.find((c) => c.slug === slug)!;
  const groups = BOOK_PARTS.map((part) => ({
    label: part.name,
    items: chapters
      .filter((c) => part.chapters.includes(c.number))
      .map((c) => ({ slug: c.slug, title: c.title })),
  }));

  return (
    <StudyLayout
      title="Designing Data-Intensive Applications"
      description="Chapter notes adapted from Martin Kleppmann's book, with the terms and questions that come up in system design interviews."
      headerExtra={<MonsterHunterToggle className="flex-wrap" />}
      groups={groups}
      current={slug}
      completed={checked}
      onOpen={openChapter}
      label={`CHAPTER ${String(chapter.number).padStart(2, "0")} / ${chapters.length}`}
    >
      <ChapterPage chapter={chapter} monsterHunter={monsterHunter} />
    </StudyLayout>
  );
}
