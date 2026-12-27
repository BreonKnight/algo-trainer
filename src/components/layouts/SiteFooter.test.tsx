// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layouts/SiteFooter";
import { DONATION_URL } from "@/lib/site";

describe("SiteFooter", () => {
  it("credits the author", () => {
    render(<SiteFooter donationUrl="" />);
    expect(screen.getByRole("link", { name: "Breon" }).getAttribute("href")).toBe(
      "https://breon.xyz"
    );
  });

  it("hides the support link until a donation page is set", () => {
    render(<SiteFooter donationUrl="" />);
    expect(screen.queryByRole("link", { name: /support this project/i })).toBeNull();
  });

  it("links to the donation page in a new tab", () => {
    render(<SiteFooter donationUrl="https://ko-fi.com/example" />);
    const link = screen.getByRole("link", { name: /support this project/i });
    expect(link.getAttribute("href")).toBe("https://ko-fi.com/example");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("sits above the fixed page backdrop so it is visible on every page", () => {
    render(<SiteFooter donationUrl="" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.className).toMatch(/\brelative\b/);
    expect(footer.className).toMatch(/\bz-10\b/);
  });

  it("only ever points at a Ko-fi page", () => {
    expect(DONATION_URL === "" || /^https:\/\/ko-fi\.com\/[A-Za-z0-9_]+$/.test(DONATION_URL)).toBe(
      true
    );
  });
});
