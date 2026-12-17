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
      className="glass gradient-border rounded-3xl p-5 sm:p-6"
      data-active="true"
      aria-label="Sample dashboard preview"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-sm font-semibold">Campus Control Center</p>
        <span className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          <span className="live-dot h-2 w-2 rounded-full bg-primary" />
          Sample view
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3" role="tablist" aria-label="Dashboard metrics">
        {TILES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-2xl border bg-background/50 p-4 text-left transition-colors",
              t.id === active ? "border-accent" : "hover:border-accent/50",
            )}
          >
            <t.icon className="h-5 w-5 text-accent" />
            <p className="mt-3 font-display text-xl font-bold sm:text-2xl">{t.value}</p>
            <p className="mt-1 text-xs font-medium">{t.label}</p>
            <p className="text-xs text-muted-foreground">{t.note}</p>
          </button>
        ))}
      </div>
      {tile ? (
        <ul className="mt-4 divide-y rounded-2xl border bg-background/50 text-sm" role="tabpanel">
          {tile.rows.map((r) => (
            <li key={r.name} className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="min-w-0 truncate text-muted-foreground">{r.name}</span>
              <span className="shrink-0 font-medium text-primary">{r.value}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="grid-backdrop relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Software &amp; IT automation · Meerut, India
          </p>
          <h1 className="mt-6 text-3xl leading-tight font-extrabold text-balance sm:text-5xl sm:leading-[1.15]">
            Smart ERP, <span className="text-gradient">AI Automation</span> &amp; IoT Solutions for
            Modern Institutions &amp; Enterprises.
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Empowering schools, colleges, universities, and businesses with next-gen
            School/University ERP, Bulk SMS, AI workflows, RFID Attendance, and real-time GPS
            Tracking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="demo"
              className="btn-brand inline-flex items-center gap-2 rounded-full px-7 py-3"
            >
              Get Live Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="solutions"
              className="inline-flex items-center rounded-full border border-accent/50 px-7 py-3 font-medium transition-colors hover:bg-accent/10"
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
