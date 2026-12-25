import { describe, expect, it } from "vitest";

import { toasterTheme } from "@/lib/toaster-theme";

describe("toasterTheme", () => {
  it("uses light toasts on light themes", () => {
    expect(toasterTheme("gen-x-soft-club")).toBe("light");
    expect(toasterTheme("light")).toBe("light");
    expect(toasterTheme("dracula")).toBe("dark");
  });
});
