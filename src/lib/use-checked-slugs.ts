import { useEffect, useState } from "react";

import { allTutorials, isTutorialDone } from "@/components/features/tutorials/catalog";
import { STUDY_EVENT } from "@/lib/study-plan";
import { type CheckPage, checkedSlugs } from "@/lib/study-state";

function useStudyValue<T>(read: () => T) {
  const [value, setValue] = useState(read);
  useEffect(() => {
    const refresh = () => setValue(read());
    window.addEventListener(STUDY_EVENT, refresh);
    return () => window.removeEventListener(STUDY_EVENT, refresh);
  }, [read]);
  return value;
}

const readers = {
  "algo-guide": () => checkedSlugs("algo-guide"),
  "cs-math": () => checkedSlugs("cs-math"),
  "systems-design": () => checkedSlugs("systems-design"),
} satisfies Record<CheckPage, () => string[]>;

export const useCheckedSlugs = (page: CheckPage) => useStudyValue(readers[page]);

const readDoneTutorials = () => allTutorials.filter((t) => isTutorialDone(t.id)).map((t) => t.id);

export const useDoneTutorials = () => useStudyValue(readDoneTutorials);
