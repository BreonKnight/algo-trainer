const NUMBER = /(?<![\w.])\d+(?:\.\d+)?(?![\w.]*\d)/g;

export const numbersIn = (text: string) => [...new Set(text.match(NUMBER) ?? [])];

export const uncheckedNumbers = (prose: string, checks: string) => {
  const mentioned = new Set(checks.match(/\d+(?:\.\d+)?/g) ?? []);
  return numbersIn(prose).filter((n) => !mentioned.has(n));
};
