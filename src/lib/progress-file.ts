const APP = "algo-trainer";
const VERSION = 1;

const OWNED_KEYS = new Set([
  "theme",
  "selectedPattern",
  "currentPatternIndex",
  "algorithmFavorites",
  "algo-trainer-user-code",
  "algo-trainer.monster-hunter",
]);
const OWNED_PREFIXES = ["tutorial-", "interview.", "quiz.", "music."];

export const isProgressKey = (key: string) =>
  OWNED_KEYS.has(key) || OWNED_PREFIXES.some((prefix) => key.startsWith(prefix));

export interface ProgressFile {
  app: typeof APP;
  version: number;
  exportedAt: string;
  data: Record<string, string>;
}

const progressKeys = (storage: Storage) =>
  Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter(
    (key): key is string => key !== null && isProgressKey(key)
  );

export function exportProgress(storage: Storage = localStorage, now = Date.now()): ProgressFile {
  const data: Record<string, string> = {};
  for (const key of progressKeys(storage).sort()) data[key] = storage.getItem(key) ?? "";
  return { app: APP, version: VERSION, exportedAt: new Date(now).toISOString(), data };
}

export function parseProgressFile(text: string): Record<string, string> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("This file is not a progress export.");
  }
  const file = parsed as Partial<ProgressFile> | null;
  if (!file || typeof file !== "object" || file.app !== APP) {
    throw new Error("This file is not a progress export.");
  }
  if (typeof file.version !== "number" || file.version > VERSION) {
    throw new Error("This export is from a newer version.");
  }
  const data = file.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("This file is damaged.");
  }
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(data)) {
    if (typeof value !== "string") throw new Error("This file is damaged.");
    if (isProgressKey(key)) result[key] = value;
  }
  return result;
}

export function importProgress(data: Record<string, string>, storage: Storage = localStorage) {
  for (const key of progressKeys(storage)) storage.removeItem(key);
  for (const [key, value] of Object.entries(data)) {
    if (isProgressKey(key)) storage.setItem(key, value);
  }
}
