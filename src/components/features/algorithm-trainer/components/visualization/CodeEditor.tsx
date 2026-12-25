import { Check, Copy, Minus, Play, Plus } from "lucide-react";
import type * as monaco from "monaco-editor";
import { lazy, Suspense } from "react";
import { useRef, useEffect, useState, useMemo, useCallback } from "react";

import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import {
  draculaTheme,
  solarizedTheme,
  lightTheme,
  snesTheme,
  nordTheme,
  ps2Theme,
  re2Theme,
  mhTheme,
  kingdomHeartsTheme,
  fortniteTheme,
} from "@/lib/theme";

// Lazy load Monaco editor
const Editor = lazy(() => import("@monaco-editor/react"));

type Monaco = typeof monaco;

interface CodeEditorProps {
  userCode: string;
  setUserCode: (code: string) => void;
  errorLine?: number;
  onRunCode?: () => void;
  onShowAnswer?: () => void;
  onNextPattern?: () => void;
  onPrevPattern?: () => void;
}

export function CodeEditor({
  userCode,
  setUserCode,
  errorLine,
  onRunCode,
  onShowAnswer,
  onNextPattern,
  onPrevPattern,
}: CodeEditorProps) {
  const monacoRef = useRef<Monaco | null>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const onRunCodeRef = useRef(onRunCode);
  const [editorReady, setEditorReady] = useState(false);
  onRunCodeRef.current = onRunCode;
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  // Persistent user code
  useEffect(() => {
    const saved = localStorage.getItem("algo-trainer-user-code");
    if (saved && saved !== userCode) setUserCode(saved);
    // eslint-disable-next-line
  }, []);
  useEffect(() => {
    localStorage.setItem("algo-trainer-user-code", userCode);
  }, [userCode]);

  // Font size state
  const [fontSize, setFontSize] = useState(14);
  const minFont = 12,
    maxFont = 28;

  // Decorations for error highlighting
  const [decorations, setDecorations] = useState<string[]>([]);

  // Auto-focus editor
  useEffect(() => {
    if (editorRef.current) {
      requestAnimationFrame(() => {
        editorRef.current?.focus();
      });
    }
  }, [userCode]);

  // Handle keyboard shortcuts through Monaco's editor configuration
  useEffect(() => {
    if (!editorReady || !monacoRef.current || !editorRef.current) return;

    const editor = editorRef.current;
    const { KeyMod, KeyCode } = monacoRef.current;
    const runAction = editor.addAction({
      id: "algo-trainer.runCode",
      label: "Run Code",
      keybindings: [KeyMod.CtrlCmd | KeyCode.Enter],
      contextMenuGroupId: "navigation",
      contextMenuOrder: 1.5,
      run: function () {
        onRunCodeRef.current?.();
      },
    });

    // Update editor options
    editor.updateOptions({
      extraEditorClassName: "algo-trainer-editor",
      automaticLayout: true,
      minimap: { enabled: false },
      quickSuggestions: false,
      parameterHints: { enabled: false },
      suggestOnTriggerCharacters: false,
      acceptSuggestionOnEnter: "off",
      tabCompletion: "off",
    });

    return () => {
      // Clean up by removing the action
      runAction.dispose();
    };
  }, [editorReady]);

  // Handle error line highlighting
  useEffect(() => {
    if (monacoRef.current && editorRef.current && errorLine) {
      try {
        const newDecorations = editorRef.current.deltaDecorations(decorations, [
          {
            range: new monacoRef.current.Range(errorLine, 1, errorLine, 1),
            options: {
              isWholeLine: true,
              className: "bg-red-500/20",
              glyphMarginClassName: "bg-red-500",
              overviewRuler: {
                color: "rgba(239, 68, 68, 0.5)",
                position: monacoRef.current.editor.OverviewRulerLane.Full,
              },
            },
          },
        ]);
        setDecorations(newDecorations);
      } catch (e) {
        if (e instanceof Error && e.name !== "Canceled") {
          console.error("Error applying decorations:", e);
        }
        // If it's a 'Canceled' error, we intentionally swallow it.
      }
    }
  }, [errorLine, decorations]); // Added 'decorations' to dependency array

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "Enter") {
        onRunCode && onRunCode();
        e.preventDefault();
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        onShowAnswer && onShowAnswer();
        e.preventDefault();
      }
      if (e.ctrlKey && e.shiftKey && e.key === "[") {
        onPrevPattern && onPrevPattern();
        e.preventDefault();
      }
      if (e.ctrlKey && e.shiftKey && e.key === "]") {
        onNextPattern && onNextPattern();
        e.preventDefault();
      }
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "c") {
        navigator.clipboard.writeText(userCode);
        e.preventDefault();
      }
      if (e.ctrlKey && (e.key === "+" || e.key === "=")) {
        setFontSize((f) => Math.min(maxFont, f + 1));
        e.preventDefault();
      }
      if (e.ctrlKey && e.key === "-") {
        setFontSize((f) => Math.max(minFont, f - 1));
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [userCode, onRunCode, onShowAnswer, onNextPattern, onPrevPattern]);

  const getMonacoTheme = useMemo(() => {
    const themeMap: Record<string, string> = {
      dracula: "dracula",
      solarized: "solarized",
      light: "light",
      snes: "snes",
      nord: "nord",
      ps2: "ps2",
      re2: "re2",
      mh: "mh",
      "kingdom-hearts": "kingdom-hearts",
      fortnite: "fortnite",
    };
    return () => themeMap[theme] || "dracula";
  }, [theme]);

  // Update theme when it changes
  useEffect(() => {
    if (monacoRef.current) {
      monacoRef.current.editor.setTheme(getMonacoTheme());
    }
  }, [getMonacoTheme]);

  // Handle editor value changes with debounce
  const handleEditorChange = useCallback(
    (value: string | undefined) => {
      try {
        setUserCode(value || "");
      } catch (e) {
        if (e instanceof Error && e.name !== "Canceled") {
          console.error("Editor error:", e);
        }
      }
    },
    [setUserCode]
  );

  // Editor mount with cancellation handling
  const handleEditorDidMount = useCallback(
    (editor: monaco.editor.IStandaloneCodeEditor, monaco: Monaco) => {
      try {
        monacoRef.current = monaco;
        editorRef.current = editor;
        setEditorReady(true);

        // Define themes
        const themes = {
          dracula: draculaTheme,
          solarized: solarizedTheme,
          light: lightTheme,
          snes: snesTheme,
          nord: nordTheme,
          ps2: ps2Theme,
          re2: re2Theme,
          mh: mhTheme,
          "kingdom-hearts": kingdomHeartsTheme,
          fortnite: fortniteTheme,
        };

        Object.entries(themes).forEach(([name, theme]) => {
          try {
            monaco.editor.defineTheme(name, theme);
          } catch (e) {
            if (e instanceof Error && e.name !== "Canceled") {
              console.error(`Failed to define theme ${name}:`, e);
            }
          }
        });

        monaco.editor.setTheme(getMonacoTheme());
        editor.focus();

        // Force layout update with cancellation handling
        const layoutTimeout = setTimeout(() => {
          try {
            editor.layout();
          } catch (e) {
            if (e instanceof Error && e.name !== "Canceled") {
              console.error("Layout error:", e);
            }
          }
        }, 100);

        return () => clearTimeout(layoutTimeout);
      } catch (e) {
        if (e instanceof Error && e.name !== "Canceled") {
          console.error("Editor mount error:", e);
        }
      }
    },
    [getMonacoTheme]
  );

  const handleCopy = () => {
    navigator.clipboard?.writeText(userCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tool = "h-8 w-8 text-muted-foreground hover:text-foreground";

  return (
    <section
      aria-label="Your code"
      className="flex h-full flex-col rounded-xl border border-border bg-card p-4"
    >
      <div className="mb-3 flex items-center gap-1">
        <h2 className="mr-auto text-base font-semibold text-foreground">Your code</h2>
        <Button
          variant="ghost"
          size="icon"
          className={tool}
          onClick={handleCopy}
          aria-label="Copy code"
          title="Copy code (Ctrl+Shift+C)"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={tool}
          onClick={() => setFontSize((f) => Math.max(minFont, f - 1))}
          aria-label="Smaller font"
          title="Smaller font (Ctrl+-)"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-10 text-center text-xs tabular-nums text-muted-foreground">
          {fontSize}px
        </span>
        <Button
          variant="ghost"
          size="icon"
          className={tool}
          onClick={() => setFontSize((f) => Math.min(maxFont, f + 1))}
          aria-label="Larger font"
          title="Larger font (Ctrl+=)"
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          className="ml-2 gap-1.5"
          onClick={() => onRunCode?.()}
          aria-label="Run code"
          title="Run code (Ctrl+Enter)"
        >
          <Play className="h-3.5 w-3.5" />
          Run
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden rounded-lg border border-border">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Loading editor...
            </div>
          }
        >
          <Editor
            height="100%"
            defaultLanguage="python"
            theme={getMonacoTheme()}
            value={userCode}
            onChange={handleEditorChange}
            onMount={handleEditorDidMount}
            options={{
              fontSize,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              lineNumbers: "on",
              padding: { top: 8, bottom: 8 },
              automaticLayout: true,
              wordWrap: "on",
              tabSize: 4,
              insertSpaces: true,
              overviewRulerBorder: false,
              hideCursorInOverviewRuler: true,
              renderLineHighlightOnlyWhenFocus: true,
              lineDecorationsWidth: 0,
              fixedOverflowWidgets: true,
              quickSuggestions: { other: false, comments: false, strings: false },
              suggest: { showWords: false },
            }}
          />
        </Suspense>
      </div>
    </section>
  );
}
