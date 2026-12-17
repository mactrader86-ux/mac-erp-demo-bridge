import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { chatRequestSchema } from "@/lib/chat.schema";
import { buildChatInstructions } from "@/lib/chat.server";

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

// Public by design: site visitors chat without an account. It returns only
// model text about the company's public services, never stored data.
export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ error: "invalid_request" }, 400);
        }
        const parsed = chatRequestSchema.safeParse(body);
        if (!parsed.success) return json({ error: "invalid_request" }, 400);

        let events;
        try {
          events = await streamResponse({
            model: "openai/gpt-6-astra",
            instructions: buildChatInstructions(),
            input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
            reasoning: { effort: "low" },
          });
        } catch (error) {
          const status = error instanceof GatewayError ? (error.httpStatus ?? 502) : 502;
          console.error("chat request failed", error instanceof Error ? error.message : error);
          return json(
            { error: status === 429 ? "busy" : status === 402 ? "unavailable" : "failed" },
            status === 429 || status === 402 ? status : 502,
          );
        }

        const encoder = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const event of events) {
                if (event.type === "response.output_text.delta") {
                  controller.enqueue(encoder.encode(event.delta));
                }
              }
              controller.close();
            } catch (error) {
              console.error("chat stream failed", error instanceof Error ? error.message : error);
              controller.error(error);
            }
          },
        });

        return new Response(stream, {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
