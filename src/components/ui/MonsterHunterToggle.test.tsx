// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { useMonsterHunterStore } from "@/components/features/algorithm-trainer/hooks/useMonsterHunterMode";
import { MonsterHunterToggle } from "@/components/ui/MonsterHunterToggle";

describe("MonsterHunterToggle", () => {
  beforeEach(() => useMonsterHunterStore.setState({ enabled: false }));

  it("turns the shared Monster Hunter setting on and off", () => {
    render(<MonsterHunterToggle />);
    const toggle = screen.getByRole("switch", { name: "Monster Hunter mode" });

    expect(toggle.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(toggle);
    expect(useMonsterHunterStore.getState().enabled).toBe(true);
    expect(toggle.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(toggle);
    expect(useMonsterHunterStore.getState().enabled).toBe(false);
  });
});
