// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { AlgorithmSelector } from "@/components/features/algorithm-trainer/components/core/AlgorithmSelector";

describe("AlgorithmSelector favorites", () => {
  beforeEach(() => localStorage.clear());

  it("keeps saved favorites, renamed to current pages, when it mounts", () => {
    localStorage.setItem(
      "algorithmFavorites",
      JSON.stringify(["Trie Operations", "Trie", "Null Pattern", "BFS"])
    );
    render(
      <StrictMode>
        <AlgorithmSelector currentPattern="BFS" onPatternChange={vi.fn()} />
      </StrictMode>
    );
    expect(JSON.parse(localStorage.getItem("algorithmFavorites") ?? "null")).toEqual([
      "Trie",
      "BFS",
    ]);
  });
});
