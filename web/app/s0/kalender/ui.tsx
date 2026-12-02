"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Abilities, LoadTimeline, PowerSpider } from "../charts";
import {
  ABILITY_INFO,
  BLOCK,
  CATEGORY_LABEL,
  CATEGORY_ZONE,
  GOAL,
  GOAL_FACTS,
  GOALS,
  KASSEI_INFO,
  PHASES,
  PR_MOMENTS,
  SEASON,
  TODAY,
  WEEK,
  buildWorkout,
  dayLabel,
  minutesLabel,
  phaseAt,
  timeRange,
  weekLine,
  weekPct,
  type Category,
  type Day,
  type SeasonDay,
  type Workout,
} from "../model";
import {
  BlockStrip,
  Disclosure,
  EXPORT_TARGETS,
  LibrarySheet,
  PhaseStrip,
  PlanScreen,
  Shell,
  StepButton,
  SwapMessage,
  SwapPicker,
  Toast,
  WhyToday,
  ZoneLegend,
  durationKeys,
  durationSliderProps,
  pctVar,
  useBlocks,
  useExport,
  useInitialMinutes,
  useSwap,
  useTodayState,
  zoneVar,
} from "../shared";

const NAV = "ka-nav";

/* ------------------------------------------------------------------ Glyph: one sign per day */
type GlyphKind = Category | "pr" | "doel";
type GlyphStatus = "gereden" | "vandaag" | "gepland";

/**
 * Shape = soort training, fill = gereden (vol) of gepland (omtrek), colour = the zone of its hardest part.
 * Today gets the violet ring. Never colour alone: the shape carries the category.
 */
export function Glyph({ kind, status, size = 24, label }: { kind: GlyphKind; status: GlyphStatus; size?: number; label?: string }) {
  const color = kind === "pr" || kind === "doel" ? "var(--t-color-text)" : kind === "rust" ? "var(--t-color-text-muted)" : zoneVar(CATEGORY_ZONE[kind]);
  const filled = status === "gereden";
  const p = { fill: filled ? color : "none", stroke: color, strokeWidth: 2, strokeLinejoin: "round" as const };
  const shape: Record<GlyphKind, React.ReactNode> = {
    rust: <line x1={8} x2={16} y1={12} y2={12} stroke={color} strokeWidth={2.5} strokeLinecap="round" />,
    herstel: <circle cx={12} cy={12} r={4} {...p} />,
    duur: <circle cx={12} cy={12} r={6.5} {...p} />,
    "lange-rit": <rect x={3} y={8} width={18} height={8} rx={4} {...p} />,
    sweetspot: <rect x={6} y={6} width={12} height={12} rx={1.5} {...p} />,
    drempel: <rect x={6} y={6} width={12} height={12} rx={1.5} {...p} />,
    vo2max: <path d="M12 5 L19.5 18 H4.5 Z" {...p} />,
    pr: <path d="M12 4 L20 12 L12 20 L4 12 Z" {...p} fill={status === "gepland" ? "none" : color} />,
    doel: (
      <>
        <line x1={7} x2={7} y1={4} y2={20} stroke={color} strokeWidth={2} strokeLinecap="round" />
        <path d="M7 5 H18 L15.5 8.5 L18 12 H7 Z" fill={color} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden={label ? undefined : true} role={label ? "img" : undefined} aria-label={label} className="shrink-0 overflow-visible">
      {status === "vandaag" ? <circle cx={12} cy={12} r={11.5} fill="none" stroke="var(--t-color-signature)" strokeWidth={2} /> : null}
      {shape[kind]}
    </svg>
  );
}

/* ------------------------------------------------------------------ Time mapping (Structured: the day as a timeline) */
const PX = 3; // px per minute up to 2 hours
const PX_LONG = 0.75; // px per minute above 2 hours, so 6 hours stays readable
const LEAD = 30; // the ruler starts 30 minutes before the training (18:00)
const mapMin = (m: number) => (m <= 120 ? m * PX : 120 * PX + (m - 120) * PX_LONG);
const clock = (t: number) => `${Math.floor(t / 60) % 24}:${String(t % 60).padStart(2, "0")}`;
const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="kalender" active="vandaag" navClass={NAV}>{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const w = s.hero;
  const b = useBlocks(w, "y");
  const start = toMin(TODAY.start);
  const drag = useRef<{ y: number; m0: number } | null>(null);
  const leadH = LEAD * 1.2; // the half hour before is compressed: the training is the subject
  const blockH = mapMin(s.minutes);
  // hour marks from 18:00 to the first full hour after the end
  const endT = start + s.minutes;
  const hours: number[] = [];
  for (let t = start - LEAD; t <= endT + 15; t += 60) hours.push(t);
  const yOf = (t: number) => (t <= start ? (t - (start - LEAD)) * 1.2 : leadH + mapMin(t - start));
  const totalH = leadH + blockH + 36;
  let acc = 0;

  return (
    <Shell dir="kalender" active="vandaag" navClass={NAV}>
      <h1 className="sr-only">Vandaag</h1>
      <p className="pt-2 t-label text-muted">
        {TODAY.weekday} {TODAY.date}
      </p>

      <article aria-labelledby="ka-hero-name" data-testid="hero" className="mt-2">
        <p className="flex items-center gap-2 t-label text-muted">
          <Glyph kind={w.category} status="vandaag" size={20} />
          {w.key ? (
            <span>
              Sleutelsessie <span className="ka-star" aria-hidden>★</span>
            </span>
          ) : (
            <span>{s.isRecommended ? "Past vandaag" : "Jouw keuze"}</span>
          )}
        </p>
        <h2 id="ka-hero-name" className="mt-1 t-display">
          {w.name} <span className="text-muted">{w.detail}</span>
        </h2>

        {/* the time range is the hero number; −/+ under it */}
        <p className="mt-3 t-hero tnum whitespace-nowrap" data-testid="minutes-range">
          {timeRange(TODAY.start, s.minutes)}
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="t-caption text-muted">
            <span className="t-number tnum text-ink">{minutesLabel(s.minutes)}</span>
            <br />
            {w.kasseien} kasseien · {weekPct(w.kasseien)}% van je weekdoel
          </p>
          <div className="flex shrink-0 gap-2">
            <StepButton dir={-1} onStep={s.step} className="ka-step press motion-tap">
              −
            </StepButton>
            <StepButton dir={1} onStep={s.step} className="ka-step press motion-tap">
              +
            </StepButton>
          </div>
        </div>

        {/* the evening as a timeline: ruler left, the training as a block, segments stacked by time */}
        <div className="ka-day relative mt-4" style={{ height: totalH }}>
          {hours.map((t) => (
            <div key={t} className="ka-hour absolute inset-x-0" style={{ top: yOf(t) }} aria-hidden>
              <span className="ka-hour-label t-caption text-muted tnum">{clock(t)}</span>
            </div>
          ))}
          <span className="ka-start absolute t-caption tnum" style={{ top: leadH - 9 }} aria-hidden>
            {TODAY.start}
          </span>
          <div className="ka-block absolute" style={{ top: leadH, height: blockH }}>
            <div className="profile-hit ka-segs absolute inset-0" {...b.aria} {...b.handlers}>
              {w.segments.map((g, i) => {
                const top = mapMin(acc);
                acc += g.min;
                const h = mapMin(acc) - top;
                const on = b.active === null || b.active === i;
                return (
                  <div key={i} className="ka-seg absolute left-0 motion-tap" style={{ top, height: h, opacity: on ? 1 : 0.35 }} data-active={b.active === i ? "true" : undefined}>
                    <span className="ka-seg-bar block h-full" style={{ width: `${(Math.min(g.pct, 125) / 125) * 100}%`, background: pctVar(g.pct) }} />
                    {h >= 18 ? (
                      <span className="ka-seg-label t-caption tnum" aria-hidden>
                        {g.min}′ · {b.blocks[i].watts}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
          {/* drag the bottom edge of the block: the training gets longer or shorter */}
          <div
            {...durationSliderProps(s.minutes)}
            aria-label={`Duur: sleep de onderkant van je training. Eindigt om ${clock(endT)}`}
            className="ka-handle absolute flex items-center justify-center"
            style={{ top: leadH + blockH - 22 }}
            onKeyDown={durationKeys(s.step, s.setMinutes)}
            onPointerDown={(e) => {
              drag.current = { y: e.clientY, m0: s.minutes };
              (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
              s.setDragging(true);
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              const dy = e.clientY - drag.current.y;
              const m0 = drag.current.m0;
              s.setMinutes(m0 + dy / (m0 + dy / PX > 120 ? PX_LONG * 1.6 : PX));
            }}
            onPointerUp={() => {
              drag.current = null;
              s.setDragging(false);
            }}
            onPointerCancel={() => {
              drag.current = null;
              s.setDragging(false);
            }}
          >
            <span className="ka-grip" aria-hidden />
            <span className="ka-end t-caption tnum" aria-hidden>
              {clock(endT)}
            </span>
          </div>
        </div>
        {s.minutes > 120 ? <p className="mt-1 t-caption text-muted">Boven 2 uur: duur of een lange rit. Houd −/+ ingedrukt om sneller te gaan.</p> : null}
        <BlockStrip blocks={b.blocks} active={b.active} className="mt-2" hint="Tik op een blok in je avond voor de details." />
        <ZoneLegend w={w} className="mt-1" />

        {s.isRecommended ? <WhyToday why={s.today.why} className="ka-why mt-4" /> : null}

        <button type="button" data-testid="primary" onClick={ex.send} className="press motion-tap mt-4 flex min-h-12 w-full items-center justify-center rounded-control bg-primary-fill t-label text-on-primary">
          Stuur naar je toestel
        </button>
        <ul className="mt-1 flex justify-center gap-4">
          {EXPORT_TARGETS.map((t) => (
            <li key={t}>
              <button type="button" className="min-h-11 t-caption underline underline-offset-4" onClick={() => ex.file(t)}>
                {t}
              </button>
            </li>
          ))}
        </ul>
      </article>

      <section className="mt-6" aria-labelledby="ka-alt">
        <h2 id="ka-alt" className="t-label text-muted">
          Of iets anders in hetzelfde slot, {minutesLabel(s.minutes)}
        </h2>
        <ul className="ka-list mt-2">
          {s.others.map((o) => (
            <li key={o.id}>
              <AltRow w={o} onPick={() => s.choose(o.id)} />
            </li>
          ))}
          <li className="flex min-h-14 items-center gap-3 px-3 text-muted">
            <Glyph kind="rust" status="gepland" />
            <span className="t-body">Rust vandaag. Telt ook.</span>
          </li>
        </ul>
      </section>

      <WeekGoal kasseien={w.kasseien} />
      <Toast text={ex.toast} />
    </Shell>
  );
}

function AltRow({ w, onPick }: { w: Workout; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="press motion-tap flex min-h-14 w-full items-center gap-3 px-3 text-left"
      aria-label={`Kies ${w.name} ${w.detail}, plus ${weekPct(w.kasseien)}% van je weekdoel`}
      data-testid="alternative"
    >
      <Glyph kind={w.category} status="gepland" />
      <span className="min-w-0 flex-1">
        <span className="block t-label">{w.name}</span>
        <span className="block t-caption text-muted">
          {w.detail} · {timeRange(TODAY.start, w.minutes)}
        </span>
      </span>
      <span className="t-number tnum">+{weekPct(w.kasseien)}%</span>
    </button>
  );
}

/** Week goal: a thin bar, ridden in ink, today in violet, with the goal edges. */
function WeekGoal({ kasseien }: { kasseien: number }) {
  const [info, setInfo] = useState(false);
  const S = 420;
  const pct = (k: number) => `${(Math.min(k, S) / S) * 100}%`;
  return (
    <section className="mt-6" aria-labelledby="ka-week">
      <h2 id="ka-week" className="t-label text-muted">
        Je week
      </h2>
      <div className="relative mt-3 h-3" aria-hidden>
        <div className="absolute inset-0 rounded-row bg-track" />
        <div className="absolute inset-y-0 left-0 rounded-l-row bg-ink" style={{ width: pct(WEEK.done) }} />
        <div className="ka-preview absolute inset-y-0" style={{ left: pct(WEEK.done), width: pct(kasseien) }} />
        {[WEEK.goalLow, WEEK.goalHigh].map((v) => (
          <span key={v} className="absolute -top-1.5 -bottom-1.5 w-0.5 bg-ink" style={{ left: pct(v) }} />
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 t-body">
        <span>
          <span className="t-number tnum">{WEEK.done}</span> van {WEEK.goalLow}–{WEEK.goalHigh} kasseien in de laatste 7 dagen
        </span>
        <button type="button" className="ka-info min-h-11 min-w-11 t-caption underline underline-offset-4" aria-expanded={info} aria-label="Wat is een kassei?" onClick={() => setInfo(!info)}>
          kassei?
        </button>
      </p>
      {info ? <p className="t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="t-body" data-testid="week-line">
        {weekLine(kasseien)} <span className="text-muted">Effen is gereden, violet is vandaag.</span>
      </p>
      <p className="mt-1 t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, <span className="text-success">{BLOCK.status}</span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ Week */
const dayStart = (d: Day) => (d.short === "za" || d.short === "zo" ? "9:00" : TODAY.start);

export function Week() {
  const [open, setOpen] = useState(false);
  const sw = useSwap();
  const [replace, setReplace] = useState<string | null>(null);
  const [focus, setFocus] = useState("di");
  const ex = useExport();
  const replaceDay = sw.days.find((d) => d.short === replace);
  const fd = sw.days.find((d) => d.short === focus)!;
  return (
    <Shell dir="kalender" active="week" navClass={NAV}>
      <div className="flex items-baseline justify-between pt-2">
        <h1 className="t-display">Deze week</h1>
        <Link href="/s0/kalender/plan" className="inline-flex min-h-11 items-center t-label underline underline-offset-4">
          Plan aanpassen
        </Link>
      </div>
      <p className="t-caption text-muted">8 tot 14 maart · nog {GOAL.daysLeft} dagen tot je doel</p>

      {/* week strip: one glyph per day; tap = that day's timeline */}
      <ol className="ka-strip mt-4 grid grid-cols-7" aria-label="Dagen van deze week">
        {sw.days.map((d) => (
          <li key={d.num}>
            <button
              type="button"
              onClick={() => setFocus(d.short)}
              aria-pressed={focus === d.short}
              aria-label={`${d.short} ${d.num}: ${d.name}${d.status === "vandaag" ? ", vandaag" : d.status === "gereden" ? ", gereden" : ""}`}
              className={`ka-strip-day motion-tap flex min-h-16 w-full flex-col items-center justify-center gap-1 ${focus === d.short ? "ka-strip-on" : ""}`}
            >
              <span className="t-caption text-muted">{d.short}</span>
              <Glyph kind={d.category} status={d.status} size={22} />
              <span className="t-caption tnum">{d.num}</span>
            </button>
          </li>
        ))}
      </ol>
      <DayDetail d={fd} />

      <PhaseStrip className="mt-6" />

      <h2 className="mt-6 t-label text-muted">Je dagen</h2>
      <p className="t-caption text-muted">Sleep een teken naar een andere dag om te wisselen, of tik op Wissel.</p>
      <ul className="ka-list mt-2">
        {sw.days.map((d) => (
          <li
            key={d.num}
            data-day={d.short}
            className={`ka-row flex min-h-16 items-center gap-2 pr-1 ${sw.over === d.short && sw.dragFrom !== d.short ? "drag-over" : ""} ${sw.dragFrom === d.short ? "drag-from" : ""}`}
          >
            <span className="w-12 shrink-0 pl-3 t-caption text-muted">
              {d.short} <span className="tnum">{d.num}</span>
            </span>
            <span className={`flex size-11 shrink-0 items-center justify-center ${d.status !== "gereden" ? "drag-handle" : ""}`} {...(d.status !== "gereden" ? sw.dragProps(d.short) : {})} aria-hidden>
              <Glyph kind={d.category} status={d.status} />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block t-label ${d.category === "rust" ? "text-muted" : ""}`}>
                {d.name} {d.key ? <span className="ka-star" aria-label="sleutelsessie">★</span> : null}
              </span>
              <span className="block t-caption text-muted tnum">
                {d.category === "rust" ? "Rust telt ook" : `${timeRange(dayStart(d), d.minutes)} · ${minutesLabel(d.minutes)}`}
                {d.status === "vandaag" ? " · vandaag" : d.status === "gereden" ? " · gereden" : ""}
              </span>
            </span>
            {d.status !== "gereden" ? (
              <span className="flex shrink-0">
                <button type="button" className="min-h-11 min-w-11 px-1 t-caption underline underline-offset-4" data-testid={`swap-${d.short}`} onClick={() => sw.startPick(d.short)}>
                  Wissel
                </button>
                {d.category !== "rust" ? (
                  <button type="button" className="min-h-11 min-w-11 px-1 t-caption underline underline-offset-4" data-testid={`replace-${d.short}`} onClick={() => setReplace(d.short)}>
                    Vervang
                  </button>
                ) : null}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
      {sw.picking ? <SwapPicker from={sw.picking} days={sw.days} onPick={sw.pick} onCancel={() => sw.startPick(null)} /> : null}
      <SwapMessage message={sw.message} onClose={sw.clear} />
      {replaceDay ? (
        <LibrarySheet
          day={replaceDay}
          onClose={() => setReplace(null)}
          onPick={(n) => {
            setReplace(null);
            ex.say(`${n} staat nu op ${replaceDay.short} ${replaceDay.num}.`);
          }}
        />
      ) : null}

      <WeekGoal kasseien={56} />
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="press motion-tap mt-6 flex min-h-12 w-full items-center justify-center rounded-control bg-primary-fill t-label text-on-primary" data-testid="primary">
        Pas je week aan
      </button>
      {open ? (
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {["Drukke week", "Ziek", "Vakantie"].map((a) => (
            <li key={a}>
              <button type="button" className="ka-option flex min-h-12 w-full items-center justify-center t-label">
                {a}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Toast text={ex.toast} />
    </Shell>
  );
}

/** The chosen day of the strip as a small timeline (Structured): time left, the training as a block of segments. */
function DayDetail({ d }: { d: Day }) {
  if (d.category === "rust")
    return (
      <div className="ka-detail mt-2 flex min-h-16 items-center gap-3 px-3" aria-live="polite">
        <Glyph kind="rust" status="gepland" />
        <p className="t-body">
          {d.short} {d.num}: rust. Telt ook.
        </p>
      </div>
    );
  const w = buildWorkout(d.category, d.minutes);
  return (
    <div className="ka-detail mt-2 flex gap-3 p-3" aria-live="polite">
      <MiniTimeline w={w} start={dayStart(d)} />
      <div className="min-w-0 flex-1">
        <p className="t-label">
          {d.short} {d.num} · {d.name}
        </p>
        <p className="t-caption text-muted tnum">
          {timeRange(dayStart(d), d.minutes)} · {w.kasseien} kasseien
          {d.status === "gereden" ? " · gereden" : d.status === "vandaag" ? " · vandaag" : ""}
        </p>
      </div>
    </div>
  );
}

function MiniTimeline({ w, start, scale = 0.9, cap = 160, wide = false }: { w: Workout; start: string; scale?: number; cap?: number; wide?: boolean }) {
  const H = Math.min(cap, Math.max(48, w.minutes * scale));
  let acc = 0;
  return (
    <div className={`ka-mini relative shrink-0 ${wide ? "ka-mini-wide" : ""}`} style={{ height: H }} aria-hidden>
      <span className="ka-mini-time t-caption tnum text-muted">{start}</span>
      <div className="ka-mini-col absolute">
        {w.segments.map((g, i) => {
          const top = (acc / w.minutes) * H;
          acc += g.min;
          const h = (g.min / w.minutes) * H;
          return <span key={i} className="absolute left-0 block" style={{ top, height: Math.max(1, h - 0.5), width: `${(Math.min(g.pct, 125) / 125) * 100}%`, background: pctVar(g.pct) }} />;
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Voortgang: the season grid */
const SEASON_MIN: Partial<Record<GlyphKind, number>> = { duur: 75, sweetspot: 60, vo2max: 45, herstel: 30, "lange-rit": 150, drempel: 60 };
const SHORT_PHASE: Record<string, string> = { Herstelweek: "Herstel" };
const PHASE_CLASS: Record<string, string> = { basis: "ka-ph-basis", herstel: "ka-ph-herstel", opbouw: "ka-ph-opbouw", specifiek: "ka-ph-specifiek", taper: "ka-ph-taper", doel: "ka-ph-taper" };
const phaseClass = (day: number) => PHASE_CLASS[phaseAt(day).key.replace(/-\d$/, "")] ?? "";

function SeasonGrid() {
  const first = PHASES[0].from; // Monday 14 December
  const last = GOAL.daysLeft;
  const weeks: number[] = [];
  for (let m = first; m <= last; m += 7) weeks.push(m);
  const byDay = new Map(SEASON.map((s) => [s.day, s]));
  const [sel, setSel] = useState<number | null>(null);
  const [cursor, setCursor] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  // Focus moves into the opened day and back to the grid when it closes.
  useEffect(() => {
    if (sel !== null) back.current?.focus({ preventScroll: true });
  }, [sel]);
  const close = () => {
    setSel(null);
    grid.current?.focus({ preventScroll: true });
  };
  const rowH = 44; // a whole row is a 44 px tap target
  const labelW = 72;
  const cellAt = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const col = Math.floor(((e.clientX - r.left - labelW) / (r.width - labelW)) * 7);
    const row = Math.floor((e.clientY - r.top) / rowH);
    if (col < 0 || col > 6 || row < 0 || row >= weeks.length) return null;
    const d = weeks[row] + col;
    return d >= SEASON[0].day && d <= last ? d : null;
  };
  const open = (d: number) => {
    setCursor(d);
    setSel(d);
  };
  const cur = byDay.get(cursor);
  const valueText = cur ? `${dayLabel(cursor)}: ${seasonName(cur)}, ${phaseAt(cursor).name}` : dayLabel(cursor);
  // origin of the zoom = the tapped cell
  const origin = sel === null ? "50% 50%" : (() => {
    const row = weeks.findIndex((m) => sel >= m && sel < m + 7);
    const col = sel - weeks[row];
    return `${labelW + (col + 0.5) * 41}px ${row * rowH + rowH / 2}px`;
  })();
  return (
    <div ref={wrap} className="relative">
      <div className="ka-grid-head grid t-caption text-muted" aria-hidden>
        <span />
        {["ma", "di", "wo", "do", "vr", "za", "zo"].map((d) => (
          <span key={d} className="text-center">
            {d}
          </span>
        ))}
      </div>
      <div
        ref={grid}
        data-signature
        data-testid="season-grid"
        role="slider"
        tabIndex={0}
        aria-label="Je seizoen tot je doel, één teken per dag. Tik op een dag of gebruik de pijltjes, Enter opent de dag."
        aria-valuemin={SEASON[0].day}
        aria-valuemax={last}
        aria-valuenow={cursor}
        aria-valuetext={valueText}
        className="ka-grid profile-hit relative"
        onPointerUp={(e) => {
          const d = cellAt(e);
          if (d !== null) open(d);
        }}
        onKeyDown={(e) => {
          const k = e.key;
          if (k === "ArrowRight") setCursor((c) => Math.min(last, c + 1));
          else if (k === "ArrowLeft") setCursor((c) => Math.max(SEASON[0].day, c - 1));
          else if (k === "ArrowDown") setCursor((c) => Math.min(last, c + 7));
          else if (k === "ArrowUp") setCursor((c) => Math.max(SEASON[0].day, c - 7));
          else if (k === "Enter" || k === " ") setSel(cursor);
          else if (k === "Escape") close();
          else return;
          e.preventDefault();
        }}
      >
        {weeks.map((m, r) => {
          const ph = phaseAt(Math.max(m, SEASON[0].day));
          const firstOfPhase = r === 0 || phaseAt(weeks[r - 1] + 6).key !== phaseAt(m + 6).key;
          return (
            <div key={m} className={`ka-week grid items-center ${phaseClass(m + 3)}`} style={{ height: rowH }}>
              <span className="ka-week-label t-caption truncate">{firstOfPhase ? SHORT_PHASE[phaseAt(m + 3).name] ?? phaseAt(m + 3).name : r === 0 ? ph.name : <span className="text-muted tnum">{dayLabel(m).split(" ").slice(1, 3).join(" ").replace("maart", "mrt")}</span>}</span>
              {Array.from({ length: 7 }, (_, i) => {
                const d = m + i;
                const sd = byDay.get(d);
                return (
                  <span key={i} className={`ka-cell flex items-center justify-center ${cursor === d ? "ka-cell-cursor" : ""}`} data-d={d}>
                    {sd ? <Glyph kind={sd.category} status={sd.status} size={20} /> : null}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
      {sel !== null ? (
        <div className="ka-zoom absolute inset-0 z-10 p-4" style={{ transformOrigin: origin }} role="dialog" aria-label={dayLabel(sel)} data-testid="season-day" onKeyDown={(e) => e.key === "Escape" && close()}>
          <SeasonDayView day={sel} />
          <button ref={back} type="button" className="mt-3 min-h-11 t-label underline underline-offset-4" onClick={close}>
            Terug naar je seizoen
          </button>
        </div>
      ) : null}
    </div>
  );
}

function seasonName(s: SeasonDay) {
  if (s.category === "pr") return `PR-moment ${PR_MOMENTS.find((m) => m.day === s.day)?.what ?? ""}`.trim();
  if (s.category === "doel") return `${GOALS.find((g) => g.day === s.day)?.prio ?? ""}-doel ${GOALS.find((g) => g.day === s.day)?.name ?? ""}`;
  return CATEGORY_LABEL[s.category];
}

function SeasonDayView({ day }: { day: number }) {
  const s = SEASON.find((x) => x.day === day)!;
  const pr = PR_MOMENTS.find((m) => m.day === day);
  const goal = GOALS.find((g) => g.day === day);
  const minutes = SEASON_MIN[s.category];
  const w = minutes && s.category !== "pr" && s.category !== "doel" && s.category !== "rust" ? buildWorkout(s.category, minutes) : null;
  const start = day % 7 === 4 || day % 7 === 5 || day % 7 === -2 || day % 7 === -3 ? "9:00" : TODAY.start;
  return (
    <div>
      <p className="t-caption text-muted">
        {phaseAt(day).name} · {s.status === "gereden" ? "gereden" : s.status === "vandaag" ? "vandaag" : "gepland"}
      </p>
      <p className="mt-1 flex items-center gap-2 t-title">
        <Glyph kind={s.category} status={s.status} size={24} />
        {dayLabel(day)}
      </p>
      <p className="mt-2 t-body">{seasonName(s)}</p>
      {pr ? <p className="t-body text-muted">{pr.result}</p> : null}
      {goal ? <p className="t-body text-muted">{goal.date}{goal.prio === "A" ? `, ${GOAL.km} km` : ""}</p> : null}
      {w ? (
        <div className="mt-3 flex gap-3">
          <MiniTimeline w={w} start={start} scale={2.4} cap={300} wide />
          <p className="t-caption text-muted tnum">
            {w.detail}
            <br />
            {timeRange(start, w.minutes)}
            <br />
            {w.kasseien} kasseien
          </p>
        </div>
      ) : s.category === "rust" ? (
        <p className="t-body text-muted">Rust telt ook.</p>
      ) : null}
    </div>
  );
}

export function Voortgang() {
  return (
    <Shell dir="kalender" active="voortgang" navClass={NAV}>
      <h1 className="pt-2 t-display">{GOAL.name}</h1>
      <p className="mt-1 t-body text-muted">
        {GOAL.date} · {GOAL.km} km · A-doel
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="t-hero tnum">{GOAL.daysLeft}</span>
        <span className="t-body">dagen te gaan</span>
      </p>

      <section className="mt-6" aria-labelledby="ka-season">
        <h2 id="ka-season" className="t-title">
          Je seizoen tot 3 april
        </h2>
        <p className="mt-1 t-body text-muted">Elke dag één teken. Tik op een dag om hem te openen.</p>
        <div className="mt-3">
          <SeasonGrid />
        </div>
        <GlyphLegend />
      </section>

      <section className="ka-section mt-8" aria-labelledby="ka-abil">
        <h2 id="ka-abil" className="t-title">
          Je 3 vermogens
        </h2>
        <p className="t-caption text-muted">nu, en wat je doel vraagt</p>
        <Abilities className="mt-4" />
        <Disclosure className="mt-3" summaryClass="t-body" summary="Hoe meten we dit?">
          <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
            {ABILITY_INFO.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Disclosure>
      </section>

      <section className="ka-section mt-8" aria-labelledby="ka-fit">
        <h2 id="ka-fit" className="t-title">
          Belasting naar 3 april
        </h2>
        <p className="mt-1 t-body">Je trainingsbasis groeit tot {GOAL.ctlGoal}, de laatste week rij je fris naar de start.</p>
        <div className="mt-3">
          <LoadTimeline skin={{ base: "var(--t-color-signature)", accent: "var(--t-color-signature)", fresh: "var(--t-color-z2)", main: 2.5 }} />
        </div>
      </section>

      <section className="ka-section mt-8" aria-labelledby="ka-spider">
        <h2 id="ka-spider" className="t-title">
          Je vermogensprofiel
        </h2>
        <PowerSpider className="mt-2" />
      </section>

      <section className="ka-section mt-8" aria-labelledby="ka-goal">
        <h2 id="ka-goal" className="t-title">
          Voor je doel
        </h2>
        <ul className="mt-2 flex flex-col gap-3 t-body">
          {GOAL_FACTS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}

function GlyphLegend() {
  const items: { kind: GlyphKind; status: GlyphStatus; label: string }[] = [
    { kind: "duur", status: "gereden", label: "gereden" },
    { kind: "duur", status: "gepland", label: "gepland" },
    { kind: "sweetspot", status: "vandaag", label: "vandaag" },
    { kind: "pr", status: "gereden", label: "PR-moment" },
    { kind: "doel", status: "gepland", label: "doel" },
  ];
  const shapes: { kind: GlyphKind; label: string }[] = [
    { kind: "herstel", label: "herstel" },
    { kind: "duur", label: "duur" },
    { kind: "lange-rit", label: "lange rit" },
    { kind: "sweetspot", label: "sweetspot, drempel" },
    { kind: "vo2max", label: "VO2max" },
    { kind: "rust", label: "rust" },
  ];
  return (
    <div className="mt-3 flex flex-col gap-1 t-caption text-muted">
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-1">
            <Glyph kind={i.kind} status={i.status} size={16} /> {i.label}
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {shapes.map((i) => (
          <li key={i.label} className="flex items-center gap-1">
            <Glyph kind={i.kind} status="gereden" size={16} /> {i.label}
          </li>
        ))}
      </ul>
      <p>Een getinte rij is een blok: herstelweek, opbouw, specifiek of taper.</p>
    </div>
  );
}

export function Plan() {
  return <PlanScreen dir="kalender" navClass={NAV} rowClass="ka-plan-row" />;
}

