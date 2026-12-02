"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  DURATION,
  LIBRARY,
  PHASES,
  PLAN_SETTINGS,
  WEEK_DAYS,
  blocksOf,
  getToday,
  snapDuration,
  stepDuration,
  swapAnswer,
  swapDays,
  zoneOf,
  ZONE_LABEL,
  type Category,
  type Day,
  type Segment,
  type Workout,
  type Zone,
} from "./model";

export type DirKey = "clubmakker" | "blauw-uur" | "kalender" | "zacht";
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
  const blue = dir === "blauw-uur";
  return (
    <div data-dir={dir} data-theme={theme} className="min-h-dvh bg-canvas text-ink">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col">
        <div className="flex items-center justify-between px-4 t-caption text-muted">
          <Link href="/s0" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Alle concepten
          </Link>
          <button type="button" onClick={cycle} className="min-h-11 px-2 underline underline-offset-4" aria-label={`Thema: ${THEME_LABEL[theme]}. Tik om te wisselen.`}>
            Thema: {blue && theme === "auto" ? "blauw uur" : blue && theme === "light" ? "ochtend" : THEME_LABEL[theme]}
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
    <nav aria-label="Hoofdmenu" className={`fixed inset-x-0 bottom-0 z-20 bg-canvas ${className}`}>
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

/* ------------------------------------------------------------------ Duration: one value (r4 §2.1) */

/** Today state: one duration value (number, +/−, drag all write here), the chosen workout, a drag flag for previews. */
export function useTodayState(initial: number) {
  const [minutes, setMinutesRaw] = useState(snapDuration(initial));
  const [chosen, setChosen] = useState<Category | null>(null);
  const [dragging, setDragging] = useState(false);
  const today = useMemo(() => getToday(minutes), [minutes]);
  const all = [today.recommended, ...today.alternatives];
  const hero = all.find((w) => w.id === chosen) ?? today.recommended;
  const others = all.filter((w) => w.id !== hero.id);
  const setMinutes = (m: number) => setMinutesRaw(snapDuration(Math.min(DURATION.max, Math.max(DURATION.min, m))));
  const step = (dir: 1 | -1) => setMinutesRaw((m) => stepDuration(m, dir));
  return { minutes, setMinutes, step, today, hero, others, choose: setChosen, isRecommended: hero.id === today.recommended.id, dragging, setDragging };
}

export function useInitialMinutes() {
  const [m, setM] = useState<number | null>(null);
  useEffect(() => {
    const q = Number(new URLSearchParams(window.location.search).get("min"));
    setM(Number.isFinite(q) && q >= DURATION.min && q <= DURATION.max ? q : 60);
  }, []);
  return m;
}

/**
 * +/− button with long press: one step on press, then it repeats, and speeds up after 8 repeats (60 → 180 min without 30 taps).
 * Keyboard (Enter/Space) gives one step per press.
 */
export function StepButton({ dir, onStep, className = "", children }: { dir: 1 | -1; onStep: (d: 1 | -1) => void; className?: string; children: React.ReactNode }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const count = useRef(0);
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  const tick = () => {
    onStep(dir);
    count.current++;
    timer.current = setTimeout(tick, count.current > 8 ? DURATION.repeatFast : DURATION.repeatEvery);
  };
  return (
    <button
      type="button"
      className={className}
      aria-label={dir === 1 ? "Langer" : "Korter"}
      data-testid={dir === 1 ? "longer" : "shorter"}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        onStep(dir);
        count.current = 0;
        stop();
        timer.current = setTimeout(tick, DURATION.repeatDelay);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => {
        if (e.detail === 0) onStep(dir); // keyboard
      }}
    >
      {children}
    </button>
  );
}

/** Horizontal drag on an element changes the duration: `gain` minutes per pixel. Returns pointer handlers. */
export function useDurationDrag(minutes: number, setMinutes: (m: number) => void, setDragging: (d: boolean) => void, gain = 0.4) {
  const drag = useRef<{ x: number; m0: number } | null>(null);
  return {
    onPointerDown: (e: React.PointerEvent) => {
      drag.current = { x: e.clientX, m0: minutes };
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      setDragging(true);
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (!drag.current) return;
      const dx = e.clientX - drag.current.x;
      // Above 120 min one step is 15 min: drag faster there so the thumb's travel stays comparable.
      const m = drag.current.m0 + dx * gain * (drag.current.m0 + dx * gain > 120 ? 2.5 : 1);
      setMinutes(m);
    },
    onPointerUp: () => {
      drag.current = null;
      setDragging(false);
    },
    onPointerCancel: () => {
      drag.current = null;
      setDragging(false);
    },
  };
}

/** Keyboard on a duration slider: arrows step, Home/End jump. */
export function durationKeys(step: (d: 1 | -1) => void, setMinutes: (m: number) => void) {
  return (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") step(1);
    else if (k === "ArrowLeft" || k === "ArrowDown") step(-1);
    else if (k === "Home") setMinutes(DURATION.min);
    else if (k === "End") setMinutes(DURATION.max);
    else return;
    e.preventDefault();
  };
}

export const durationSliderProps = (minutes: number) => ({
  role: "slider" as const,
  tabIndex: 0,
  "aria-valuemin": DURATION.min,
  "aria-valuemax": DURATION.max,
  "aria-valuenow": minutes,
  "aria-valuetext": `${minutes} minuten`,
  "data-testid": "duration",
});

/* ------------------------------------------------------------------ Blocks: tap a block (r4 §2.1) */

/**
 * Tap or swipe over a profile to pick a block. `axis` is the direction of time in the element.
 * Returns the active block (or null), pointer/keyboard handlers and slider ARIA for the profile element.
 */
export function useBlocks(w: Workout, axis: "x" | "y" = "x") {
  const [active, setActive] = useState<number | null>(null);
  const blocks = useMemo(() => blocksOf(w), [w]);
  useEffect(() => setActive(null), [w.id, w.minutes]);
  const total = w.segments.reduce((s, g) => s + g.min, 0);
  const at = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const f = axis === "x" ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height;
    let t = Math.max(0, Math.min(0.9999, f)) * total;
    for (let i = 0; i < w.segments.length; i++) {
      t -= w.segments[i].min;
      if (t < 0) return i;
    }
    return w.segments.length - 1;
  };
  const down = useRef(false);
  const handlers = {
    onPointerDown: (e: React.PointerEvent) => {
      down.current = true;
      if (axis === "x") (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      setActive(at(e));
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (down.current && axis === "x") setActive(at(e));
    },
    onPointerUp: () => (down.current = false),
    onPointerCancel: () => (down.current = false),
    onKeyDown: (e: React.KeyboardEvent) => {
      const n = blocks.length;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") setActive((a) => (a === null ? 0 : Math.min(n - 1, a + 1)));
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") setActive((a) => (a === null ? 0 : Math.max(0, a - 1)));
      else if (e.key === "Escape") setActive(null);
      else return;
      e.preventDefault();
    },
  };
  const aria = {
    role: "slider" as const,
    tabIndex: 0,
    "aria-label": `Blokken van ${w.name} ${w.detail}. Tik of veeg om een blok te kiezen.`,
    "aria-valuemin": 1,
    "aria-valuemax": blocks.length,
    "aria-valuenow": active === null ? 1 : active + 1,
    "aria-valuetext": active === null ? `${blocks.length} blokken` : blocks[active].text,
    "data-testid": "profile",
  };
  return { active, setActive, blocks, handlers, aria };
}

/** The strip under the profile: "Blok 3 van 7 · 10 min · 230–245 W · sweetspot", the zone in text and colour. */
export function BlockStrip({ blocks, active, className = "", hint = "Tik op een blok voor de details, of veeg erover." }: { blocks: ReturnType<typeof blocksOf>; active: number | null; className?: string; hint?: string }) {
  const b = active === null ? null : blocks[active];
  return (
    <div className={`block-strip ${className}`} aria-live="polite" data-testid="block-strip">
      {b ? (
        <p className="flex min-h-11 items-center gap-2 t-label">
          <ZoneChip zone={b.zone} />
          <span>{b.text}</span>
        </p>
      ) : (
        <p className="flex min-h-11 items-center t-caption text-muted">{hint}</p>
      )}
      <ol className="sr-only" aria-label="Alle blokken">
        {blocks.map((x) => (
          <li key={x.index}>
            {x.text}, zone {x.zone} {ZONE_LABEL[x.zone]}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ZoneChip({ zone }: { zone: Zone }) {
  return (
    <span className="zone-chip inline-flex shrink-0 items-center gap-1 t-caption">
      <span aria-hidden className="inline-block size-2.5 rounded-control" style={{ background: zoneVar(zone) }} />Z{zone === 6 ? "6–7" : zone}
    </span>
  );
}

export const zoneVar = (zone: Zone) => `var(--t-color-z${zone})`;
export const pctVar = (pct: number) => zoneVar(zoneOf(pct));

/** Block profile: height = % threshold, colour = zone. Active block highlighted, the others step back. */
export function BlockProfile({ segments, height = 72, gap = 1, label, active = null }: { segments: Segment[]; height?: number; gap?: number; label?: string; active?: number | null }) {
  const total = segments.reduce((s, g) => s + g.min, 0);
  const W = 300;
  let x = 0;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="block w-full" style={{ height }} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {segments.map((s, i) => {
        const w = (s.min / total) * W;
        const h = Math.max(4, (Math.min(s.pct, 125) / 125) * height);
        const r = (
          <rect
            key={i}
            x={x + gap / 2}
            y={height - h}
            width={Math.max(0.5, w - gap)}
            height={h}
            fill={pctVar(s.pct)}
            className="motion-tap"
            style={{ opacity: active === null || active === i ? 1 : 0.35 }}
            data-active={active === i ? "true" : undefined}
          />
        );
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
          <span aria-hidden className="inline-block size-2.5" style={{ background: zoneVar(z) }} />Z{z} {ZONE_LABEL[z]}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ Waarom vandaag? (r4 §2.1, D1) */

/** Two lines, always visible: why today + what it does for your goal. A third reason is one tap further. */
export function WhyToday({ why, className = "", headClass = "t-label text-muted" }: { why: readonly (string | undefined)[]; className?: string; headClass?: string }) {
  const [more, setMore] = useState(false);
  const extra = why[2];
  return (
    <section className={className} aria-label="Waarom vandaag?" data-testid="why">
      <h3 className={headClass}>Waarom vandaag?</h3>
      <p className="mt-1 t-body">{why[0]}</p>
      <p className="mt-1 t-body text-muted">{why[1]}</p>
      {extra ? (
        more ? (
          <p className="mt-1 t-body text-muted">{extra}</p>
        ) : (
          <button type="button" className="min-h-11 t-caption underline underline-offset-4" onClick={() => setMore(true)}>
            Nog een reden
          </button>
        )
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ Week: blocks to the goal (r4 §2.2) */

/**
 * Horizontal strip with the blocks of the plan up to the goal, "je bent hier", tap = what the block does (r4 §2.2).
 * Widths follow the days. The whole strip is one tap/swipe target (like the profile), so narrow blocks stay reachable;
 * arrow keys walk through the blocks.
 */
export function PhaseStrip({ className = "", today = 0 }: { className?: string; today?: number }) {
  const first = PHASES[0].from;
  const last = PHASES[PHASES.length - 1].to;
  const span = last - first + 1;
  const current = PHASES.findIndex((p) => today >= p.from && today <= p.to);
  const [open, setOpen] = useState<number>(current);
  const sel = PHASES[open];
  const at = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const d = first + Math.floor(((e.clientX - r.left) / r.width) * span);
    const i = PHASES.findIndex((p) => d >= p.from && d <= p.to);
    // the goal day is 1 day wide: snap to it near the right edge
    return e.clientX > r.right - 14 ? PHASES.length - 1 : Math.max(0, i);
  };
  const down = useRef(false);
  return (
    <section className={`phase-strip ${className}`} aria-label="Waar je zit in je plan" data-testid="phase-strip">
      <div
        role="slider"
        tabIndex={0}
        aria-label="Blokken van je plan tot je doel"
        aria-valuemin={1}
        aria-valuemax={PHASES.length}
        aria-valuenow={open + 1}
        aria-valuetext={`${sel.name}${open === current ? ", je bent hier" : ""}: ${sel.what}`}
        className="profile-hit relative"
        onPointerDown={(e) => {
          down.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          setOpen(at(e));
        }}
        onPointerMove={(e) => down.current && setOpen(at(e))}
        onPointerUp={() => (down.current = false)}
        onPointerCancel={() => (down.current = false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setOpen((o) => Math.min(PHASES.length - 1, o + 1));
          else if (e.key === "ArrowLeft") setOpen((o) => Math.max(0, o - 1));
          else if (e.key === "Home") setOpen(0);
          else if (e.key === "End") setOpen(PHASES.length - 1);
          else return;
          e.preventDefault();
        }}
      >
        <ol className="flex gap-0.5" aria-hidden>
          {PHASES.map((p, i) => {
            const days = p.to - p.from + 1;
            return (
              <li
                key={p.key}
                style={{ flexGrow: i === current ? Math.max(days, 22) : Math.max(days, 3), flexBasis: 0 }}
                className={`phase-block motion-tap relative flex min-h-11 min-w-0 items-end justify-center px-0.5 pb-1 t-caption ${i === current ? "phase-on" : ""} ${p.key === "doel" ? "phase-goal" : ""} ${open === i ? "phase-open" : ""}`}
              >
                <span className="max-w-full truncate">{days >= 20 || i === current ? p.short : p.key === "doel" ? "★" : p.short.slice(0, 1)}</span>
                {i === current ? <span aria-hidden className="phase-here absolute -bottom-2 h-2 w-0.5" style={{ left: `${((today - p.from + 0.5) / days) * 100}%` }} /> : null}
              </li>
            );
          })}
        </ol>
      </div>
      <p className="mt-3 t-caption text-muted">
        <span className="text-ink">je bent hier</span> · {PHASES[current].name}, week 2 van 2 · tik op een blok
      </p>
      <p className="mt-1 min-h-12 t-body" data-testid="phase-what">
        <span className="t-label">{sel.name}:</span> {sel.what}
      </p>
    </section>
  );
}

/** Swapping trainings (r4 §2.2): drag a day onto another day, or tap "Wissel" and pick a day. Refusals come from the mock guardrail table. */
export function useSwap() {
  const [days, setDays] = useState<Day[]>(WEEK_DAYS);
  const [picking, setPicking] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [dragFrom, setDragFrom] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const tryswap = (a: string, b: string) => {
    if (a === b) return;
    const ans = swapAnswer(a, b, days);
    if (ans.ok) {
      setDays((d) => swapDays(d, a, b));
      setMessage({ ok: true, text: `Gewisseld: ${a} en ${b}.` });
    } else setMessage({ ok: false, text: `Dat gaat niet. ${ans.reason}` });
    setPicking(null);
  };
  const dayAt = (x: number, y: number) => (document.elementFromPoint(x, y)?.closest("[data-day]") as HTMLElement | null)?.dataset.day ?? null;
  /** Spread on the drag handle of a day. */
  const dragProps = (short: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      setDragFrom(short);
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (dragFrom) setOver(dayAt(e.clientX, e.clientY));
    },
    onPointerUp: (e: React.PointerEvent) => {
      const to = dayAt(e.clientX, e.clientY);
      if (dragFrom && to && to !== dragFrom) tryswap(dragFrom, to);
      setDragFrom(null);
      setOver(null);
    },
    onPointerCancel: () => {
      setDragFrom(null);
      setOver(null);
    },
  });
  return { days, picking, startPick: setPicking, pick: (to: string) => picking && tryswap(picking, to), message, clear: () => setMessage(null), dragProps, dragFrom, over };
}

/** "Wissel": pick a day. One line per day. */
export function SwapPicker({ from, days, onPick, onCancel, className = "" }: { from: string; days: Day[]; onPick: (to: string) => void; onCancel: () => void; className?: string }) {
  const d = days.find((x) => x.short === from)!;
  return (
    <div className={`sheet ${className}`} role="dialog" aria-label={`Wissel ${d.name} met`}>
      <p className="t-label">Wissel {d.name.toLowerCase()} ({d.short}) met</p>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {days
          .filter((x) => x.short !== from && x.status !== "gereden")
          .map((x) => (
            <li key={x.short}>
              <button type="button" className="sheet-option flex min-h-12 w-full flex-col items-center justify-center t-label" onClick={() => onPick(x.short)} data-testid={`swap-to-${x.short}`}>
                {x.short} {x.num}
                <span className="t-caption text-muted">{x.category === "rust" ? "rust" : x.name.split(" ")[0].toLowerCase()}</span>
              </button>
            </li>
          ))}
      </ul>
      <button type="button" className="mt-2 min-h-11 min-w-11 px-2 t-label underline underline-offset-4" onClick={onCancel}>
        Annuleer
      </button>
    </div>
  );
}

export function SwapMessage({ message, onClose, className = "" }: { message: { ok: boolean; text: string } | null; onClose: () => void; className?: string }) {
  if (!message) return null;
  return (
    <div role="status" className={`swap-msg flex items-center gap-3 ${message.ok ? "" : "swap-refused"} ${className}`} data-testid="swap-message">
      <p className="flex-1 t-body">{message.text}</p>
      <button type="button" className="min-h-11 min-w-11 t-label underline underline-offset-4" onClick={onClose}>
        Ok
      </button>
    </div>
  );
}

/** Replace a training by one from the library (r4 §4.1): same day, same duration. */
export function LibrarySheet({ day, onClose, onPick, className = "" }: { day: Day; onClose: () => void; onPick: (name: string) => void; className?: string }) {
  const groups = [...new Set(LIBRARY.map((l) => l.group))];
  const start = LIBRARY.find((l) => l.category === day.category)?.group ?? groups[0];
  const [group, setGroup] = useState(start);
  const items = LIBRARY.filter((l) => l.group === group);
  return (
    <div className={`sheet ${className}`} role="dialog" aria-label={`Vervang ${day.name}`} data-testid="library">
      <p className="t-label">
        Vervang op {day.short} {day.num}, {day.minutes} min
      </p>
      <p className="t-caption text-muted">Uit de bibliotheek van {LIBRARY.length} trainingen.</p>
      <ul className="-mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1">
        {groups.map((g) => (
          <li key={g} className="shrink-0">
            <button type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className={`sheet-chip min-h-11 px-3 t-caption ${g === group ? "sheet-chip-on" : ""}`}>
              {g}
            </button>
          </li>
        ))}
      </ul>
      <ul className="mt-1">
        {items.map((l) => {
          const fitsDay = l.min <= day.minutes;
          return (
            <li key={l.name}>
              <button type="button" disabled={!fitsDay} onClick={() => onPick(l.name)} className="flex min-h-12 w-full items-center justify-between gap-3 text-left t-body disabled:text-muted">
                <span>{l.name}</span>
                <span className="t-caption text-muted">{fitsDay ? `${day.minutes} min` : `vanaf ${l.min} min`}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" className="mt-1 min-h-11 min-w-11 px-2 t-label underline underline-offset-4" onClick={onClose}>
        Sluit
      </button>
    </div>
  );
}

/** Start screen of "Plan aanpassen" (r4 §2.2): the details follow in Figma. */
export function PlanScreen({ dir, navClass, rowClass = "" }: { dir: DirKey; navClass: string; rowClass?: string }) {
  return (
    <Shell dir={dir} active={null} navClass={navClass}>
      <Link href={`/s0/${dir}/week`} className="inline-flex min-h-11 items-center t-label underline underline-offset-4">
        Terug naar je week
      </Link>
      <h1 className="mt-2 t-display">Plan aanpassen</h1>
      <p className="mt-1 t-body text-muted">Je doelen, je tijd en hoe lang je programma loopt. Eddy rekent je plan opnieuw uit; je ziet eerst wat er verandert.</p>
      <ul className="mt-5 flex flex-col gap-2" data-testid="plan-settings">
        {PLAN_SETTINGS.map((s) => (
          <li key={s.key}>
            <button type="button" className={`plan-row motion-tap press flex min-h-16 w-full items-center gap-3 text-left ${rowClass}`}>
              <span className="min-w-0 flex-1">
                <span className="block t-label">{s.label}</span>
                <span className="block t-body text-muted">{s.value}</span>
              </span>
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M6 3l5 5-5 5" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 t-caption text-muted">De detailschermen (doelen A en B, uren, ambitie, start en lengte) volgen in Figma na je keuze.</p>
    </Shell>
  );
}

/* ------------------------------------------------------------------ Misc */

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

/** Export: "Stuur naar je toestel" (Intervals linked) + file destinations. Toast confirms. */
export function useExport() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const say = (t: string) => {
    setToast(t);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  };
  return { toast, say, send: () => say("Staat klaar op je Garmin bij de volgende sync."), file: (k: string) => say(`${k} staat klaar om te delen.`) };
}

export const EXPORT_TARGETS = ["Zwift (.zwo)", "Garmin of Wahoo (.fit)"] as const;

export function Toast({ text, className = "" }: { text: string | null; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={`pointer-events-none fixed inset-x-0 bottom-20 z-30 mx-auto max-w-md px-4 ${className}`}>
      {text ? <p className="toast t-label px-4 py-3">{text}</p> : null}
    </div>
  );
}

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
