import { Database, MonitorSmartphone, Plug, Server, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";

type Layer = {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  items: { name: string; detail: string }[];
};

const LAYERS: Layer[] = [
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    summary: "RESTful APIs and WebSockets for real-time GPS and RFID updates.",
    items: [
      { name: "Node.js", detail: "Fast, event-driven server runtime" },
      { name: "Express.js / NestJS", detail: "Structured, modular API services" },
      { name: "RESTful APIs", detail: "Clean integration with apps and portals" },
      { name: "WebSockets", detail: "Live GPS and RFID events as they happen" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: MonitorSmartphone,
    summary: "Fast, responsive interfaces for admins, staff, parents and students.",
    items: [
      { name: "Next.js / React.js", detail: "Modern web portals and dashboards" },
      { name: "Tailwind CSS", detail: "Consistent, mobile-first design" },
      { name: "Framer Motion", detail: "Smooth, purposeful animation" },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    summary: "Reliable relational storage, plus document storage for high-volume logs.",
    items: [
      { name: "PostgreSQL", detail: "Core academic and financial records" },
      { name: "MS SQL Server", detail: "Enterprise and legacy system support" },
      { name: "MongoDB", detail: "High-volume GPS, RFID and message logs" },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Plug,
    summary: "Messaging, AI and automation services connected to your ERP.",
    items: [
      { name: "Meta WhatsApp Cloud API", detail: "Official WhatsApp Business messaging" },
      { name: "DLT-approved Bulk SMS", detail: "Compliant transactional and OTP SMS" },
      { name: "OpenAI / Gemini AI APIs", detail: "Chatbots, voice agents and smart replies" },
      { name: "n8n", detail: "Zero-touch workflow automation" },
      { name: "Firebase Cloud Messaging", detail: "Push notifications to mobile apps" },
    ],
  },
];

export function TechStack() {
  const [active, setActive] = useState("backend");
  const layer = LAYERS.find((l) => l.id === active) ?? LAYERS[0];
  return (
    <section id="tech-stack" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Architected on modern technology"
          text="Select a layer to see what powers our solutions."
        />
        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[260px_1fr]">
          <div
            className="grid grid-cols-2 gap-3 lg:grid-cols-1"
            role="tablist"
            aria-label="Technology layers"
          >
            {LAYERS.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={l.id === active}
                data-active={l.id === active}
                onClick={() => setActive(l.id)}
                className={cn(
                  "glass gradient-border flex items-center gap-3 rounded-xl px-4 py-4 text-left text-sm font-medium transition-colors",
                  l.id === active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <l.icon className="h-5 w-5 shrink-0 text-accent" />
                {l.label}
              </button>
            ))}
          </div>
          {layer ? (
            <div className="glass rounded-2xl p-6 sm:p-8" role="tabpanel">
              <h3 className="text-lg font-semibold">{layer.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{layer.summary}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {layer.items.map((it) => (
                  <li key={it.name} className="rounded-xl border bg-background/50 p-4">
                    <p className="font-medium text-primary">{it.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{it.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
