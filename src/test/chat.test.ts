import { describe, expect, it } from "vitest";
import { CHAT_MAX_MESSAGE_LENGTH, chatRequestSchema } from "@/lib/chat.schema";
import { buildChatInstructions } from "@/lib/chat.server";
import { SITE, SOLUTIONS } from "@/lib/site";

describe("chat request", () => {
  it("accepts a visitor question", () => {
    const r = chatRequestSchema.safeParse({ messages: [{ role: "user", content: "Hello" }] });
    expect(r.success).toBe(true);
  });

  it("rejects a visitor message over the length limit", () => {
    const r = chatRequestSchema.safeParse({
      messages: [{ role: "user", content: "a".repeat(CHAT_MAX_MESSAGE_LENGTH + 1) }],
    });
    expect(r.success).toBe(false);
  });

  it("rejects a conversation that does not end with the visitor", () => {
    const r = chatRequestSchema.safeParse({
      messages: [
        { role: "user", content: "Hi" },
        { role: "assistant", content: "Hello" },
      ],
    });
    expect(r.success).toBe(false);
  });

  it("rejects roles other than visitor and assistant", () => {
    const r = chatRequestSchema.safeParse({ messages: [{ role: "system", content: "x" }] });
    expect(r.success).toBe(false);
  });
});

describe("chat instructions", () => {
  it("lists every service and the real contact details", () => {
    const text = buildChatInstructions();
    for (const s of SOLUTIONS) expect(text).toContain(s.title);
    expect(text).toContain(SITE.phoneDisplay);
    expect(text).toContain(SITE.email);
  });
});
