import { useNavigate, useSearch } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CATEGORIES, SOLUTIONS, type CategoryId } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";

export function Solutions() {
  const { cat } = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const active: CategoryId = CATEGORIES.find((c) => c.id === cat)?.id ?? "all";
  const shown = SOLUTIONS.filter((s) => active === "all" || s.category === active);

  return (
    <section id="solutions" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Solutions"
          title="Core Software & Automation Solutions"
          text="ERP, messaging, AI and connected hardware — built to work together."
        />
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter solutions"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === active}
              onClick={() =>
                navigate({
                  to: ".",
                  search: c.id === "all" ? {} : { cat: c.id },
                  replace: true,
                  resetScroll: false,
                })
              }
              className={cn(
                "rounded-full border px-5 py-2 text-sm transition-colors",
                c.id === active
                  ? "bg-brand border-transparent font-semibold text-primary-foreground"
                  : "text-muted-foreground hover:border-accent/60 hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {shown.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 70}>
              <article className="glass gradient-border lift flex h-full flex-col rounded-2xl p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base leading-snug font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
