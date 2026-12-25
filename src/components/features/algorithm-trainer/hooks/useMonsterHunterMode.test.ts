// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import {
  useMonsterHunterMode,
  useMonsterHunterStore,
} from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";

describe("useMonsterHunterMode", () => {
  beforeEach(() => {
    localStorage.clear();
    useMonsterHunterStore.setState({ enabled: false });
  });

  it("is off by default", () => {
    const { result } = renderHook(() => useMonsterHunterMode());

    expect(result.current.enabled).toBe(false);
  });

  it("keeps every card in step when one toggles it", () => {
    const patternCard = renderHook(() => useMonsterHunterMode());
    const answerCard = renderHook(() => useMonsterHunterMode());

    act(() => patternCard.result.current.toggle());

    expect(patternCard.result.current.enabled).toBe(true);
    expect(answerCard.result.current.enabled).toBe(true);
  });

  it("remembers the choice between visits", () => {
    const { result } = renderHook(() => useMonsterHunterMode());

    act(() => result.current.toggle());

    expect(JSON.parse(localStorage.getItem("algo-trainer.monster-hunter")!).state.enabled).toBe(
      true
    );
  });
});
