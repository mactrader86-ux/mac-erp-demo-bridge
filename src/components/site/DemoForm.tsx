import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { submitDemoRequest } from "@/lib/demo-request.functions";
import { demoRequestSchema, type DemoRequestInput } from "@/lib/demo-request.schema";
import { SERVICE_NAMES, whatsappUrl } from "@/lib/site";
import { Reveal, SectionHeading } from "./Reveal";

const EMPTY: DemoRequestInput = {
  fullName: "",
  organization: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  website: "",
};

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-hidden focus:ring-3 focus:ring-ring/30";

export function DemoForm() {
  const [form, setForm] = useState<DemoRequestInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoRequestInput, string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const submit = useServerFn(submitDemoRequest);

  const mutation = useMutation({
    mutationFn: (input: DemoRequestInput) => submit({ data: input }),
    onSuccess: (res, input) => {
      if (!res.ok) {
        toast.error("We couldn't send your request. Please try again.");
        return;
      }
      const url = whatsappUrl(
        `Hello Mac ERP Technologies, I'm ${input.fullName} from ${input.organization}. I just requested a demo of ${input.service}.`,
      );
      setSentUrl(url);
      setForm(EMPTY);
      toast.success("Demo request received", {
        description: "Thank you! Continue the conversation on WhatsApp.",
        duration: 10000,
        action: {
          label: "Open WhatsApp",
          onClick: () => window.open(url, "_blank", "noopener,noreferrer"),
        },
      });
    },
    onError: () => toast.error("We couldn't send your request. Please try again."),
  });

  const set = (key: keyof DemoRequestInput) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = demoRequestSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<keyof DemoRequestInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof DemoRequestInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  }

  const err = (key: keyof DemoRequestInput) =>
    errors[key] ? <p className="mt-1 text-xs text-destructive">{errors[key]}</p> : null;

  return (
    <section id="demo" className="grid-backdrop py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Request Demo"
          title="Request a Free Demo"
          text="Tell us about your institution and the solution you're interested in."
        />
        <Reveal className="mt-10">
          {sentUrl ? (
            <div className="glass rounded-3xl p-8 text-center" role="status">
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">Demo request received</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thank you! Your request has been sent to our team.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
                >
                  <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSentUrl(null)}
                  className="rounded-full border px-6 py-3 text-sm text-muted-foreground hover:text-foreground"
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="glass gradient-border rounded-[2rem] p-6 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Full Name
                  <input
                    className={fieldClass}
                    value={form.fullName}
                    onChange={(e) => set("fullName")(e.target.value)}
                    autoComplete="name"
                    maxLength={100}
                  />
                  {err("fullName")}
                </label>
                <label className="block text-sm font-medium">
                  Institution/Company Name
                  <input
                    className={fieldClass}
                    value={form.organization}
                    onChange={(e) => set("organization")(e.target.value)}
                    autoComplete="organization"
                    maxLength={150}
                  />
                  {err("organization")}
                </label>
                <label className="block text-sm font-medium">
                  Phone/WhatsApp Number
                  <input
                    className={fieldClass}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                    autoComplete="tel"
                    maxLength={20}
                  />
                  {err("phone")}
                </label>
                <label className="block text-sm font-medium">
                  Email
                  <input
                    className={fieldClass}
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email")(e.target.value)}
                    autoComplete="email"
                    maxLength={255}
                  />
                  {err("email")}
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Service Interested In
                  <select
                    className={fieldClass}
                    value={form.service}
                    onChange={(e) => set("service")(e.target.value)}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_NAMES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {err("service")}
                </label>
                <label className="block text-sm font-medium sm:col-span-2">
                  Message
                  <textarea
                    className={fieldClass}
                    rows={4}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    maxLength={1000}
                  />
                  {err("message")}
                </label>
                <div className="hidden" aria-hidden="true">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    name="website"
                    value={form.website}
                    onChange={(e) => set("website")(e.target.value)}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn-brand mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {mutation.isPending ? "Sending…" : "Request Free Demo"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
