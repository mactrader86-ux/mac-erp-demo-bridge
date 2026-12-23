import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

type Stat = { target: number; decimals: number; suffix: string; label: string; fixed?: string };

const STATS: Stat[] = [
  { target: 500, decimals: 0, suffix: "+", label: "Institutions Served" },
  { target: 99.9, decimals: 1, suffix: "%", label: "System Uptime" },
  { target: 10, decimals: 0, suffix: "M+", label: "SMS/Alerts Delivered Monthly" },
  { target: 24, decimals: 0, suffix: "/7", label: "Dedicated Support" },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(stat.target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1600, 1);
          setValue(stat.target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [stat.target]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold text-primary-foreground sm:text-5xl">
      {value.toFixed(stat.decimals)}
      {stat.suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="why-us" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="bg-brand relative overflow-hidden rounded-[2rem] px-6 py-10 shadow-sm sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-16 h-64 w-64 rounded-full border-[40px] border-primary-foreground/10"
            />
            <div className="relative">
              <h2 className="text-center text-2xl font-bold text-primary-foreground sm:text-3xl">
                Why institutions choose us
              </h2>
              <dl className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {STATS.map((s, i) => (
                  <Reveal key={s.label} delay={i * 80}>
                    <div className="h-full rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-5 text-center sm:p-6">
                      <dd>
                        <Counter stat={s} />
                      </dd>
                      <dt className="mt-3 text-xs leading-5 text-primary-foreground/75 sm:text-sm">
                        {s.label}
                      </dt>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
