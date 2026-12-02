"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Abilities, LoadTimeline, PowerSpider } from "../charts";
import { ABILITY_INFO, BLOCK, GOAL, GOAL_FACTS, KASSEI_INFO, TODAY, WEEK, buildWorkout, dayLoad, minutesLabel, weekLine, weekPct, zoneOf, type Segment, type Workout } from "../model";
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
  profileLabel,
  useBlocks,
  useExport,
  useInitialMinutes,
  useSwap,
  useTodayState,
} from "../shared";

const VB_W = 358;
const NAV = "bu-nav";

/** Builds a smooth-cornered line through the segments (x in px, y = % threshold). */
function linePoints(segments: Segment[], x0: number, pxPerMin: number, y: (pct: number) => number) {
  const pts: [number, number][] = [];
  let x = x0;
  for (const s of segments) {
    const w = s.min * pxPerMin;
    const ramp = Math.min(3, w / 4);
    pts.push([x + ramp, y(s.pct)], [x + w - ramp, y(s.pct)]);
    x += w;
  }
  return { pts, end: x };
}
const toPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/**
 * The time axis of the profile. It stays put while the duration changes, so +/−, the number and a drag all move the end
 * of the line (the round-3 bug: the line re-fitted to the edge and did not seem to change). It only zooms out when the
 * line would run off the edge, and then shows its new scale on the ticks.
 */
const AXES = [90, 120, 180, 240, 360];
const axisFor = (m: number) => AXES.find((a) => m <= a * 0.92) ?? 360;

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="blauw-uur" active="vandaag" navClass={NAV}>{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const [hint, setHint] = useState(false);
  const w = s.hero;

  useEffect(() => {
    try {
      setHint(window.localStorage.getItem("eddy-s0-bu-hint") !== "seen");
    } catch {
      setHint(true);
    }
  }, []);
  const hintSeen = () => {
    setHint(false);
    try {
      window.localStorage.setItem("eddy-s0-bu-hint", "seen");
    } catch {}
  };

  return (
    <Shell dir="blauw-uur" active="vandaag" navClass={NAV}>
      <h1 className="sr-only">Vandaag</h1>
      <p className="pt-2 t-label text-muted">
        {TODAY.weekday} {TODAY.date}
      </p>
      <article aria-labelledby="bu-hero-name" data-testid="hero">
        <h2 id="bu-hero-name" className="mt-3 t-display">
          {w.name} {w.detail} {w.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
        </h2>
        {!s.isRecommended ? <p className="t-caption text-muted">Jouw keuze in plaats van de aanbevolen training.</p> : null}
        <ProfileLine
          w={w}
          minutes={s.minutes}
          setMinutes={(m) => {
            s.setMinutes(m);
            if (hint) hintSeen();
          }}
          step={s.step}
          dragging={s.dragging}
          onDragState={s.setDragging}
        />
        {hint ? <p className="t-caption text-muted">Sleep het einde van de lijn om korter of langer te trainen. Tik op de lijn voor een blok.</p> : null}
        <div className="mt-2 flex items-end justify-between">
          <p className="flex items-baseline gap-2">
            <span className="t-hero tnum" data-testid="minutes">
              {s.minutes}
            </span>
            <span className="t-title text-muted">min</span>
            {s.minutes > 120 ? <span className="t-label text-muted">= {minutesLabel(s.minutes)}</span> : null}
          </p>
          <div className="mb-3 flex gap-2">
            <StepButton dir={-1} onStep={s.step} className="bu-step press motion-tap">
              −
            </StepButton>
            <StepButton dir={1} onStep={s.step} className="bu-step press motion-tap">
              +
            </StepButton>
          </div>
        </div>
        <p className="t-body">
          {w.kasseien} kasseien, {weekPct(w.kasseien)}% van je weekdoel
        </p>
        {s.isRecommended ? <WhyToday why={s.today.why} className="mt-4" /> : null}
        <button type="button" data-testid="primary" onClick={ex.send} className="bu-primary press motion-tap mt-5 flex min-h-12 w-full items-center justify-center rounded-control t-label text-on-primary">
          Stuur naar je toestel
        </button>
        <Disclosure summaryClass="t-label text-muted justify-center" summary="Ander toestel of bestand">
          <ul className="mb-2 flex flex-col items-center">
            {EXPORT_TARGETS.map((t) => (
              <li key={t}>
                <button type="button" className="min-h-11 t-label underline underline-offset-4" onClick={() => ex.file(t)}>
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </Disclosure>
      </article>

      <section className="mt-8" aria-labelledby="bu-alt">
        <h2 id="bu-alt" className="t-label text-muted">
          Of iets anders, {minutesLabel(s.minutes)}
        </h2>
        <ul className="mt-1">
          {s.others.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => s.choose(o.id)}
                className="press motion-tap flex min-h-14 w-full items-center gap-4 text-left"
                aria-label={`Kies ${o.name} ${o.detail}, plus ${weekPct(o.kasseien)}% van je weekdoel`}
                data-testid="alternative"
              >
                <span className="w-24 t-label">{o.name}</span>
                <span className="flex-1">
                  <Sparkline segments={o.segments} />
                </span>
                <span className="w-14 text-right t-label tnum">+{weekPct(o.kasseien)}%</span>
              </button>
            </li>
          ))}
          <li className="flex min-h-14 items-center t-label text-muted">Rust vandaag. Telt ook.</li>
        </ul>
      </section>
      <WeekGoal kasseien={w.kasseien} />
      <Toast text={ex.toast} />
    </Shell>
  );
}

/**
 * Signature: the profile is one line. It draws itself on open (300 ms) and stretches with the duration: drag its end,
 * tap −/+ or use the arrow keys. Tap or swipe over the line to read a block.
 */
function ProfileLine({
  w,
  minutes,
  setMinutes,
  step,
  dragging,
  onDragState,
}: {
  w: Workout;
  minutes: number;
  setMinutes: (m: number) => void;
  step: (d: 1 | -1) => void;
  dragging: boolean;
  onDragState: (d: boolean) => void;
}) {
  const H = 156;
  const b = useBlocks(w);
  const drag = useRef<{ x: number; m0: number; pxPerMin: number } | null>(null);
  const [axis, setAxis] = useState(() => axisFor(minutes));
  // While dragging the axis stays put; otherwise it zooms out (or back in) only when needed.
  useEffect(() => {
    if (!dragging) setAxis(axisFor(minutes));
  }, [minutes, dragging]);
  const shown = dragging ? Math.max(axis, minutes * 1.02) : axisFor(minutes);
  const base = H - 26;
  const y = (pct: number) => base - (Math.min(pct, 130) / 130) * (base - 12);
  const pxPerMin = (VB_W - 10) / shown;
  const { pts, end } = linePoints(w.segments, 0, pxPerMin, y);
  const tickEvery = shown <= 120 ? 30 : 60;
  const ticks = Array.from({ length: Math.floor(shown / tickEvery) + 1 }, (_, i) => i * tickEvery);
  let x = 0;
  return (
    <div className="relative mt-4">
      <svg viewBox={`0 0 ${VB_W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label={profileLabel(w)}>
        <g className="bu-draw" data-signature>
          {w.segments.map((s, i) => {
            const width = s.min * pxPerMin;
            const r = (
              <rect
                key={i}
                x={x}
                y={y(s.pct)}
                width={width}
                height={base - y(s.pct)}
                fill={`var(--t-color-z${zoneOf(s.pct)})`}
                className="bu-fill motion-tap"
                style={{ opacity: b.active === null ? undefined : b.active === i ? 1 : 0.25 }}
              />
            );
            x += width;
            return r;
          })}
          <path d={`M0,${base} ${toPath(pts).replace("M", "L")} L${end},${base}`} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" strokeLinejoin="round" data-testid="profile-line" />
        </g>
        <line x1={end} x2={VB_W} y1={base} y2={base} stroke="var(--t-color-track)" strokeWidth="var(--t-line-thin)" />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={t * pxPerMin} x2={t * pxPerMin} y1={base + 2} y2={base + 6} stroke="var(--t-color-text-muted)" strokeWidth="var(--t-line-thin)" />
            <text x={t * pxPerMin + (t === 0 ? 0 : -1)} y={base + 20} textAnchor={t === 0 ? "start" : "middle"} fill="var(--t-color-text-muted)" style={{ fontSize: "var(--t-type-caption)" }}>
              {t === 0 ? "0" : t < 120 || t % 60 ? `${t}′` : `${t / 60}u`}
            </text>
          </g>
        ))}
        <circle cx={end} cy={base} r={7} fill="var(--t-color-bg)" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" data-testid="profile-end" />
      </svg>
      {/* Tap/swipe surface over the line itself (not the empty axis after it). */}
      <div className="profile-hit absolute top-0 left-0" style={{ width: `${(end / VB_W) * 100}%`, height: base }} {...b.aria} {...b.handlers} />
      <div
        {...durationSliderProps(minutes)}
        aria-label="Duur: sleep het einde van de lijn"
        className="bu-handle absolute"
        style={{ left: `calc(${(end / VB_W) * 100}% - 22px)`, top: base - 22 }}
        onKeyDown={durationKeys(step, setMinutes)}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, m0: minutes, pxPerMin: (e.currentTarget.parentElement!.getBoundingClientRect().width / VB_W) * pxPerMin };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          onDragState(true);
        }}
        onPointerMove={(e) => {
          // 1:1 with the finger: the end of the line stays under your thumb.
          if (drag.current) setMinutes(drag.current.m0 + (e.clientX - drag.current.x) / drag.current.pxPerMin);
        }}
        onPointerUp={() => {
          drag.current = null;
          onDragState(false);
        }}
        onPointerCancel={() => {
          drag.current = null;
          onDragState(false);
        }}
      />
      <BlockStrip blocks={b.blocks} active={b.active} className="mt-1" />
      <ZoneLegend w={w} />
    </div>
  );
}

function Sparkline({ segments, w = 140, h = 24 }: { segments: Segment[]; w?: number; h?: number }) {
  const total = segments.reduce((s, g) => s + g.min, 0);
  const { pts } = linePoints(segments, 0, w / total, (pct) => h - 2 - (Math.min(pct, 130) / 130) * (h - 4));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full" style={{ height: h }} aria-hidden>
      <path d={toPath(pts)} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-thin)" strokeLinejoin="round" />
    </svg>
  );
}

/** Week goal as a line: solid = ridden, dotted = today's choice, ticks at the goal edges. */
function WeekGoal({ kasseien }: { kasseien: number }) {
  const [info, setInfo] = useState(false);
  const S = 420;
  const X = (k: number) => (Math.min(k, S) / S) * VB_W;
  return (
    <section className="mt-8" aria-labelledby="bu-week">
      <h2 id="bu-week" className="t-label text-muted">
        Je week
      </h2>
      <svg viewBox={`0 0 ${VB_W} 28`} className="mt-2 block w-full" style={{ height: 28 }} aria-hidden>
        <line x1={0} x2={VB_W} y1={14} y2={14} stroke="var(--t-color-track)" strokeWidth="var(--t-line-thin)" />
        <line x1={0} x2={X(WEEK.done)} y1={14} y2={14} stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" />
        <line x1={X(WEEK.done)} x2={X(WEEK.done + kasseien)} y1={14} y2={14} stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" strokeDasharray="1 4" strokeLinecap="round" data-testid="preview" />
        {[WEEK.goalLow, WEEK.goalHigh].map((v) => (
          <line key={v} x1={X(v)} x2={X(v)} y1={6} y2={22} stroke="var(--t-color-text-muted)" strokeWidth="var(--t-line-thin)" />
        ))}
      </svg>
      <p className="t-caption text-muted">Volle lijn is gereden, stippels zijn vandaag.</p>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="t-number">{WEEK.done}</span>
        <span className="t-body text-muted">
          van {WEEK.goalLow}–{WEEK.goalHigh} kasseien in 7 dagen
        </span>
        <button type="button" className="ml-auto min-h-11 min-w-11 t-caption underline underline-offset-4" aria-expanded={info} onClick={() => setInfo(!info)}>
          Kassei?
        </button>
      </p>
      {info ? <p className="t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="mt-1 t-body" data-testid="week-line">
        {weekLine(kasseien)}
      </p>
      <p className="t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, <span className="text-success">{BLOCK.status}</span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ Week */
export function Week() {
  const [open, setOpen] = useState(false);
  const sw = useSwap();
  const [replace, setReplace] = useState<string | null>(null);
  const ex = useExport();
  const replaceDay = sw.days.find((d) => d.short === replace);
  const H = 110;
  const col = VB_W / 7;
  const maxLoad = Math.max(...sw.days.map(dayLoad));
  const base = H - 4;
  const pts: [number, number][] = [[0, base]];
  sw.days.forEach((d, i) => {
    const x0 = i * col + 6;
    if (d.category === "rust") {
      pts.push([x0, base], [x0 + col - 12, base]);
      return;
    }
    const segs = buildWorkout(d.category, d.minutes).segments;
    const scale = 0.35 + (0.65 * dayLoad(d)) / maxLoad; // height follows the day's load
    const total = segs.reduce((s, g) => s + g.min, 0);
    const { pts: p } = linePoints(segs, x0, (col - 12) / total, (pct) => base - (Math.min(pct, 130) / 130) * (H - 14) * scale);
    pts.push([x0, base], ...p, [x0 + col - 12, base]);
  });
  pts.push([VB_W, base]);
  const todayIdx = sw.days.findIndex((d) => d.status === "vandaag");
  return (
    <Shell dir="blauw-uur" active="week" navClass={NAV}>
      <div className="flex items-baseline justify-between pt-2">
        <h1 className="t-display">Deze week</h1>
        <Link href="/s0/blauw-uur/plan" className="inline-flex min-h-11 items-center t-label underline underline-offset-4">
          Plan aanpassen
        </Link>
      </div>
      <PhaseStrip className="mt-3" />
      <figure className="m-0 mt-6">
        <svg viewBox={`0 0 ${VB_W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label="Je week als één lijn: hoe hoger, hoe zwaarder de dag">
          <rect x={todayIdx * col} y={0} width={col} height={H} fill="var(--t-color-track)" opacity={0.35} />
          <g className="bu-draw">
            <path d={toPath(pts)} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" strokeLinejoin="round" />
          </g>
        </svg>
        <ol className="grid grid-cols-7 text-center t-caption">
          {sw.days.map((d) => (
            <li key={d.num} className={d.status === "vandaag" ? "text-ink" : "text-muted"}>
              {d.short}
              <span className="block tnum">{d.num}</span>
            </li>
          ))}
        </ol>
      </figure>
      <p className="mt-5 t-caption text-muted">Sleep een dag op een andere dag om te wisselen, of tik op Wissel.</p>
      <ul className="mt-1">
        {sw.days.map((d) => (
          <li
            key={d.num}
            data-day={d.short}
            className={`flex min-h-14 items-center gap-3 ${sw.over === d.short && sw.dragFrom !== d.short ? "drag-over" : ""} ${sw.dragFrom === d.short ? "drag-from" : ""}`}
            aria-current={d.status === "vandaag" ? "date" : undefined}
          >
            <span className={`w-12 t-caption text-muted ${d.status !== "gereden" ? "drag-handle min-h-11 flex items-center" : ""}`} {...(d.status !== "gereden" ? sw.dragProps(d.short) : {})}>
              {d.short} <span className="tnum">{d.num}</span>
            </span>
            <span className={`min-w-0 flex-1 t-body ${d.category === "rust" ? "text-muted" : ""}`}>
              {d.name} {d.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
              <span className="block t-caption text-muted">
                {d.category === "rust" ? "rust telt ook" : minutesLabel(d.minutes)}
                {d.status === "vandaag" ? ", vandaag" : d.status === "gereden" ? ", gereden" : ""}
              </span>
            </span>
            {d.status !== "gereden" ? (
              <span className="flex">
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
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="bu-primary press motion-tap mt-6 flex min-h-12 w-full items-center justify-center rounded-control t-label text-on-primary" data-testid="primary">
        Pas je week aan
      </button>
      {open ? (
        <ul className="mt-2 flex justify-center gap-6">
          {["Drukke week", "Ziek", "Vakantie"].map((a) => (
            <li key={a}>
              <button type="button" className="min-h-11 t-label underline underline-offset-4">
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

/* ------------------------------------------------------------------ Voortgang */
export function Voortgang() {
  return (
    <Shell dir="blauw-uur" active="voortgang" navClass={NAV}>
      <h1 className="pt-2 t-display">{GOAL.name}</h1>
      <p className="t-caption text-muted">
        {GOAL.km} km, {GOAL.date} · A-doel
      </p>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="t-hero">{GOAL.daysLeft}</span>
        <span className="t-title text-muted">dagen</span>
      </p>
      <section className="mt-4" aria-label="Belasting tot je doel">
        <LoadTimeline skin={{ base: "var(--t-color-line)", fatigue: "var(--t-color-text-muted)", fresh: "var(--t-color-z2)", accent: "var(--t-color-line)", main: 2 }} />
      </section>
      <section className="mt-8" aria-labelledby="bu-abil">
        <h2 id="bu-abil" className="t-title">
          Je 3 vermogens
        </h2>
        <p className="t-caption text-muted">nu, en wat je doel vraagt</p>
        <Abilities className="mt-4" fill="var(--t-color-line)" />
        <Disclosure summaryClass="t-body" summary="Hoe meten we dit?">
          <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
            {ABILITY_INFO.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Disclosure>
      </section>
      <section className="mt-8" aria-labelledby="bu-spider">
        <h2 id="bu-spider" className="t-title">
          Je vermogensprofiel
        </h2>
        <PowerSpider className="mt-2" now="var(--t-color-line)" season="var(--t-color-text-muted)" />
      </section>
      <section className="mt-8" aria-labelledby="bu-goal">
        <h2 id="bu-goal" className="t-title">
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

export function Plan() {
  return <PlanScreen dir="blauw-uur" navClass={NAV} />;
}
