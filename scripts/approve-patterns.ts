import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

import { monsterHunterAnswers } from "@/components/features/algorithm-trainer/data/monster-hunter/answers";
import { patterns } from "@/components/features/algorithm-trainer/patterns";

const FILE = "src/components/features/algorithm-trainer/patterns/pattern-reviews.json";
const all = patterns as Record<string, { implementation: string }>;
const stamp = (code: string) => createHash("sha256").update(code).digest("hex").slice(0, 12);

const names = process.argv.slice(2);
const unknown = names.filter((name) => !(name in all));
if (names.length === 0 || unknown.length > 0) {
  console.error(
    unknown.length
      ? `Unknown pattern: ${unknown.join(", ")}`
      : 'Name the patterns whose pseudocode and example you reviewed, e.g. npm run patterns:approve -- "Union Find"'
  );
  process.exit(1);
}

const reviews = JSON.parse(readFileSync(FILE, "utf8")) as Record<string, string>;
const themed = monsterHunterAnswers as Record<string, { implementation: string } | undefined>;
for (const name of names) {
  reviews[name] = stamp(all[name].implementation);
  const answer = themed[name];
  if (answer)
    reviews[`${name} (Monster Hunter)`] = stamp(
      `${all[name].implementation}\n${answer.implementation}`
    );
}
const sorted = Object.fromEntries(Object.entries(reviews).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(FILE, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Approved ${names.length} pattern${names.length === 1 ? "" : "s"}.`);
