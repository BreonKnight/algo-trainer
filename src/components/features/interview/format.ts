export const formatClock = (seconds: number) => {
  const sign = seconds < 0 ? "+" : "";
  const total = Math.abs(Math.round(seconds));
  return `${sign}${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

export const formatValue = (value: unknown) =>
  value === undefined ? "nothing" : JSON.stringify(value);

export const formatArgs = (args: unknown[], names: string[]) =>
  args
    .map((value, index) => `${names[index] ?? `arg${index + 1}`} = ${formatValue(value)}`)
    .join("\n");

export const parameterNames = (starter: string) => {
  const match = starter.match(/\(([^)]*)\)/);
  if (!match) return [];
  return match[1]
    .split(",")
    .map((part) => part.split(":")[0].trim())
    .filter(Boolean);
};
