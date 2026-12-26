// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";

import { exportProgress, importProgress, parseProgressFile } from "@/lib/progress-file";

const NOW = Date.UTC(2026, 11, 26, 12);

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("theme", "nord");
  localStorage.setItem("tutorial-trie", "completed");
  localStorage.setItem("interview.attempts", "[]");
  localStorage.setItem("quiz.results", "{}");
  localStorage.setItem("algorithmFavorites", '["BFS"]');
  localStorage.setItem("music.tracks", "[]");
  localStorage.setItem("unrelated-site-key", "keep me");
});

describe("progress file", () => {
  it("exports only this app's saved progress", () => {
    const file = exportProgress(localStorage, NOW);
    expect(file.app).toBe("algo-trainer");
    expect(file.version).toBe(1);
    expect(file.exportedAt).toBe(new Date(NOW).toISOString());
    expect(Object.keys(file.data).sort()).toEqual([
      "algorithmFavorites",
      "interview.attempts",
      "music.tracks",
      "quiz.results",
      "theme",
      "tutorial-trie",
    ]);
  });

  it("reads back a file it wrote", () => {
    const text = JSON.stringify(exportProgress(localStorage, NOW));
    expect(parseProgressFile(text)).toEqual(exportProgress(localStorage, NOW).data);
  });

  it.each([
    ["not json", "This file is not a progress export."],
    ['{"app":"other","version":1,"data":{}}', "This file is not a progress export."],
    ['{"app":"algo-trainer","version":2,"data":{}}', "This export is from a newer version."],
    ['{"app":"algo-trainer","version":1,"data":{"theme":3}}', "This file is damaged."],
  ])("refuses a bad file: %s", (text, message) => {
    expect(() => parseProgressFile(text)).toThrow(message);
  });

  it("drops keys that do not belong to the app", () => {
    const text = JSON.stringify({
      app: "algo-trainer",
      version: 1,
      data: { theme: "light", "someone-else": "x" },
    });
    expect(parseProgressFile(text)).toEqual({ theme: "light" });
  });

  it("replaces this app's progress and leaves other keys alone", () => {
    importProgress({ theme: "light", "tutorial-heap": "completed" }, localStorage);
    expect(localStorage.getItem("theme")).toBe("light");
    expect(localStorage.getItem("tutorial-heap")).toBe("completed");
    expect(localStorage.getItem("tutorial-trie")).toBeNull();
    expect(localStorage.getItem("interview.attempts")).toBeNull();
    expect(localStorage.getItem("unrelated-site-key")).toBe("keep me");
  });
});
