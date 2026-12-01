"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { DURATION, getToday, type Category, type Segment, type Workout, zoneOf, ZONE_LABEL } from "./model";

export type DirKey = "clubmakker" | "rugnummer" | "blauw-uur";
export type Screen = "vandaag" | "week" | "voortgang";
type Theme = "auto" | "light" | "dark";

const NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const THEME_LABEL: Record<Theme, string> = { auto: "systeem", light: "licht", dark: "donker" };

/** Page frame: tokens scope (data-dir), theme switch, bottom navigation. */
export function Shell({ dir, active, children, navClass = "" }: { dir: DirKey; active: Screen | null; children: React.ReactNode; navClass?: string }) {
  const [theme, setTheme] = useState<Theme>("auto");
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("theme");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("eddy-s0-theme");
    } catch {}
    const t = fromUrl ?? stored;
    if (t === "light" || t === "dark" || t === "auto") setTheme(t);
  }, []);
  const cycle = () => {
    const t = NEXT[theme];
    setTheme(t);
    try {
      window.localStorage.setItem("eddy-s0-theme", t);
    } catch {}
  };
  const dark = dir === "blauw-uur";
  return (
    <div data-dir={dir} data-theme={theme} className="min-h-dvh bg-canvas text-ink">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col">
        <div className="flex items-center justify-between px-4 t-caption text-muted">
          <Link href="/s0" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Alle richtingen
          </Link>
          <button type="button" onClick={cycle} className="min-h-11 px-2 underline underline-offset-4" aria-label={`Thema: ${THEME_LABEL[theme]}. Tik om te wisselen.`}>
            Thema: {dark && theme === "auto" ? "blauw uur" : dark && theme === "light" ? "ochtend" : THEME_LABEL[theme]}
          </button>
        </div>
        <main className="flex-1 px-4 pb-28">{children}</main>
        <BottomNav dir={dir} active={active} className={navClass} />
      </div>
    </div>
  );
}

function BottomNav({ dir, active, className }: { dir: DirKey; active: Screen | null; className: string }) {
  const items: { key: Screen; label: string }[] = [
    { key: "vandaag", label: "Vandaag" },
    { key: "week", label: "Week" },
    { key: "voortgang", label: "Voortgang" },
  ];
  return (
    <nav aria-label="Hoofdmenu" className={`fixed inset-x-0 bottom-0 bg-canvas ${className}`}>
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {items.map((it) => {
          const on = it.key === active;
          return (
            <li key={it.key}>
              <Link href={`/s0/${dir}/${it.key}`} aria-current={on ? "page" : undefined} className="flex min-h-16 flex-col items-center justify-center gap-1 t-label">
                <span aria-hidden className={`nav-mark ${on ? "nav-mark-on" : ""}`} />
                <span className={on ? "text-ink" : "text-muted"}>{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Today state: chosen duration, chosen workout (tap on an alternative makes it the hero), drag flag for previews. */
export function useTodayState(initial: number) {
  const [minutes, setMinutesRaw] = useState(initial);
  const [chosen, setChosen] = useState<Category | null>(null);
  const [dragging, setDragging] = useState(false);
  const today = useMemo(() => getToday(minutes), [minutes]);
  const all = [today.recommended, ...today.alternatives];
  const hero = all.find((w) => w.id === chosen) ?? today.recommended;
  const others = all.filter((w) => w.id !== hero.id);
  const setMinutes = (m: number) => setMinutesRaw(Math.min(DURATION.longerMax, Math.max(DURATION.min, Math.round(m / DURATION.step) * DURATION.step)));
  return { minutes, setMinutes, today, hero, others, choose: setChosen, isRecommended: hero.id === today.recommended.id, dragging, setDragging };
}

export function useInitialMinutes() {
  const [m, setM] = useState<number | null>(null);
  useEffect(() => {
    const q = Number(new URLSearchParams(window.location.search).get("min"));
    setM(Number.isFinite(q) && q >= DURATION.min && q <= DURATION.longerMax ? q : 60);
  }, []);
  return m;
}

/** Category line icons (no emoji), 24×24, stroke = currentColor. */
export function CategoryIcon({ category, size = 24 }: { category: Category; size?: number }) {
  const p: Record<Category, React.ReactNode> = {
    rust: <path d="M15.5 4.5a7.5 7.5 0 1 0 4 12.8A8 8 0 0 1 15.5 4.5Z" />,
    herstel: <path d="M3 13c2-3 4-3 6 0s4 3 6 0 4-3 6 0" />,
    duur: <path d="M6.5 9a3 3 0 1 0 0 6c2.5 0 3.5-3 5.5-3s3 3 5.5 3a3 3 0 1 0 0-6c-2.5 0-3.5 3-5.5 3s-3-3-5.5-3Z" />,
    "lange-rit": <path d="M2 19l5-8 3 4 4-8 8 12" />,
    sweetspot: (
      <>
        <path d="M4 17a8 8 0 1 1 16 0" />
        <path d="M12 17l4-5" />
      </>
    ),
    drempel: <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 2 1 3 2 3 4" />,
    vo2max: <path d="M2 14h4l2-6 3 11 3-14 3 9h5" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {p[category]}
    </svg>
  );
}

export const zoneVar = (pct: number) => `var(--t-color-z${zoneOf(pct)})`;

/** Block profile: height = % threshold, colour = zone. Used by Clubmakker and Rugnummer. */
export function BlockProfile({ segments, height = 72, gap = 1, label }: { segments: Segment[]; height?: number; gap?: number; label?: string }) {
  const total = segments.reduce((s, g) => s + g.min, 0);
  const W = 300;
  let x = 0;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="block w-full" style={{ height }} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {segments.map((s, i) => {
        const w = (s.min / total) * W;
        const h = Math.max(4, (Math.min(s.pct, 125) / 125) * height);
        const r = <rect key={i} x={x + gap / 2} y={height - h} width={Math.max(0.5, w - gap)} height={h} fill={zoneVar(s.pct)} />;
        x += w;
        return r;
      })}
    </svg>
  );
}

export function profileLabel(w: Workout) {
  const zones = [...new Set(w.segments.map((s) => zoneOf(s.pct)))].sort().map((z) => `Z${z} ${ZONE_LABEL[z]}`);
  return `Profiel van ${w.name} ${w.detail}: ${zones.join(", ")}`;
}

/** Zone legend in text: colour is never the only signal. */
export function ZoneLegend({ w, className = "" }: { w: Workout; className?: string }) {
  const zones = [...new Set(w.segments.map((s) => zoneOf(s.pct)))].sort();
  return (
    <ul className={`flex flex-wrap gap-x-4 gap-y-1 t-caption text-muted ${className}`}>
      {zones.map((z) => (
        <li key={z} className="flex items-center gap-2">
          <span aria-hidden className="inline-block size-2.5" style={{ background: `var(--t-color-z${z})` }} />Z{z} {ZONE_LABEL[z]}
        </li>
      ))}
    </ul>
  );
}

/** Expandable block (why, steps, explanation). */
export function Disclosure({ summary, children, className = "", summaryClass = "" }: { summary: React.ReactNode; children: React.ReactNode; className?: string; summaryClass?: string }) {
  return (
    <details className={`group ${className}`}>
      <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden ${summaryClass}`}>
        <span>{summary}</span>
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" className="shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M3 6l5 5 5-5" />
        </svg>
      </summary>
      {children}
    </details>
  );
}

/** Export: "Stuur naar je toestel" (Intervals linked) + ⋯ with file destinations. Toast confirms. */
export function useExport() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const say = (t: string) => {
    setToast(t);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };
  return { toast, send: () => say("Staat klaar op je Garmin bij de volgende sync."), file: (k: string) => say(`${k} staat klaar om te delen.`) };
}

export const EXPORT_TARGETS = ["Zwift (.zwo)", "Garmin of Wahoo (.fit)"] as const;

export function Toast({ text, className = "" }: { text: string | null; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-0 bottom-20 z-10 mx-auto max-w-md px-4 ${className}`}>
      {text ? <p className="toast t-label px-4 py-3">{text}</p> : null}
    </div>
  );
}

export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(mq.matches);
    const on = () => setR(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return r;
}
