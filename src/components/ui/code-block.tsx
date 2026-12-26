import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { prismDracula, prismThemes } from "@/lib/pseudocode/prismThemes";
import { SyntaxHighlighter } from "@/lib/syntax-highlighter";

function trimBlankEdges(code: string) {
  return code.replace(/^\s*\n/, "").replace(/\n\s*$/, "");
}

export function CodeBlock({ code, language = "python" }: { code: string; language?: string }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const style = (prismThemes[theme as keyof typeof prismThemes] ?? prismDracula) as {
    [key: string]: React.CSSProperties;
  };

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          void navigator.clipboard?.writeText(trimBlankEdges(code));
          setCopied(true);
        }}
        className="absolute right-2 top-2 z-10 h-8 gap-1.5 bg-card/80 px-2.5 text-xs backdrop-blur"
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy"}
      </Button>
      <SyntaxHighlighter
        key={theme}
        language={language}
        style={style}
        showLineNumbers
        lineNumberStyle={{ minWidth: "2.25em", paddingRight: "1em", opacity: 0.45 }}
        customStyle={{
          margin: 0,
          padding: "1rem 1rem 1rem 0.5rem",
          borderRadius: "0.5rem",
          fontSize: "0.875rem",
          lineHeight: 1.6,
          background: "var(--code-bg, var(--bg-secondary))",
          border: "1px solid var(--border)",
          overflowX: "auto",
        }}
        codeTagProps={{ style: { fontFamily: "var(--font-mono, monospace)" } }}
      >
        {trimBlankEdges(code)}
      </SyntaxHighlighter>
    </div>
  );
}
