import { describe, expect, it } from "vitest";
import { TESTIMONIALS } from "@/lib/site";

describe("client feedback", () => {
  it("has at least three testimonials", () => {
    expect(TESTIMONIALS.length).toBeGreaterThanOrEqual(3);
  });

  it("gives every testimonial a quote, a person and an organisation", () => {
    for (const t of TESTIMONIALS) {
      expect(t.quote.length).toBeGreaterThan(40);
      expect(t.name.length).toBeGreaterThan(1);
      expect(t.role.length).toBeGreaterThan(1);
      expect(t.organization.length).toBeGreaterThan(1);
    }
  });
});
