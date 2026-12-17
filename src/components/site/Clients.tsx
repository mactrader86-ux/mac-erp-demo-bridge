import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";

export function Clients() {
  return (
    <section id="clients" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Valuable Clients"
          title="What our clients say to us"
          text="Feedback from the institutions and businesses we work with."
        />
        <div
          className={cn(
            "mt-10 grid gap-6",
            TESTIMONIALS.length > 1 && "md:grid-cols-2",
          )}
        >
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="glass gradient-border flex h-full flex-col rounded-2xl p-6 sm:p-8">
                <div className="grid items-start gap-6 sm:grid-cols-[auto_1fr]">
                  {t.photo ? (
                    <img
                      src={t.photo}
                      alt={t.name}
                      width={112}
                      height={112}
                      loading="lazy"
                      className="h-28 w-28 rounded-2xl object-cover"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <Quote className="h-6 w-6 shrink-0 text-accent" />
                    <blockquote className="mt-4 text-sm leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                </div>
                <figcaption className="mt-6 border-t pt-4">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t.role ? `${t.role}, ` : ""}{t.organization}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
