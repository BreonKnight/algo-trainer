import { PatternKey as BasePatternKey } from "@/lib/patterns/types";

// Export the base PatternKey type from here too
export type PatternKey = BasePatternKey;

// Export the PATTERN_KEYS array from here too
export { PATTERN_KEYS } from "@/lib/patterns/types";

export interface AlgorithmPattern {
  title: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string;
  example: string;
  implementation: string;
  category: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  keyPoints?: string[];
  commonUseCases?: string[];
  relatedPatterns?: string[];
  tips?: string[];
  pattern?: string;
  keySteps?: string[];
  procedures?: Record<string, string>;
  testData?: {
    input:
      | number[]
      | {
          arr: number[];
          target?: number;
          [key: string]: string | number | number[] | undefined | Record<string, number[]>;
        };
    expected: number | number[];
    description: string;
  }[];
  explanation?: string;
}
