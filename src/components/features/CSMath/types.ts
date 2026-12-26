export type Category =
  | "Notation and Logic"
  | "Growth and Analysis"
  | "Counting and Probability"
  | "Numbers and Bits"
  | "Graphs and Matrices";

export interface Concept {
  slug: string;
  category: Category;
  title: string;
  idea: string;
  example: string;
  notation: string;
  breakdown: string[];
  interview: string;
  patterns: string[];
  problems: string[];
  check: { question: string; answer: string };
  monsterHunter: { title: string; example: string };
}

export interface MathSymbol {
  symbol: string;
  name: string;
  meaning: string;
  example: string;
  topic?: string;
}
