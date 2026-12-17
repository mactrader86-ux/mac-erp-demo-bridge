import { describe, expect, it } from "vitest";
import { TESTIMONIALS } from "@/lib/site";

describe("client feedback", () => {
  it("has at least one testimonial", () => {
    expect(TESTIMONIALS.length).toBeGreaterThanOrEqual(1);
  });

  it("gives every testimonial a quote and a person", () => {
    for (const t of TESTIMONIALS) {
      expect(t.quote.length).toBeGreaterThan(40);
      expect(t.name.length).toBeGreaterThan(1);
      if (t.role !== undefined) expect(t.role.length).toBeGreaterThan(1);
      expect(t.organization.length).toBeGreaterThan(1);
    }
  });

  it("keeps the client's own words about the website and digital marketing", () => {
    const first = TESTIMONIALS[0];
    expect(first?.quote).toContain("half of a decade");
    expect(first?.quote).toContain("top pages of the search engine");
  });
});
