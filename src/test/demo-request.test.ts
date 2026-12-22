import { describe, expect, it } from "vitest";
import { demoRequestSchema } from "@/lib/demo-request.schema";
import { SERVICE_NAMES, whatsappUrl } from "@/lib/site";

const valid = {
  fullName: "Asha Verma",
  organization: "Sunrise Public School",
  phone: "+91 98765 43210",
  email: "asha@example.com",
  service: SERVICE_NAMES[0] ?? "",
  message: "",
  website: "",
};

describe("demo request", () => {
  it("offers all 12 solutions, including geolocation attendance", () => {
    expect(SERVICE_NAMES).toHaveLength(12);
    expect(SERVICE_NAMES).toContain("Attendance with Geolocation");
    expect(SERVICE_NAMES).toContain("Website Development & Design");
    expect(SERVICE_NAMES).toContain("Digital Marketing");
    expect(SERVICE_NAMES).toContain("Internship Program for Students");
  });
  it("accepts a complete request", () => {
    expect(demoRequestSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a bad email, phone or unknown service", () => {
    expect(demoRequestSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
    expect(demoRequestSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
    expect(demoRequestSchema.safeParse({ ...valid, service: "Other" }).success).toBe(false);
  });
  it("opens WhatsApp on the business number", () => {
    expect(whatsappUrl("Hi there")).toBe("https://wa.me/919119706848?text=Hi%20there");
  });
});
