import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import monogramAsset from "@/assets/mac-erp-monogram.jpg.asset.json";

export function Logo({ className = "h-11", lazy = false }: { className?: string; lazy?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2">
      <img
        src={monogramAsset.url}
        alt=""
        width={297}
        height={249}
        loading={lazy ? "lazy" : "eager"}
        className={`${className} w-auto rounded-sm`}
      />
      <span className="flex flex-col font-sans leading-tight" aria-label="Mac ERP Technologies">
        <span className="text-lg font-bold text-primary">MAC <span className="text-accent">ERP</span></span>
        <span className="text-xs font-semibold tracking-wider text-primary">TECHNOLOGIES</span>
      </span>
    </span>
  );
}

const linkClass =
  "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground";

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
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" hash="home" className="flex shrink-0 items-center">
          <span className="shrink-0">
            <Logo />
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
