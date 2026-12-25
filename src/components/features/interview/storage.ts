import type { Language } from "@/components/features/interview/grader/types";

const LANGUAGE_KEY = "interview.language";

export const loadLanguage = (): Language =>
  localStorage.getItem(LANGUAGE_KEY) === "python" ? "python" : "typescript";

export const saveLanguage = (language: Language) => localStorage.setItem(LANGUAGE_KEY, language);

const draftKey = (problemId: string, language: Language) =>
  `interview.draft.${problemId}.${language}`;

export const loadDraft = (problemId: string, language: Language) =>
  localStorage.getItem(draftKey(problemId, language));

export const saveDraft = (problemId: string, language: Language, code: string) =>
  localStorage.setItem(draftKey(problemId, language), code);

export const clearDraft = (problemId: string, language: Language) =>
  localStorage.removeItem(draftKey(problemId, language));
