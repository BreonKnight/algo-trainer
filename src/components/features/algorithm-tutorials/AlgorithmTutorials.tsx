import { Link, Navigate, useParams } from "react-router-dom";

import {
  AlgorithmTutorial,
  TutorialsLayout,
} from "@/components/features/tutorials/AlgorithmTutorial";
import { findTutorial, tutorialCategories } from "@/components/features/tutorials/catalog";
import { Background } from "@/components/ui/background";

import { TutorialListItem } from "./TutorialListItem";

export function TutorialList() {
  return (
    <TutorialsLayout>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">All tutorials</h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
        Work through them in order, or open the one an interview problem calls for. Each page has
        the code in Python and JavaScript and ends with a quiz.
      </p>
      <div className="mt-6 space-y-6">
        {tutorialCategories.map(({ key, name, tutorials }) => (
          <section key={key} aria-labelledby={`tutorials-${key}`}>
            <div className="mb-3 flex items-baseline gap-2 border-b border-border pb-2">
              <h3 id={`tutorials-${key}`} className="text-base font-semibold text-foreground">
                {name}
              </h3>
              <span className="text-xs text-muted-foreground">{tutorials.length}</span>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {tutorials.map((tutorial) => (
                <li key={tutorial.id}>
                  <TutorialListItem tutorial={tutorial} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </TutorialsLayout>
  );
}

export function TutorialRoute() {
  const { algorithm } = useParams();
  const tutorial = findTutorial(algorithm);

  if (!algorithm) {
    return <Navigate to="/tutorials" replace />;
  }

  if (!tutorial) {
    return (
      <Background>
        <div className="mx-auto mt-16 max-w-xl rounded-xl border border-border bg-card p-8 text-center">
          <h1 className="mb-3 text-2xl font-semibold text-foreground">Tutorial Not Found</h1>
          <p className="mb-6 text-muted-foreground">
            There is no tutorial called &ldquo;{algorithm}&rdquo;. The full list has every topic.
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

  return <AlgorithmTutorial tutorial={tutorial} />;
}
