import { useState, useRef } from "react";

import { monsterHunterPatternsByCategory } from "@/components/features/algorithm-trainer/data/monster-hunter/monsterHunterPatternsCombined";
import { currentPatternName } from "@/components/features/algorithm-trainer/retired-patterns";
import { PatternKey } from "@/components/features/algorithm-trainer/types/types";

// Get all patterns in predefined order
const getOrderedPatterns = () => {
  return Object.values(monsterHunterPatternsByCategory).flat();
};

export function usePatternManager(requestedPattern?: string | null) {
  const orderedPatterns = getOrderedPatterns();
  const [selectedPattern, setSelectedPattern] = useState<PatternKey>(() => {
    const known = (name: string | null | undefined) =>
      name && orderedPatterns.includes(currentPatternName(name) as PatternKey)
        ? (currentPatternName(name) as PatternKey)
        : null;
    return (
      known(requestedPattern) ??
      known(localStorage.getItem("selectedPattern")) ??
      (orderedPatterns[0] as PatternKey)
    );
  });
  const [currentPatternIndex, setCurrentPatternIndex] = useState(() =>
    Math.max(0, orderedPatterns.indexOf(selectedPattern))
  );
  const patternHistoryRef = useRef<PatternKey[]>([]);
  const currentIndexRef = useRef<number>(-1);

  const handlePatternChange = (pattern: PatternKey) => {
    if (orderedPatterns.includes(pattern)) {
      setSelectedPattern(pattern);
      const newIndex = orderedPatterns.indexOf(pattern);
      setCurrentPatternIndex(newIndex);
      localStorage.setItem("selectedPattern", pattern);
      localStorage.setItem("currentPatternIndex", newIndex.toString());
    }
  };

  const nextPattern = () => {
    const currentIndex = orderedPatterns.indexOf(selectedPattern);
    const nextIndex = (currentIndex + 1) % orderedPatterns.length;
    const nextPattern = orderedPatterns[nextIndex] as PatternKey;
    if (selectedPattern !== nextPattern) {
      if (currentIndexRef.current < patternHistoryRef.current.length - 1) {
        patternHistoryRef.current = patternHistoryRef.current.slice(0, currentIndexRef.current + 1);
      }
      patternHistoryRef.current.push(nextPattern);
      currentIndexRef.current = patternHistoryRef.current.length - 1;

      setCurrentPatternIndex(nextIndex);
      localStorage.setItem("currentPatternIndex", nextIndex.toString());
      handlePatternChange(nextPattern);
    }
  };

  const randomPattern = () => {
    const randomIndex = Math.floor(Math.random() * orderedPatterns.length);
    const nextPattern = orderedPatterns[randomIndex] as PatternKey;
    if (selectedPattern !== nextPattern) {
      if (currentIndexRef.current < patternHistoryRef.current.length - 1) {
        patternHistoryRef.current = patternHistoryRef.current.slice(0, currentIndexRef.current + 1);
      }
      patternHistoryRef.current.push(nextPattern);
      currentIndexRef.current = patternHistoryRef.current.length - 1;

      setCurrentPatternIndex(randomIndex);
      localStorage.setItem("currentPatternIndex", randomIndex.toString());
      handlePatternChange(nextPattern);
    }
  };

  const previousPattern = () => {
    if (currentIndexRef.current > 0) {
      currentIndexRef.current--;
      const previousPattern = patternHistoryRef.current[currentIndexRef.current] as PatternKey;
      const previousIndex = orderedPatterns.indexOf(previousPattern);
      setCurrentPatternIndex(previousIndex);
      localStorage.setItem("currentPatternIndex", previousIndex.toString());
      handlePatternChange(previousPattern);
    }
  };

  return {
    selectedPattern,
    handlePatternChange,
    nextPattern,
    previousPattern,
    randomPattern,
    currentPatternIndex,
  };
}
