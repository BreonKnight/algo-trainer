import { Check, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  allTutorials,
  categoryOf,
  findTutorial,
  isTutorialDone,
  setTutorialDone,
  tutorialCategories,
} from "@/components/features/tutorials/catalog";
import type { QuizQuestion, Tutorial } from "@/components/features/tutorials/catalog";
import { CodeBlock } from "@/components/ui/code-block";
import { Section, StudyLayout } from "@/components/ui/study-page";
import { chipClass, practiceChipClass } from "@/components/ui/study-page-utils";
import { problemsForTutorial, trainerHref, trainerPatternForTutorial } from "@/lib/study-links";
import { nextStepFor, reviewDueAt } from "@/lib/study-plan";
import { loadStudyState, saveQuizResult, studyCatalog } from "@/lib/study-state";
import { cn } from "@/lib/utils";

export type { QuizQuestion, Tutorial };

type Language = "python" | "javascript";
const LANGUAGES: { id: Language; name: string }[] = [
  { id: "python", name: "Python" },
  { id: "javascript", name: "JavaScript" },
];

const level = (difficulty: string) => difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

const toggleClass = (on: boolean) =>
  cn(
    "rounded-md border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    on
      ? "border-primary bg-primary/15 text-foreground"
      : "border-border bg-transparent text-muted-foreground hover:text-foreground"
  );

function DoneButton({ id }: { id: string }) {
  const [done, setDone] = useState(() => isTutorialDone(id));
  return (
    <button
      type="button"
      aria-pressed={done}
      onClick={() => {
        setTutorialDone(id, !done);
        setDone(!done);
      }}
      className={cn(toggleClass(done), "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm")}
    >
      <Check className={cn("h-4 w-4", done ? "opacity-100" : "opacity-30")} aria-hidden="true" />
      Mark as done
    </button>
  );
}

const DAY = 24 * 60 * 60 * 1000;

const reviewWhen = (dueAt: number, now: number) => {
  const days = Math.round((dueAt - now) / DAY);
  return days <= 1 ? "tomorrow" : `in ${days} days`;
};

const STEP_VERB = { review: "Review", quiz: "Quiz", practice: "Solve", learn: "Learn" };

function QuizFollowUp({
  tutorialId,
  dueAt,
  now,
}: {
  tutorialId: string;
  dueAt: number;
  now: number;
}) {
  const next = nextStepFor(tutorialId, loadStudyState(), studyCatalog);
  return (
    <div className="w-full space-y-1 text-sm text-muted-foreground">
      <p>This quiz comes back for review {reviewWhen(dueAt, now)}.</p>
      {next && (
        <Link
          to={next.to}
          className="inline-block text-foreground underline decoration-primary/50 underline-offset-2 hover:decoration-primary"
        >
          Up next: {STEP_VERB[next.kind]} {next.label}
        </Link>
      )}
    </div>
  );
}

function Quiz({ tutorialId, questions }: { tutorialId: string; questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState<{ dueAt: number; now: number } | null>(null);
  const score = questions.filter((q) => answers[q.id] === q.correctAnswer).length;

  return (
    <div className="space-y-5">
      {questions.map((q, n) => (
        <fieldset key={q.id} className="rounded-lg border border-border p-4">
          <legend className="px-1 text-sm font-medium text-foreground">
            {n + 1}. {q.question}
          </legend>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {q.options.map((option, i) => {
              const chosen = answers[q.id] === i;
              const right = checked && i === q.correctAnswer;
              const wrong = checked && chosen && i !== q.correctAnswer;
              return (
                <label
                  key={option}
                  className={cn(
                    "flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm text-foreground",
                    right
                      ? "border-success bg-success/10"
                      : wrong
                        ? "border-destructive bg-destructive/10"
                        : chosen
                          ? "border-primary/60"
                          : "border-border hover:bg-secondary/40",
                    checked && "cursor-default"
                  )}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={chosen}
                    disabled={checked}
                    onChange={() => setAnswers({ ...answers, [q.id]: i })}
                    className="accent-[var(--accent)]"
                  />
                  <span className="flex-1">{option}</span>
                  {right && <span className="text-xs text-muted-foreground">Correct answer</span>}
                  {wrong && <span className="text-xs text-muted-foreground">Your answer</span>}
                </label>
              );
            })}
          </div>
          {checked && (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{q.explanation}</p>
          )}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        {checked ? (
          <>
            <p className="text-sm font-medium text-foreground" role="status">
              {score} of {questions.length} correct
            </p>
            <button
              type="button"
              className={toggleClass(false)}
              onClick={() => {
                setAnswers({});
                setChecked(false);
                setSaved(null);
              }}
            >
              Try again
            </button>
            {saved && <QuizFollowUp tutorialId={tutorialId} {...saved} />}
          </>
        ) : (
          <button
            type="button"
            className={cn(toggleClass(true), "disabled:cursor-not-allowed disabled:opacity-50")}
            disabled={Object.keys(answers).length < questions.length}
            onClick={() => {
              const now = Date.now();
              const result = saveQuizResult(tutorialId, score, questions.length, now);
              setSaved({ dueAt: reviewDueAt(result), now });
              setChecked(true);
            }}
          >
            Check answers
          </button>
        )}
      </div>
    </div>
  );
}

function TutorialPage({ tutorial }: { tutorial: Tutorial }) {
  const [language, setLanguage] = useState<Language>("python");
  const pattern = trainerPatternForTutorial[tutorial.id];
  const problems = problemsForTutorial(tutorial.id);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#quiz") document.getElementById("quiz")?.scrollIntoView({ block: "start" });
  }, [hash, tutorial.id]);

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            {categoryOf(tutorial.id)} · {level(tutorial.difficulty)} ·
            <Clock className="h-3 w-3" aria-hidden="true" />
            {tutorial.duration} min
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
            {tutorial.title}
          </h2>
        </div>
        <DoneButton key={tutorial.id} id={tutorial.id} />
      </div>

      {tutorial.prerequisites.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Helps to know first:{" "}
          {tutorial.prerequisites.map((id, i) => (
            <span key={id}>
              {i > 0 && ", "}
              <Link
                to={`/tutorials/${id}`}
                className="text-foreground underline decoration-primary/50 underline-offset-2 hover:decoration-primary"
              >
                {findTutorial(id)?.title ?? id}
              </Link>
            </span>
          ))}
        </p>
      )}

      <p className="mt-3 max-w-prose leading-relaxed text-foreground">{tutorial.description}</p>

      {tutorial.videoUrl && (
        <div className="mt-5 aspect-video overflow-hidden rounded-lg border border-border">
          <iframe
            title={`${tutorial.title} video`}
            src={tutorial.videoUrl}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <Section title="Code">
        <div role="group" aria-label="Language" className="mb-3 flex gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={language === l.id}
              onClick={() => setLanguage(l.id)}
              className={toggleClass(language === l.id)}
            >
              {l.name}
            </button>
          ))}
        </div>
        {tutorial.pseudocode && (
          <>
            <p className="mb-1.5 text-xs text-muted-foreground">Pseudocode</p>
            <CodeBlock code={tutorial.pseudocode} language="text" />
            <p className="mb-1.5 mt-4 text-xs text-muted-foreground">
              {LANGUAGES.find((l) => l.id === language)!.name}
            </p>
          </>
        )}
        <CodeBlock code={tutorial.implementations[language]} language={language} />
      </Section>

      <Section title="Practice">
        <div className="flex flex-wrap gap-2">
          {pattern && (
            <Link to={trainerHref(pattern)} className={chipClass}>
              {pattern} in the trainer
            </Link>
          )}
          {problems.length > 0 && (
            <nav aria-label="Practice problems" className="contents">
              {problems.map((p) => (
                <Link key={p.id} to={`/interview/${p.id}`} className={practiceChipClass}>
                  {p.title}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </Section>

      <Section title="Quiz" id="quiz">
        <Quiz key={tutorial.id} tutorialId={tutorial.id} questions={tutorial.quiz} />
      </Section>

      <p className="mt-8 text-xs text-muted-foreground">
        Further reading: <i>Introduction to Algorithms</i> by Cormen, Leiserson, Rivest and Stein,
        and <i>The Algorithm Design Manual</i> by Steven Skiena.
      </p>
    </>
  );
}

const OVERVIEW = "overview";
const groups = [
  { label: "Overview", items: [{ slug: OVERVIEW, title: "All tutorials" }] },
  ...tutorialCategories.map((c) => ({
    label: c.name,
    items: c.tutorials.map((t) => ({ slug: t.id, title: t.title })),
  })),
];

export function TutorialsLayout({
  current,
  children,
}: {
  current?: string;
  children: React.ReactNode;
}) {
  const navigate = useNavigate();
  const position = allTutorials.findIndex((t) => t.id === current) + 1;

  return (
    <StudyLayout
      title="Tutorials"
      description="One page per algorithm: how it works, code in Python and JavaScript, and a short quiz."
      groups={groups}
      current={current ?? OVERVIEW}
      onOpen={(id) => {
        navigate(id === OVERVIEW ? "/tutorials" : `/tutorials/${id}`);
        window.scrollTo?.({ top: 0 });
      }}
      label={
        position
          ? `TUTORIAL ${String(position).padStart(2, "0")} / ${allTutorials.length}`
          : "OVERVIEW"
      }
    >
      {children}
    </StudyLayout>
  );
}

export function AlgorithmTutorial({ tutorial }: { tutorial: Tutorial }) {
  return (
    <TutorialsLayout current={tutorial.id}>
      <TutorialPage tutorial={tutorial} />
    </TutorialsLayout>
  );
}
