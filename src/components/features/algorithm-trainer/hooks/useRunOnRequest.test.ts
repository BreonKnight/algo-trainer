// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useRunOnRequest } from "@/components/features/algorithm-trainer/hooks/useRunOnRequest";

describe("useRunOnRequest", () => {
  it("does not run on first render", () => {
    const run = vi.fn();
    renderHook(() => useRunOnRequest(0, run));

    expect(run).not.toHaveBeenCalled();
  });

  it("runs once each time the request count goes up", () => {
    const run = vi.fn();
    const { rerender } = renderHook(({ request }) => useRunOnRequest(request, run), {
      initialProps: { request: 0 },
    });

    rerender({ request: 1 });
    rerender({ request: 1 });
    rerender({ request: 2 });

    expect(run).toHaveBeenCalledTimes(2);
  });

  it("calls the latest run function, so it sees the latest code", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = renderHook(({ request, run }) => useRunOnRequest(request, run), {
      initialProps: { request: 0, run: first },
    });

    rerender({ request: 0, run: second });
    rerender({ request: 1, run: second });

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});
