import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, MapPin, Pause, Play } from "lucide-react";
import { SCHOOL_CLIENTS } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./Reveal";

export function SchoolClients() {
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
    }, 3500);
    return () => window.clearInterval(timer);
  }, [api, playing, reducedMotion]);

  function move(direction: "previous" | "next") {
    setPlaying(false);
    if (direction === "previous") api?.scrollPrev(reducedMotion);
    else api?.scrollNext(reducedMotion);
  }

  return (
    <section id="school-clients" className="bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our School Clients"
          title="Schools that trust Mac ERP"
          text="Proud to work with schools and educational institutions."
        />
        <div
          className="mt-10"
          role="region"
          aria-label="School client logos"
          aria-roledescription="carousel"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? "previous" : "next");
            }
          }}
        >
          <div ref={viewportRef} className="overflow-hidden rounded-2xl">
            <div className="-ml-4 flex touch-pan-y">
              {SCHOOL_CLIENTS.map((client, index) => (
                <div
                  key={client.logo}
                  className="min-w-0 shrink-0 basis-1/2 pl-4 md:basis-1/3 lg:basis-1/5"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${SCHOOL_CLIENTS.length}: ${client.name}`}
                >
                  <div className="glass flex h-full flex-col items-center rounded-2xl px-4 py-6 text-center transition-colors hover:border-accent/40">
                    <div className="flex h-28 w-full items-center justify-center">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        loading="lazy"
                        width={112}
                        height={112}
                        className="h-28 w-28 object-contain"
                      />
                    </div>
                    <h3 className="mt-5 text-sm font-semibold leading-relaxed">{client.name}</h3>
                    {client.area ? (
                      <p className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />{client.area}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button variant="outline" size="icon" aria-label="Previous school" onClick={() => move("previous")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => setPlaying((value) => !value)}>
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause slideshow" : "Play slideshow"}
            </Button>
            <Button variant="outline" size="icon" aria-label="Next school" onClick={() => move("next")}>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <span className="w-full text-center text-xs text-muted-foreground" data-testid="school-position">
              {selected + 1} / {SCHOOL_CLIENTS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}