import { Award, Briefcase, LaptopMinimal, Users } from "lucide-react";
import { SITE, whatsappUrl } from "@/lib/site";
import { Reveal, SectionHeading } from "./Reveal";

const BENEFITS = [
  {
    icon: LaptopMinimal,
    title: "Live project work",
    text: "You build real modules for our ERP, AI and IoT products — not toy exercises.",
  },
  {
    icon: Users,
    title: "One-to-one mentorship",
    text: "A developer reviews your code and guides you through every sprint.",
  },
  {
    icon: Briefcase,
    title: "Real work experience",
    text: "Work on a schedule that fits around your college timetables.",
  },
  {
    icon: Award,
    title: "Certificate & letter",
    text: "Experience certificate on completion, plus a recommendation for top performers.",
  },
];

const DOMAINS = [
  "Web development",
  "AI automation",
  "ERP development",
  "IoT & RFID",
  "Digital marketing",
];

export function Internships() {
  return (
    <section id="internships" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Internships"
          title="Internship Program for Students"
          text="A 2–3 month program where engineering, BCA/MCA and diploma students work on live projects with our team."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 4) * 70} className="h-full">
              <div className="glass lift h-full rounded-2xl p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <b.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="glass gradient-border rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-semibold">Choose your domain</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DOMAINS.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm text-foreground"
                >
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl(
                  "Hello Mac ERP Technologies, I would like to apply for the student internship program.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand inline-flex h-11 items-center rounded-full px-6 text-sm"
              >
                Apply on WhatsApp
              </a>
              <a
                href="#demo"
                className="inline-flex h-11 items-center rounded-full border px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Request a call back
              </a>
              <span className="text-sm text-muted-foreground">
                or email {SITE.email}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
