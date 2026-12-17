import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <path
        d="M32 6 54 19v26L32 58 10 45V19Z"
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M22 41V25l10 9 10-9v16"
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const linkClass =
  "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground";

function NavLinks({ onClick }: { onClick?: () => void }) {
  return (
    <>
      <Link to="/" hash="home" className={linkClass} onClick={onClick}>
        Home
      </Link>
      <Link to="/" hash="solutions" className={linkClass} onClick={onClick}>
        Solutions
      </Link>
      <Link to="/" search={{ cat: "iot" }} hash="solutions" className={linkClass} onClick={onClick}>
        Hardware &amp; IoT
      </Link>
      <Link to="/" search={{ cat: "ai" }} hash="solutions" className={linkClass} onClick={onClick}>
        AI Automation
      </Link>
      <Link to="/" hash="tech-stack" className={linkClass} onClick={onClick}>
        Tech Stack
      </Link>
      <Link to="/" hash="demo" className={linkClass} onClick={onClick}>
        Request Demo
      </Link>
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" hash="home" className="flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 drop-shadow-[0_0_10px_var(--accent)]">
            <LogoMark />
          </span>
          <span className="truncate font-display text-sm font-bold tracking-wide sm:text-base">
            Mac ERP <span className="text-gradient">Technologies</span>
          </span>
        </Link>
        <nav className="hidden items-center lg:flex" aria-label="Main">
          <NavLinks />
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/"
            hash="demo"
            className="btn-brand hidden rounded-full px-5 py-2 text-sm sm:inline-flex"
          >
            Book Free Demo
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-foreground lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="flex flex-col border-t bg-background px-4 py-3 lg:hidden" aria-label="Mobile">
          <NavLinks onClick={() => setOpen(false)} />
          <Link
            to="/"
            hash="demo"
            onClick={() => setOpen(false)}
            className="btn-brand mt-2 rounded-full px-5 py-2.5 text-center text-sm sm:hidden"
          >
            Book Free Demo
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
