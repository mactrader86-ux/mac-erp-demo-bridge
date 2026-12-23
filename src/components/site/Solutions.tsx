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
    <section id="solutions" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Solutions"
          title="Core Software & Automation Solutions"
          text="ERP, messaging, AI and connected hardware — built to work together."
        />
        <div
          className="mx-auto mt-10 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-2xl border bg-surface/80 p-2"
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
                "rounded-xl border border-transparent px-4 py-2.5 text-sm transition-all",
                c.id === active
                  ? "bg-brand font-semibold text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {shown.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 70}>
              <article className="glass gradient-border lift flex h-full flex-col rounded-3xl p-6">
                <span className="bg-brand flex h-12 w-12 items-center justify-center rounded-2xl text-primary-foreground shadow-sm">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg leading-snug font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-3 w-3" />
                      </span>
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
