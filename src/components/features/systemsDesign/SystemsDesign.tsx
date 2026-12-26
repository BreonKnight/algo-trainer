import { useMonsterHunterMode } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";
import { CheckYourself, Section, StudyLayout } from "@/components/ui/study-page";
import { useTopicParam } from "@/components/ui/study-page-utils";
import { useCheckedSlugs } from "@/lib/use-checked-slugs";

import { TOPIC_GROUPS, topics } from "./topics";
import type { Topic } from "./topics";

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

function TopicPage({ topic, monsterHunter }: { topic: Topic; monsterHunter: boolean }) {
  return (
    <>
      <p className="text-xs font-medium text-muted-foreground">{topic.group}</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
        {monsterHunter ? topic.monsterHunter.title : topic.title}
      </h2>
      {monsterHunter && (
        <div className="mt-3 max-w-prose rounded-lg border border-border bg-secondary/40 p-3 text-sm leading-relaxed">
          <p className="text-xs text-muted-foreground">The Monster Hunter version</p>
          <p className="mt-1 text-foreground">{topic.monsterHunter.summary}</p>
          <p className="mt-2 text-xs text-muted-foreground">The notes on {topic.title} follow.</p>
        </div>
      )}
      <p className="mt-3 max-w-prose leading-relaxed text-foreground">{topic.summary}</p>

      <Section title="Key ideas">
        <dl className="max-w-prose space-y-3">
          {topic.keyIdeas.map((idea) => (
            <div key={idea.term}>
              <dt className="font-medium text-foreground">{idea.term}</dt>
              <dd className="mt-0.5 leading-relaxed text-muted-foreground">{idea.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Takeaways">
        <List items={topic.takeaways} />
      </Section>

      <Section title="Terms to know">
        <ul className="flex flex-wrap gap-1.5">
          {topic.terms.map((term) => (
            <li key={term} className="rounded-md bg-secondary px-2 py-0.5 text-xs text-foreground">
              {term}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="In interviews">
        <p className="max-w-prose leading-relaxed text-foreground">{topic.interview}</p>
        <p className="mt-3 text-xs text-muted-foreground">Examples worth sketching:</p>
        <List items={topic.examples} />
      </Section>

      <Section title="Pitfalls">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Avoid</p>
            <List items={topic.pitfalls} />
          </div>
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">Do instead</p>
            <List items={topic.practices} />
          </div>
        </div>
      </Section>

      <CheckYourself key={topic.slug} {...topic.check} page="systems-design" slug={topic.slug} />

      <p className="mt-8 text-xs text-muted-foreground">
        Further reading: Martin Kleppmann,{" "}
        <a
          href={BOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="italic underline underline-offset-2"
        >
          Designing Data-Intensive Applications
        </a>{" "}
        (O&apos;Reilly Media, 2017), which goes much deeper on storage, replication and consistency.
      </p>
    </>
  );
}

export default function SystemsDesign() {
  const checked = useCheckedSlugs("systems-design");
  const { enabled: monsterHunter } = useMonsterHunterMode();
  const [slug, openTopic] = useTopicParam(topics.map((t) => t.slug));
  const topic = topics.find((t) => t.slug === slug)!;
  const index = topics.indexOf(topic);
  const groups = TOPIC_GROUPS.map((group) => ({
    label: group,
    items: topics.filter((t) => t.group === group).map((t) => ({ slug: t.slug, title: t.title })),
  }));

  return (
    <StudyLayout
      title="Systems Design"
      description="The building blocks that come up in system design interviews, one topic at a time, with the terms, trade offs and questions to expect."
      headerExtra={<MonsterHunterToggle className="flex-wrap" />}
      groups={groups}
      current={slug}
      completed={checked}
      onOpen={openTopic}
      label={`TOPIC ${String(index + 1).padStart(2, "0")} / ${topics.length}`}
    >
      <TopicPage topic={topic} monsterHunter={monsterHunter} />
    </StudyLayout>
  );
}
