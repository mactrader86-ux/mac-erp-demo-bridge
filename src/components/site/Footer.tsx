import { Link } from "@tanstack/react-router";
import { Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, SOLUTIONS, whatsappUrl } from "@/lib/site";
import { LogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display font-bold">{SITE.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Software development and IT automation for institutions and enterprises.
          </p>
          <a
            href={whatsappUrl("Hello Mac ERP Technologies, I'd like to know more about your solutions.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border text-accent transition-colors hover:bg-accent/10"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
        <div>
          <h3 className="text-sm font-semibold">ERP &amp; Software</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {SOLUTIONS.filter((s) => s.category === "education" || s.category === "custom").map(
              (s) => (
                <li key={s.title}>
                  <Link
                    to="/"
                    search={{ cat: s.category }}
                    hash="solutions"
                    className="hover:text-foreground"
                  >
                    {s.short}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">AI &amp; IoT</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {SOLUTIONS.filter((s) => s.category === "ai" || s.category === "iot").map((s) => (
              <li key={s.title}>
                <Link
                  to="/"
                  search={{ cat: s.category }}
                  hash="solutions"
                  className="hover:text-foreground"
                >
                  {s.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {SITE.location}
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={SITE.phoneHref} className="hover:text-foreground">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-foreground">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-2">
              <Globe className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={SITE.url} className="hover:text-foreground">
                {SITE.domain}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
