export interface Concept {
  id: number;
  title: string;
  category: string;
  monsterHunterExample: string;
  clrsExplanation: string;
  mathematicalNotation: string;
  plain: {
    title: string;
    example: string;
    notation: string;
  };
}
