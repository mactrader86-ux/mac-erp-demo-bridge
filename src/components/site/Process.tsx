import { Reveal, SectionHeading } from "./Reveal";

const STEPS = [
  { title: "Requirement Analysis", text: "We map your workflows, users and goals." },
  { title: "UI/UX & Architecture", text: "Screens and system design, agreed before we build." },
  {
    title: "Agile Development & Hardware Setup",
    text: "Software built in sprints while RFID and GPS devices are installed.",
  },
  { title: "Security & Load Testing", text: "Tested for safety and peak-time traffic." },
  { title: "Deployment & Staff Training", text: "Go-live with hands-on training for your team." },
  { title: "Ongoing Support & AI Upgrades", text: "Continuous support and new automation." },
];

export function Process() {
  return (
    <section id="process" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="How we work" title="Our 6-Step Implementation Process" />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <div className="glass lift h-full rounded-2xl p-6">
                  <span className="text-gradient font-display text-3xl font-extrabold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
