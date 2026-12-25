export type Language = "typescript" | "python";

export type Comparison = "exact" | "unordered" | "unorderedNested";

export interface CaseOutcome {
  status: "ok" | "error";
  value?: unknown;
  error?: string;
  ms: number;
}

export interface RunOutcome {
  cases: CaseOutcome[];
  logs: string[];
  error?: string;
}
