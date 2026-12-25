import "./pseudocode.css";
import { useTheme } from "@/components/theme/use-theme";
import { SyntaxHighlighter } from "@/lib/syntax-highlighter";

import { prismDracula, prismThemes } from "./prismThemes";

interface PseudocodeDisplayProps {
  code: string;
}

export const PseudocodeDisplay = ({ code }: PseudocodeDisplayProps) => {
  const { theme } = useTheme();
  const isDark = ["dracula", "nord", "fortnite"].includes(theme);
  const backgroundColor = isDark ? "var(--bg-secondary)" : "var(--bg-main)";
  const textColor = isDark ? "var(--text-secondary)" : "var(--text-main)";
  const syntaxStyle = prismThemes[theme as keyof typeof prismThemes] ?? prismDracula;

  return (
    <div
      className="mb-4"
      style={
        {
          "--pseudocode-bg": backgroundColor,
          display: "inline-block",
          width: "fit-content",
          overflowX: "auto",
        } as React.CSSProperties
      }
    >
      <SyntaxHighlighter
        key={theme}
        language="python"
        style={syntaxStyle as { [key: string]: React.CSSProperties }}
        customStyle={{
          backgroundColor: "var(--pseudocode-bg)",
          color: textColor,
          padding: "1rem",
          borderRadius: "0.5rem",
          fontSize: "0.875rem",
          margin: 0,
          fontFamily: "JetBrains Mono, Fira Mono, Menlo, Monaco, Consolas, monospace",
          textAlign: "left",
          whiteSpace: "pre",
          display: "inline-block",
          width: "fit-content",
          overflowX: "auto",
        }}
        showLineNumbers={true}
        codeTagProps={{
          style: {
            fontFamily: "JetBrains Mono, Fira Mono, Menlo, Monaco, Consolas, monospace",
            color: textColor,
            textAlign: "left",
            whiteSpace: "pre",
          },
          className: "pseudocode-mono",
        }}
        useInlineStyles={true}
        className="pseudocode-mono"
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};
