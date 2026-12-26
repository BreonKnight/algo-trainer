import "./App.css";
import { Suspense, lazy, memo, useMemo } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";

import { NotFoundPage } from "@/app/NotFoundPage";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { TopBar } from "@/components/features/algorithm-trainer/components/layout/TopBar";
import { useTheme } from "@/components/theme/use-theme";
import { Navigation } from "@/components/ui/navigation";
import { usesFloatingPlayer } from "@/lib/page-chrome";
import { toasterTheme } from "@/lib/toaster-theme";

// Lazy load components
const AboutPage = lazy(() => import("@/app/AboutPage"));
const DesignSystemPage = lazy(() => import("@/app/DesignSystemPage"));
const Practice = lazy(() => import("@/components/features/practice/Practice"));
const PatternManagement = lazy(() => import("@/components/layouts/admin/PatternManagement"));
const AlgorithmTrainer = lazy(
  () => import("@/components/features/algorithm-trainer/components/core/AlgorithmTrainer")
);
const InterviewList = lazy(() => import("@/components/features/interview/InterviewList"));
const ProblemView = lazy(() => import("@/components/features/interview/ProblemView"));
const AlgoGuide = lazy(() => import("@/components/features/algorithm-practice/AlgoGuide"));
const SystemsDesign = lazy(() => import("@/components/features/systemsDesign/SystemsDesign"));
const CSMath = lazy(() => import("@/components/features/CSMath/CSMath"));
const PythonTechniques = lazy(
  () => import("@/components/features/algorithm-trainer/components/core/PythonTechniques")
);
const ProgressView = lazy(() => import("@/components/features/progress/ProgressView"));
const AlgorithmComparison = lazy(
  () => import("@/components/features/algorithm-trainer/components/core/AlgorithmComparison")
);
const TutorialRoute = lazy(() =>
  import("@/components/features/algorithm-tutorials/AlgorithmTutorials").then((m) => ({
    default: m.TutorialRoute,
  }))
);
const TutorialList = lazy(() =>
  import("@/components/features/algorithm-tutorials/AlgorithmTutorials").then((m) => ({
    default: m.TutorialList,
  }))
);

// Log the imported data structure
//console.log("Imported tutorials data:", tutorialsData);
//console.log("Categories:", Object.keys(tutorialsData));
const AppContent = memo(function AppContent() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const floatingPlayer = usesFloatingPlayer(pathname);
  const showTimer = pathname.startsWith("/algorithm-trainer") || pathname.startsWith("/practice");
  const routeElements = useMemo(
    () => (
      <Routes>
        <Route
          path="/"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">Loading...</div>
              }
            >
              <InterviewList />
            </Suspense>
          }
        />
        <Route
          path="/interview"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">Loading...</div>
              }
            >
              <InterviewList />
            </Suspense>
          }
        />
        <Route
          path="/interview/:problemId"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading problem...
                </div>
              }
            >
              <ProblemView />
            </Suspense>
          }
        />
        <Route
          path="/progress"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading progress view...
                </div>
              }
            >
              <ProgressView />
            </Suspense>
          }
        />
        <Route path="/tutorials" element={<TutorialList />} />
        <Route path="/tutorials/:algorithm" element={<TutorialRoute />} />
        <Route
          path="/python-techniques"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading Python techniques...
                </div>
              }
            >
              <PythonTechniques />
            </Suspense>
          }
        />
        <Route
          path="/practice"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading practice environment...
                </div>
              }
            >
              <Practice />
            </Suspense>
          }
        />
        <Route
          path="/systems-design"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading systems design...
                </div>
              }
            >
              <SystemsDesign />
            </Suspense>
          }
        />
        <Route
          path="/algorithm-trainer"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading algorithm trainer...
                </div>
              }
            >
              <AlgorithmTrainer />
            </Suspense>
          }
        />
        <Route
          path="/algo-guide"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading algorithm guide...
                </div>
              }
            >
              <AlgoGuide />
            </Suspense>
          }
        />
        <Route
          path="/algorithm-comparison"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading algorithm comparison...
                </div>
              }
            >
              <AlgorithmComparison />
            </Suspense>
          }
        />
        <Route
          path="/cs-math"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading CS Math...
                </div>
              }
            >
              <CSMath />
            </Suspense>
          }
        />
        {import.meta.env.DEV && (
          <Route
            path="/admin/patterns"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-[50vh] items-center justify-center">Loading...</div>
                }
              >
                <PatternManagement />
              </Suspense>
            }
          />
        )}
        <Route
          path="/about"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">Loading...</div>
              }
            >
              <AboutPage />
            </Suspense>
          }
        />
        <Route
          path="/design-system"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  Loading design system...
                </div>
              }
            >
              <DesignSystemPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    ),
    []
  );

  return (
    <div className="flex w-full flex-1 flex-col bg-main">
      <Navigation />
      <div className="flex flex-1 flex-col pt-16">
        <TopBar compact={floatingPlayer} showTimer={showTimer} />
        <main className={floatingPlayer ? "flex-1 pb-24 pt-4" : "flex-1 pt-4"}>
          {routeElements}
        </main>
      </div>
      <Toaster position="bottom-left" richColors theme={toasterTheme(theme)} />
    </div>
  );
});

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="flex min-h-screen flex-col bg-background">
          <div className="container mx-auto flex flex-1 flex-col">
            <AppContent />
            <div className="flex-none py-3 text-center text-sm text-secondary">
              Created by{" "}
              <a
                href="https://breon.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent3 hover:text-accent transition-colors"
              >
                Breon
              </a>
            </div>
          </div>
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
