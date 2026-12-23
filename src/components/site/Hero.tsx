import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Bus, MessageSquareText, Users, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Tile = {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
  rows: { name: string; value: string }[];
};

// Illustrative sample figures for the product preview.
const TILES: Tile[] = [
  {
    id: "attendance",
    icon: Users,
    label: "Students Present",
    value: "1,184",
    note: "of 1,240 today",
    rows: [
      { name: "Class 10-A", value: "38 / 40" },
      { name: "Class 9-B", value: "41 / 42" },
      { name: "Staff checked in", value: "86 / 88" },
    ],
  },
  {
    id: "gps",
    icon: Bus,
    label: "Buses On Route",
    value: "12 / 14",
    note: "GPS pins active",
    rows: [
      { name: "Bus 04 · Route North", value: "ETA 6 min" },
      { name: "Bus 09 · Route East", value: "At stop 7" },
      { name: "Bus 11 · Route South", value: "Geofence OK" },
    ],
  },
  {
    id: "sms",
    icon: MessageSquareText,
    label: "SMS Delivery Rate",
    value: "98.7%",
    note: "last 24 hours",
    rows: [
      { name: "Fee reminders", value: "2,310 sent" },
      { name: "Attendance alerts", value: "1,184 sent" },
      { name: "WhatsApp notices", value: "640 sent" },
    ],
  },
  {
    id: "ai",
    icon: Bot,
    label: "AI Triggers",
    value: "342",
    note: "automations today",
    rows: [
      { name: "Admission inquiries answered", value: "128" },
      { name: "Leads qualified", value: "57" },
      { name: "Workflows completed", value: "157" },
    ],
  },
];

function Dashboard() {
  const [active, setActive] = useState("attendance");
  const tile = TILES.find((t) => t.id === active) ?? TILES[0];
  return (
    <div
      className="glass gradient-border relative rounded-[2rem] p-5 sm:p-6"
      data-active="true"
      aria-label="Sample dashboard preview"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-sm font-semibold">Campus Control Center</p>
          <p className="mt-1 text-xs text-muted-foreground">Everything at a glance</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="live-dot h-2 w-2 rounded-full bg-primary" />
          Sample view
        </span>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3" role="tablist" aria-label="Dashboard metrics">
        {TILES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-2xl border bg-background/65 p-4 text-left transition-all duration-300",
              t.id === active
                ? "border-accent bg-accent/10 shadow-sm"
                : "hover:-translate-y-0.5 hover:border-accent/50",
            )}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
              <t.icon className="h-5 w-5 text-accent" />
            </span>
            <p className="mt-4 font-display text-xl font-bold sm:text-2xl">{t.value}</p>
            <p className="mt-1 text-xs font-medium">{t.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{t.note}</p>
          </button>
        ))}
      </div>
      {tile ? (
        <ul className="mt-4 divide-y rounded-2xl border bg-background/65 px-1 text-sm" role="tabpanel">
          {tile.rows.map((r) => (
            <li key={r.name} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <span className="min-w-0 truncate text-muted-foreground">{r.name}</span>
              <span className="shrink-0 font-semibold text-primary">{r.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="grid-backdrop relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Software &amp; IT automation · Meerut, India
          </p>
          <h1 className="mt-7 max-w-2xl text-4xl leading-[1.16] font-bold text-balance sm:text-5xl lg:text-[3.35rem]">
            Smart ERP, <span className="text-gradient">AI Automation</span> &amp; IoT Solutions for
            Modern Institutions &amp; Enterprises.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            Empowering schools, colleges, universities, and businesses with next-gen
            School/University ERP, Bulk SMS, AI workflows, RFID Attendance, and real-time GPS
            Tracking.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="demo"
              className="btn-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5"
            >
              Get Live Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="solutions"
              className="inline-flex items-center rounded-full border border-accent/40 bg-card/60 px-7 py-3.5 font-medium transition-colors hover:border-accent hover:bg-accent/10"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
        <Dashboard />
      </div>
    </section>
  );
}
