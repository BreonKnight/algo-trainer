import { describe, expect, it } from "vitest";

import { routerBasename } from "@/lib/router-basename";

describe("routerBasename", () => {
  it("uses an absolute base path without its trailing slash", () => {
    expect(routerBasename("/algo-trainer/")).toBe("/algo-trainer");
  });

  it("uses no basename at the site root", () => {
    expect(routerBasename("/")).toBeUndefined();
  });

  it("uses no basename for a relative base, as in the Electron build", () => {
    expect(routerBasename("./")).toBeUndefined();
  });
});
