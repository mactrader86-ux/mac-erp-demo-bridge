import { z } from "zod";

export const CHAT_MAX_MESSAGE_LENGTH = 1000;
export const CHAT_MAX_TURNS = 30;

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(8000),
      }),
    )
    .min(1)
    .max(CHAT_MAX_TURNS)
    .refine((m) => m[m.length - 1]?.role === "user", "The last message must come from the visitor")
    .refine(
      (m) => m.every((x) => x.role !== "user" || x.content.length <= CHAT_MAX_MESSAGE_LENGTH),
      `Messages must be under ${CHAT_MAX_MESSAGE_LENGTH} characters`,
    ),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
