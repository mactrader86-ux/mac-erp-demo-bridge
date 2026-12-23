import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/lib/site";
import { SectionHeading } from "./Reveal";

export function Clients() {
  const [viewportRef, api] = useEmblaCarousel({ loop: true, align: "start" });
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      setPlaying(!preference.matches);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    const pauseOnDrag = () => setPlaying(false);
    api.on("select", update);
    api.on("pointerDown", pauseOnDrag);
    update();
    return () => {
      api.off("select", update);
      api.off("pointerDown", pauseOnDrag);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext(reducedMotion);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [api, playing, reducedMotion]);

  function move(direction: "previous" | "next") {
    setPlaying(false);
    if (direction === "previous") api?.scrollPrev(reducedMotion);
    else api?.scrollNext(reducedMotion);
  }

  return (
    <section id="clients" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Valuable Clients"
          title="What our clients say to us"
          text="Feedback from the institutions and businesses we work with."
        />
        <div
          className="mt-12"
          role="region"
          aria-label="Client testimonials"
          aria-roledescription="carousel"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? "previous" : "next");
            }
          }}
        >
          <div ref={viewportRef} className="overflow-hidden rounded-[2rem]">
            <div className="flex touch-pan-y">
              {TESTIMONIALS.map((t, index) => (
                <div
                  key={t.name}
                  className="min-w-0 flex-[0_0_100%]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${TESTIMONIALS.length}: ${t.name}`}
                >
                  <figure className="glass hover-card gradient-border relative h-full overflow-hidden rounded-[2rem] p-6 sm:p-10">
                    <div
                      aria-hidden="true"
                      className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
                    />
                    <div className="relative grid gap-8 md:grid-cols-[180px_1fr] md:items-start">
                      <div className="flex items-center gap-5 md:flex-col md:items-start">
                        {t.photo ? (
                          <img
                            src={t.photo}
                            alt={t.name}
                            width={160}
                            height={160}
                            loading="lazy"
                            className="h-28 w-28 shrink-0 rounded-3xl object-cover ring-4 ring-accent/10 sm:h-40 sm:w-40"
                          />
                        ) : null}
                        <figcaption>
                          <span className="block text-base font-semibold">{t.name}</span>
                          <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                            {t.role ? `${t.role}, ` : ""}
                            {t.organization}
                          </span>
                        </figcaption>
                      </div>
                      <div className="min-w-0">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-primary-foreground shadow-sm">
                          <Quote className="h-5 w-5" />
                        </span>
                        <blockquote className="mt-5 text-sm leading-7 sm:text-base sm:leading-8">
                          &ldquo;{t.quote}&rdquo;
                        </blockquote>
                      </div>
                    </div>
                  </figure>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous testimonial"
              onClick={() => move("previous")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => setPlaying((value) => !value)}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause testimonials" : "Play testimonials"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next testimonial"
              onClick={() => move("next")}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
            <span
              className="w-full text-center text-xs font-medium text-muted-foreground"
              data-testid="client-position"
            >
              {selected + 1} / {TESTIMONIALS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
