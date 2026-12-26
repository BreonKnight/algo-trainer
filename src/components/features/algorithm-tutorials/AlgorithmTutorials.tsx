import { useState, useEffect, useCallback } from "react";
import { Link, useParams, Navigate } from "react-router-dom";

import type { PatternKey } from "@/components/features/algorithm-trainer/types/types";
import { AlgorithmTutorial } from "@/components/features/tutorials/AlgorithmTutorial";
import type { Tutorial } from "@/components/features/tutorials/AlgorithmTutorial";
import { Background } from "@/components/ui/background";
import tutorialsData from "@/data/tutorials.json";

import { TutorialListItem } from "./TutorialListItem";

interface RawTutorial {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  difficulty: string;
  duration: number;
  prerequisites: string[];
  implementations: {
    python: string;
    javascript: string;
  };
  quiz: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

interface TutorialsByCategory {
  [category: string]: RawTutorial[];
}

const CATEGORIES: [string, string][] = [
  ["sorting", "Sorting"],
  ["searching", "Searching"],
  ["graph", "Graphs"],
  ["dynamic-programming", "Dynamic Programming"],
  ["string", "Strings"],
  ["data-structures", "Data Structures"],
];

export function TutorialList() {
  const tutorials = tutorialsData as TutorialsByCategory;

  return (
    <Background>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2 sm:px-6">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">Tutorials</h1>
          <p className="mt-1 max-w-prose text-sm text-muted-foreground">
            One page per algorithm: how it works, code in Python and JavaScript, and a short quiz.
          </p>
        </header>

        <div className="space-y-10">
          {CATEGORIES.filter(([key]) => tutorials[key]?.length).map(([key, name]) => (
            <section key={key} aria-labelledby={`tutorials-${key}`}>
              <div className="mb-3 flex items-baseline gap-2 border-b border-border pb-2">
                <h2 id={`tutorials-${key}`} className="text-lg font-semibold text-foreground">
                  {name}
                </h2>
                <span className="text-xs text-muted-foreground">{tutorials[key].length}</span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tutorials[key].map((tutorial) => (
                  <li key={tutorial.id}>
                    <TutorialListItem tutorial={tutorial} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Background>
  );
}

export function TutorialRoute() {
  const { algorithm } = useParams();
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);

  const findMatchingTutorials = useCallback(() => {
    if (!algorithm) return [];

    const allTutorials: Tutorial[] = [];
    Object.entries(tutorialsData as TutorialsByCategory).forEach(([, categoryTutorials]) => {
      const matchingTutorials = categoryTutorials.filter((tutorial) => tutorial.id === algorithm);
      if (matchingTutorials.length > 0) {
        allTutorials.push(
          ...matchingTutorials.map((tutorial) => ({
            ...tutorial,
            difficulty: tutorial.difficulty as "beginner" | "intermediate" | "advanced",
          }))
        );
      }
    });
    return allTutorials;
  }, [algorithm]);

  useEffect(() => {
    const matchingTutorials = findMatchingTutorials();
    setTutorials(matchingTutorials);
  }, [findMatchingTutorials]);

  // If no algorithm is specified, redirect to tutorials list
  if (!algorithm) {
    return <Navigate to="/tutorials" replace />;
  }

  // If no tutorials found, show a "Not Found" message
  if (tutorials.length === 0) {
    return (
      <Background>
        <div className="mx-auto mt-16 max-w-xl rounded-xl border border-border bg-card p-8 text-center">
          <h1 className="mb-3 text-2xl font-semibold text-foreground">Tutorial Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            We couldn't find a tutorial for "{algorithm}". Please check the spelling or browse our
            available tutorials.
          </p>
          <Link
            to="/tutorials"
            className="inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Browse Tutorials
          </Link>
        </div>
      </Background>
    );
  }

  return (
    <Background>
      <AlgorithmTutorial algorithm={algorithm as PatternKey} tutorials={tutorials} />
    </Background>
  );
}
