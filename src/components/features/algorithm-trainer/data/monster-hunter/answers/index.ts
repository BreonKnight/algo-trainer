import { PatternKey } from "@/components/features/algorithm-trainer/types/types";

import { algorithmsAnswers } from "./algorithms";
import { arrayAnswers } from "./array";
import { dataStructuresAnswers } from "./data-structures";
import { dynamicProgrammingAnswers } from "./dynamic-programming";
import { greedyAlgorithmsAnswers } from "./greedy-algorithms";
import { otherTechniquesAnswers } from "./other-techniques";
import { searchingAnswers } from "./searching";
import { sortingAnswers } from "./sorting";
import { stringsAnswers } from "./strings";
import type { MonsterHunterAnswer } from "./types";

export type { MonsterHunterAnswer } from "./types";

export const monsterHunterAnswers: Partial<Record<PatternKey, MonsterHunterAnswer>> = {
  ...arrayAnswers,
  ...searchingAnswers,
  ...sortingAnswers,
  ...dataStructuresAnswers,
  ...algorithmsAnswers,
  ...stringsAnswers,
  ...dynamicProgrammingAnswers,
  ...greedyAlgorithmsAnswers,
  ...otherTechniquesAnswers,
};
