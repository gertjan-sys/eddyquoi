"use client";

import { useEffect, useRef, useState } from "react";
import { FitnessChart, PowerCurve, ScoreLine, Spark } from "../charts";
import {
  BLOCK,
  DURATION,
  EFTP,
  EVAL_LINES,
  GOAL,
  GOAL_FACTS,
  KASSEI_INFO,
  POWER_CURVE,
  SCORE,
  TODAY,
  WEEK,
  WEEK_DAYS,
  buildWorkout,
  dayLoad,
  minutesLabel,
  stepsOf,
  weekLine,
  weekPct,
  zoneOf,
  type Segment,
  type Workout,
} from "../model";
import { Disclosure, EXPORT_TARGETS, Shell, Toast, ZoneLegend, profileLabel, useExport, useInitialMinutes, useTodayState } from "../shared";

const VB_W = 358;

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

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="blauw-uur" active="vandaag" navClass="bu-nav">{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const [longer, setLonger] = useState(initial > DURATION.max);
  const [hint, setHint] = useState(false);
  const max = longer ? DURATION.longerMax : DURATION.max;
  const set = (m: number) => s.setMinutes(Math.min(max, Math.max(DURATION.min, m)));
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
    <Shell dir="blauw-uur" active="vandaag" navClass="bu-nav">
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
          onDrag={(m) => {
            set(m);
            if (hint) hintSeen();
          }}
          onDragState={s.setDragging}
          minutes={s.minutes}
          max={max}
        />
        {hint ? <p className="t-caption text-muted">Sleep het einde van de lijn om korter of langer te trainen.</p> : null}
        <div className="mt-2 flex items-end justify-between">
          <p className="flex items-baseline gap-2">
            <span className="t-hero" data-testid="minutes">
              {s.minutes}
            </span>
            <span className="t-title text-muted">min</span>
          </p>
          <div className="mb-3 flex gap-2">
            <button type="button" className="bu-step press motion-tap" aria-label="5 minuten korter" onClick={() => set(s.minutes - DURATION.step)}>
              −
            </button>
            <button type="button" className="bu-step press motion-tap" aria-label="5 minuten langer" onClick={() => set(s.minutes + DURATION.step)}>
              +
            </button>
          </div>
        </div>
        {!longer ? (
          <button type="button" className="min-h-11 t-caption text-muted underline underline-offset-4" onClick={() => setLonger(true)}>
            Langer dan 2 uur?
          </button>
        ) : null}
        <ZoneLegend w={w} className="mt-1" />
        <p className="mt-3 t-body">
          {w.kasseien} kasseien, {weekPct(w.kasseien)}% van je weekdoel
        </p>
        {s.isRecommended ? (
          <Disclosure summaryClass="t-body" summary={s.today.why[0]}>
            <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
              {s.today.why.slice(1).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Disclosure>
        ) : null}
        <Disclosure summaryClass="t-body" summary="Stappen">
          <Steps w={w} />
        </Disclosure>
        <button type="button" data-testid="primary" onClick={ex.send} className="bu-primary press motion-tap mt-4 flex min-h-12 w-full items-center justify-center rounded-control t-label text-on-primary">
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

/** Signature: the profile is one line. It draws itself on open (300 ms) and stretches while you drag its end (the x-axis is the slider). */
const FIT = 1.12; // the line ends at ~89% of the width, whatever the duration ("van rand tot rand")
const MIN_PER_PX = 0.4; // drag gain: a thumb's width of travel ≈ 15 minutes

function ProfileLine({ w, minutes, max, onDrag, onDragState }: { w: Workout; minutes: number; max: number; onDrag: (m: number) => void; onDragState: (d: boolean) => void }) {
  const H = 150;
  const drag = useRef<{ x: number; m0: number; scale: number } | null>(null);
  // While dragging, the scale stays put so the line visibly stretches or shrinks; on release it re-fits to the edge.
  const scaleMin = drag.current ? Math.max(drag.current.scale, minutes * 1.02) : Math.max(minutes * FIT, 20);
  const base = H - 8;
  const y = (pct: number) => base - (Math.min(pct, 125) / 125) * (H - 24);
  const pxPerMin = (VB_W - 14) / scaleMin;
  const { pts, end } = linePoints(w.segments, 0, pxPerMin, y);
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") onDrag(minutes + DURATION.step);
    else if (k === "ArrowLeft" || k === "ArrowDown") onDrag(minutes - DURATION.step);
    else if (k === "Home") onDrag(DURATION.min);
    else if (k === "End") onDrag(max);
    else return;
    e.preventDefault();
  };
  let x = 0;
  return (
    <div className="relative mt-4">
      <svg viewBox={`0 0 ${VB_W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label={profileLabel(w)}>
        <g className="bu-draw">
          {w.segments.map((s, i) => {
            const width = s.min * pxPerMin;
            const r = <rect key={i} x={x} y={y(s.pct)} width={width} height={base - y(s.pct)} fill={`var(--t-color-z${zoneOf(s.pct)})`} className="bu-fill" />;
            x += width;
            return r;
          })}
          <path d={`M0,${base} ${toPath(pts).replace("M", "L")} L${end},${base}`} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" strokeLinejoin="round" data-testid="profile-line" />
        </g>
        <line x1={end} x2={VB_W} y1={base} y2={base} stroke="var(--t-color-track)" strokeWidth="var(--t-line-thin)" />
        <circle cx={end} cy={base} r={7} fill="var(--t-color-bg)" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" />
      </svg>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Duur: sleep het einde van de lijn"
        aria-valuemin={DURATION.min}
        aria-valuemax={max}
        aria-valuenow={minutes}
        aria-valuetext={`${minutes} minuten`}
        data-testid="duration"
        className="bu-handle absolute"
        style={{ left: `calc(${(end / VB_W) * 100}% - 22px)`, top: base - 22 }}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, m0: minutes, scale: scaleMin };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          onDragState(true);
        }}
        onPointerMove={(e) => {
          if (drag.current) onDrag(drag.current.m0 + (e.clientX - drag.current.x) * MIN_PER_PX);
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
    </div>
  );
}

function Sparkline({ segments, w = 140, h = 24 }: { segments: Segment[]; w?: number; h?: number }) {
  const total = segments.reduce((s, g) => s + g.min, 0);
  const { pts } = linePoints(segments, 0, w / total, (pct) => h - 2 - (Math.min(pct, 125) / 125) * (h - 4));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block w-full" style={{ height: h }} aria-hidden>
      <path d={toPath(pts)} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-thin)" strokeLinejoin="round" />
    </svg>
  );
}

function Steps({ w }: { w: Workout }) {
  return (
    <table className="mb-3 w-full t-caption">
      <tbody>
        {stepsOf(w).map((r, i) => (
          <tr key={i}>
            <td className="py-1">{r.label}</td>
            <td className="py-1 text-right tnum">{r.min} min</td>
            <td className="py-1 text-right tnum text-muted">{r.pct}%</td>
          </tr>
        ))}
      </tbody>
    </table>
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
          van {WEEK.goalLow}–{WEEK.goalHigh} kasseien
        </span>
        <button type="button" className="ml-auto min-h-11 t-caption underline underline-offset-4" aria-expanded={info} onClick={() => setInfo(!info)}>
          Kassei?
        </button>
      </p>
      {info ? <p className="t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="mt-1 t-body" data-testid="week-line">
        {weekLine(kasseien)} Je klimblok staat nog open.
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
  const H = 110;
  const col = VB_W / 7;
  const maxLoad = Math.max(...WEEK_DAYS.map(dayLoad));
  const base = H - 4;
  const pts: [number, number][] = [[0, base]];
  WEEK_DAYS.forEach((d, i) => {
    const x0 = i * col + 6;
    if (d.category === "rust") {
      pts.push([x0, base], [x0 + col - 12, base]);
      return;
    }
    const segs = buildWorkout(d.category, d.minutes).segments;
    const scale = 0.35 + (0.65 * dayLoad(d)) / maxLoad; // height follows the day's load
    const total = segs.reduce((s, g) => s + g.min, 0);
    const { pts: p } = linePoints(segs, x0, (col - 12) / total, (pct) => base - (Math.min(pct, 125) / 125) * (H - 14) * scale);
    pts.push([x0, base], ...p, [x0 + col - 12, base]);
  });
  pts.push([VB_W, base]);
  const todayIdx = WEEK_DAYS.findIndex((d) => d.status === "vandaag");
  return (
    <Shell dir="blauw-uur" active="week" navClass="bu-nav">
      <h1 className="pt-2 t-display">Deze week</h1>
      <p className="t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, <span className="text-success">{BLOCK.status}</span>
      </p>
      <figure className="m-0 mt-6">
        <svg viewBox={`0 0 ${VB_W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label="Je week als één lijn: hoe hoger, hoe zwaarder de dag">
          <rect x={todayIdx * col} y={0} width={col} height={H} fill="var(--t-color-track)" opacity={0.35} />
          <g className="bu-draw">
            <path d={toPath(pts)} fill="none" stroke="var(--t-color-line)" strokeWidth="var(--t-line-main)" strokeLinejoin="round" />
          </g>
        </svg>
        <ol className="grid grid-cols-7 text-center t-caption">
          {WEEK_DAYS.map((d) => (
            <li key={d.num} className={d.status === "vandaag" ? "text-ink" : "text-muted"}>
              {d.short}
              <span className="block tnum">{d.num}</span>
            </li>
          ))}
        </ol>
      </figure>
      <ul className="mt-6">
        {WEEK_DAYS.map((d) => (
          <li key={d.num} className="flex min-h-14 items-center gap-4" aria-current={d.status === "vandaag" ? "date" : undefined}>
            <span className="w-14 t-caption text-muted">
              {d.short} <span className="tnum">{d.num}</span>
            </span>
            <span className={`flex-1 t-body ${d.category === "rust" ? "text-muted" : ""}`}>
              {d.name} {d.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
            </span>
            <span className="t-caption text-muted">{d.category === "rust" ? "" : minutesLabel(d.minutes)}
              {d.status === "vandaag" ? ", vandaag" : d.status === "gereden" ? ", gereden" : ""}</span>
          </li>
        ))}
      </ul>
      <WeekGoal kasseien={55} />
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
    </Shell>
  );
}

/* ------------------------------------------------------------------ Voortgang */
export function Voortgang() {
  return (
    <Shell dir="blauw-uur" active="voortgang" navClass="bu-nav">
      <h1 className="pt-2 t-display">{GOAL.name}</h1>
      <p className="t-caption text-muted">
        {GOAL.km} km, {GOAL.date}
      </p>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="t-hero">{GOAL.daysLeft}</span>
        <span className="t-title text-muted">dagen</span>
      </p>
      <section className="mt-2" aria-label="Trainingsbasis naar je doel">
        <FitnessChart variant="blauw-uur" height={240} />
      </section>
      <section className="mt-4" aria-labelledby="score-h">
        <h2 id="score-h" className="t-label">Conditiescore</h2>
        <p className="t-caption text-muted">op je eigen schaal van 0 tot 100</p>
        <div className="mt-2 grid grid-cols-2 gap-4">
          <div>
            <p className="t-number">{SCORE.performance}</p>
            <p className="t-caption text-muted">prestatie</p>
            <ScoreLine value={SCORE.performance} fill="var(--t-color-line)" thick={2} />
          </div>
          <div>
            <p className="t-number">{SCORE.base}</p>
            <p className="t-caption text-muted">basis, doelscore {SCORE.goalScore}</p>
            <ScoreLine value={SCORE.base} goal={SCORE.goalScore} fill="var(--t-color-line)" mark="var(--t-color-z2)" thick={2} />
          </div>
        </div>
      </section>
      <p className="mt-3 t-body">
        Voor de Ronde-cyclo (± {GOAL.expectedHours}) mik je op een trainingsbasis van {GOAL.ctlGoal}. Jij zit nu op {GOAL.ctlNow}.
      </p>
      <Disclosure summaryClass="t-body" summary="Hoe evalueren we je conditie?">
        <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
          {EVAL_LINES.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Disclosure>
      <section className="mt-6 grid grid-cols-2 gap-6" aria-label="Drempelvermogen en vermogenscurve">
        <div>
          <p className="t-number">{EFTP.watts} W</p>
          <p className="t-caption text-muted">drempelvermogen, {EFTP.wkg} W/kg</p>
          <Spark series={[EFTP.trend]} strokeVar="var(--t-color-line)" label={`Drempelvermogen: ${EFTP.change}`} />
          <p className="t-caption text-muted">{EFTP.change}</p>
        </div>
        <div>
          <p className="t-label">Vermogenscurve</p>
          <p className="t-caption text-muted">5 s tot 60 min</p>
          <PowerCurve now={POWER_CURVE.now} d90={POWER_CURVE.d90} season={POWER_CURVE.season} labels={POWER_CURVE.labels} stroke="var(--t-color-line)" />
          <p className="t-caption text-muted">streepjes: 90 dagen geleden</p>
        </div>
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
