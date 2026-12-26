import { describe, expect, it } from "vitest";

import { TOPIC_GROUPS, topics } from "@/components/features/systemsDesign/topics";

const themed = /\b(monsters?|hunters?|hunts?|guild|palico|felyne|quests?|capcom)\b/i;
const OLD_CHAPTER_TITLES = [
  "Reliable, Scalable, and Maintainable Applications",
  "Data Models and Query Languages",
  "Storage and Retrieval",
  "Encoding and Evolution",
  "Partitioning",
  "The Trouble with Distributed Systems",
  "Consistency and Consensus",
  "Batch Processing",
  "Stream Processing",
  "The Future of Data Systems",
];
const bySlug = (slug: string) => topics.find((t) => t.slug === slug)!;
const plainText = (t: (typeof topics)[number]) => [
  t.title,
  t.summary,
  t.interview,
  t.check.question,
  t.check.answer,
  ...t.keyIdeas.map((k) => `${k.term} ${k.detail}`),
  ...t.takeaways,
  ...t.terms,
  ...t.examples,
  ...t.pitfalls,
  ...t.practices,
];

describe("Systems Design topics", () => {
  it("covers 16 interview topics once each, grouped in study order", () => {
    expect(topics).toHaveLength(16);
    expect(new Set(topics.map((t) => t.slug)).size).toBe(16);
    expect(TOPIC_GROUPS).toEqual([
      "Foundations",
      "Storing data",
      "Scaling data",
      "Moving data",
      "Staying up",
    ]);
    for (const t of topics) expect(TOPIC_GROUPS).toContain(t.group);
    const groupOrder = topics.map((t) => TOPIC_GROUPS.indexOf(t.group));
    expect(groupOrder).toEqual([...groupOrder].sort((a, b) => a - b));
  });

  it("covers the topics interviews ask about", () => {
    for (const slug of [
      "requirements-and-estimates",
      "load-balancing",
      "caching",
      "replication",
      "sharding",
      "consistency",
      "queues-and-streams",
      "rate-limiting",
    ]) {
      expect(bySlug(slug)).toBeTruthy();
    }
  });

  it("is organized by topic, not by the chapters of a book", () => {
    const titles = topics.map((t) => t.title);
    for (const old of OLD_CHAPTER_TITLES) expect(titles).not.toContain(old);
    expect(JSON.stringify(topics)).not.toMatch(/Kleppmann|\bchapter\b/i);
  });

  it.each(topics.map((t) => [t.title, t] as const))("%s fills every section", (_title, t) => {
    for (const text of plainText(t)) {
      expect(text.trim()).not.toBe("");
      expect(text).not.toMatch(themed);
    }
    expect(t.keyIdeas.length).toBeGreaterThan(2);
    expect(t.takeaways.length).toBeGreaterThan(2);
    expect(t.pitfalls.length).toBeGreaterThan(2);
    expect(t.practices.length).toBeGreaterThan(2);
    expect(t.monsterHunter.title.trim()).not.toBe("");
    expect(t.monsterHunter.title).not.toBe(t.title);
    expect(t.monsterHunter.summary.length).toBeGreaterThan(150);
  });

  it("writes without dashes or hyphenated words", () => {
    for (const t of topics) {
      for (const text of [...plainText(t), t.monsterHunter.title, t.monsterHunter.summary]) {
        expect(text.replace(/Retry-After/g, ""), text).not.toMatch(/[–—]|[A-Za-z]-[A-Za-z]/);
      }
    }
  });

  it("keeps the facts straight", () => {
    const consistency = JSON.stringify(bySlug("consistency"));
    expect(consistency).toMatch(/linearizab/i);
    expect(consistency).not.toMatch(/linearizability\/serializability/i);
    expect(JSON.stringify(bySlug("transactions"))).toMatch(/serializab/i);
    expect(bySlug("consistency").terms.join(" ")).toMatch(/CAP/);
    expect(bySlug("data-models").terms.join(" ")).not.toMatch(/CAP/);
    expect(JSON.stringify(bySlug("latency-and-throughput"))).toMatch(/p99/);
  });
});
