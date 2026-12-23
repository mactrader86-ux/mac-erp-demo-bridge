import { createServerFn } from "@tanstack/react-start";
import { demoRequestSchema } from "./demo-request.schema";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => demoRequestSchema.parse(d))
  .handler(async ({ data }) => {
    const { fullName, organization, phone, email, service, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("demo_requests").insert({
      id,
      full_name: fullName,
      organization,
      phone,
      email,
      service,
      message,
    });
    if (error) {
      console.error("demo request insert failed", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New demo request from the website",
        text: `Name: ${fullName}\nInstitution/Company: ${organization}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\nService: ${service}\n\n${message || "(no message)"}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `demo-request-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
