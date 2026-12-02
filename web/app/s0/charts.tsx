"use client";

import { useRef, useState } from "react";
import {
  ABILITIES,
  FITNESS,
  FRESH_BAND,
  GOAL,
  GOALS,
  PHASES,
  POWER_PROFILE,
  PR_MOMENTS,
  dayLabel,
  monthOf,
  dayOfMonth,
  MONTH_SHORT,
  phaseAt,
  type Ability,
} from "./model";

const CAP = { fontSize: "var(--t-type-caption)" } as const;
const fmt = (v: number) => (Math.round(v) > 0 ? `+${Math.round(v)}` : `${Math.round(v)}`.replace("-", "−"));

export type TimelineSkin = {
  base: string; // trainingsbasis line
  fatigue: string; // vermoeidheid line
  fresh: string; // frisheid bars
  accent: string; // today, current phase, planned PR
  main?: number; // stroke width of the base line
};
const DEFAULT_SKIN: TimelineSkin = { base: "var(--t-color-signature)", fatigue: "var(--t-color-text-muted)", fresh: "var(--t-color-z2)", accent: "var(--t-color-signature)", main: 2.5 };

/**
 * Voortgang backbone (r4 §2.3, D3): one time axis with the plan blocks, PR moments, A/B goals, the load chart
 * (trainingsbasis, vermoeidheid) and freshness as bars around zero. Swipe or use the arrow keys to read any day.
 * The legend is the readout: names + values of the chosen day, so there is no separate legend to decode.
 */
export function LoadTimeline({ skin: skinIn, compact = false }: { skin?: Partial<TimelineSkin>; compact?: boolean }) {
  const skin = { ...DEFAULT_SKIN, ...skinIn };
  const [sel, setSel] = useState(0);
  const W = 358;
  const first = FITNESS[0].day;
  const last = FITNESS[FITNESS.length - 1].day;
  const n = last - first;
  // Piecewise time axis: the 12 weeks behind you get 56% of the width, the 25 days ahead (taper, B- and A-goal) 44%.
  // What is coming is where the decisions are, so it gets room (r4 §2.3: readability on 390 px first).
  const PAST = 0.56;
  const x = (d: number) => 4 + (W - 8) * (d <= 0 ? ((d - first) / -first) * PAST : PAST + (d / last) * (1 - PAST));
  const dayAtX = (px: number) => {
    const f = (px - 4) / (W - 8);
    return Math.round(f <= PAST ? first + (f / PAST) * -first : ((f - PAST) / (1 - PAST)) * last);
  };
  const phaseY = 0;
  const phaseH = 20;
  const evY = 34; // centre of the events lane
  const mainTop = 52;
  const mainH = compact ? 110 : 132;
  // Scales follow the data (no clipped peaks): fitness and smoothed fatigue share one axis, freshness has its own.
  const atlS = FITNESS.map((_, i) => {
    const win = FITNESS.slice(Math.max(0, i - 1), i + 2);
    return win.reduce((a, b) => a + b.atl, 0) / win.length;
  });
  const yMin = Math.floor((Math.min(...FITNESS.map((q) => q.ctl), ...atlS) - 2) / 5) * 5;
  const yMax = Math.ceil((Math.max(...FITNESS.map((q) => q.ctl), ...atlS, GOAL.ctlGoal) + 2) / 5) * 5;
  const y = (v: number) => mainTop + mainH - ((v - yMin) / (yMax - yMin)) * mainH;
  const tsbTop = mainTop + mainH + 10;
  const tsbH = 64;
  const tsbHi = Math.ceil(Math.max(FRESH_BAND.high, ...FITNESS.map((q) => q.tsb)) / 5) * 5;
  const tsbLo = Math.floor(Math.min(...FITNESS.map((q) => q.tsb)) / 5) * 5;
  const tsbZero = tsbTop + tsbH * (tsbHi / (tsbHi - tsbLo));
  const yT = (v: number) => tsbZero - (v / (tsbHi - tsbLo)) * tsbH;
  const axisY = tsbTop + tsbH + 16;
  const H = axisY + 4;
  const todayX = x(0);
  const path = (sel_: (p: (typeof FITNESS)[number]) => number, yf: (v: number) => number, from: number, to: number) =>
    FITNESS.filter((p) => p.day >= from && p.day <= to)
      .map((p, k) => `${k ? "L" : "M"}${x(p.day).toFixed(1)},${yf(sel_(p)).toFixed(1)}`)
      .join(" ");
  const p = FITNESS.find((q) => q.day === sel)!;
  // Fatigue is drawn as a 3-day mean so the line reads as a trend; the readout shows the exact value of the day.
  const atlSmooth = (q: (typeof FITNESS)[number]) => atlS[q.day - first];
  const event = PR_MOMENTS.find((m) => m.day === sel);
  const goal = GOALS.find((g) => g.day === sel);
  const ph = phaseAt(sel);
  const taper = PHASES.find((q) => q.key === "taper")!;
  const months = FITNESS.filter((q) => dayOfMonth(q.day) === 1);
  const barW = (d: number) => Math.max(1, x(d + 0.5) - x(d - 0.5) - 0.8);

  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const d = dayAtX(((e.clientX - r.left) / r.width) * W);
    setSel(Math.max(first, Math.min(last, d)));
  };
  const down = useRef(false);
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    const step = k === "PageUp" || k === "PageDown" ? 7 : 1;
    if (k === "ArrowRight" || k === "PageUp") setSel((s) => Math.min(last, s + step));
    else if (k === "ArrowLeft" || k === "PageDown") setSel((s) => Math.max(first, s - step));
    else if (k === "Home") setSel(first);
    else if (k === "End") setSel(last);
    else return;
    e.preventDefault();
  };
  const valueText = `${dayLabel(sel)}, ${ph.name}: trainingsbasis ${Math.round(p.ctl)}, vermoeidheid ${Math.round(p.atl)}, frisheid ${fmt(p.tsb)}${p.planned ? ", gepland" : ""}${event ? `. PR-moment ${event.what}: ${event.result}` : ""}${goal ? `. ${goal.prio}-doel: ${goal.name}` : ""}`;

  return (
    <figure className="m-0" data-testid="load-timeline">
      {/* Readout = legend. Fixed height, so the chart does not jump while you swipe. */}
      <div className="lt-readout" aria-hidden>
        <p className="flex items-baseline justify-between gap-2 t-label">
          <span>
            {sel === 0 ? "Vandaag, " : ""}
            {dayLabel(sel)}
          </span>
          <span className="t-caption text-muted">
            {ph.name}
            {p.planned ? " · gepland" : ""}
          </span>
        </p>
        <dl className="mt-1 grid grid-cols-3 gap-2">
          <Read color={skin.base} kind="line" label="trainingsbasis" value={Math.round(p.ctl)} />
          <Read color={skin.fatigue} kind="thin" label="vermoeidheid" value={Math.round(p.atl)} />
          <Read color={skin.fresh} kind="bar" label="frisheid" value={fmt(p.tsb)} />
        </dl>
        <p className="mt-1 min-h-5 t-caption" data-testid="lt-event">
          {event ? (
            <>
              <span className="t-label">PR-moment {event.what}:</span> {event.result}
            </>
          ) : goal ? (
            <>
              <span className="t-label">{goal.prio}-doel:</span> {goal.name}
            </>
          ) : sel === 0 ? (
            <span className="text-muted">Veeg over de grafiek om elke dag te lezen.</span>
          ) : null}
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="lt-hit mt-1 block w-full"
        style={{ height: H }}
        role="slider"
        tabIndex={0}
        aria-label="Belasting tot je doel: blokken, PR-momenten, doelen, trainingsbasis, vermoeidheid en frisheid per dag"
        aria-valuemin={first}
        aria-valuemax={last}
        aria-valuenow={sel}
        aria-valuetext={valueText}
        data-testid="lt-chart"
        onKeyDown={onKey}
        onPointerDown={(e) => {
          down.current = true;
          pick(e);
        }}
        onPointerMove={(e) => {
          if (down.current || e.pointerType === "mouse") pick(e);
        }}
        onPointerUp={() => (down.current = false)}
        onPointerCancel={() => (down.current = false)}
        onPointerLeave={() => (down.current = false)}
      >
        <defs>
          <clipPath id="lt-clip">
            <rect x={0} y={mainTop - 6} width={W} height={mainH + 10} />
          </clipPath>
        </defs>
        {/* lane 1: the blocks of the plan */}
        {PHASES.map((q) => {
          const x0 = x(Math.max(first, q.from - 0.5));
          const x1 = x(Math.min(last, q.to + 0.5));
          const on = sel >= q.from && sel <= q.to;
          const now = 0 >= q.from && 0 <= q.to;
          const wide = x1 - x0 > 8 + q.short.length * 6.5;
          return (
            <g key={q.key}>
              <rect x={x0 + 0.5} y={phaseY} width={Math.max(1, x1 - x0 - 1)} height={phaseH} rx={3} fill={now ? skin.accent : "var(--t-color-track)"} opacity={on || now ? 1 : 0.9} />
              <text x={(x0 + x1) / 2} y={phaseY + 14} textAnchor="middle" style={CAP} fill={now ? "var(--t-color-on-signature)" : "var(--t-color-text)"}>
                {wide ? q.short : q.key === "doel" ? "" : q.short.slice(0, 1)}
              </text>
            </g>
          );
        })}
        {/* lane 2: PR moments and goals */}
        <line x1={4} x2={W - 4} y1={evY} y2={evY} stroke="var(--t-color-track)" strokeWidth={1} />
        {PR_MOMENTS.map((m) => (
          <g key={m.day} data-testid="lt-pr">
            <path d={`M${x(m.day)},${evY - 6} l6,6 l-6,6 l-6,-6 Z`} fill={m.status === "gepland" ? "var(--t-color-bg)" : "var(--t-color-text)"} stroke="var(--t-color-text)" strokeWidth={1.5} strokeDasharray={m.status === "gepland" ? "2 2" : undefined} />
          </g>
        ))}
        {GOALS.map((g) => (
          <g key={g.prio} data-testid="lt-goal">
            <line x1={x(g.day)} x2={x(g.day)} y1={evY - 8} y2={tsbTop + tsbH} stroke="var(--t-color-text)" strokeWidth={g.prio === "A" ? 1.5 : 1} strokeDasharray={g.prio === "A" ? undefined : "3 3"} />
            <path d={`M${x(g.day)},${evY - 9} h${g.prio === "A" ? -18 : -16} v12 h${g.prio === "A" ? 18 : 16} Z`} fill={g.prio === "A" ? "var(--t-color-text)" : "var(--t-color-bg)"} stroke="var(--t-color-text)" strokeWidth={1.2} />
            <text x={x(g.day) - (g.prio === "A" ? 9 : 8)} y={evY + 1} textAnchor="middle" style={CAP} fontWeight={700} fill={g.prio === "A" ? "var(--t-color-bg)" : "var(--t-color-text)"}>
              {g.prio}
            </text>
          </g>
        ))}
        {/* taper: shaded */}
        <rect x={x(taper.from - 0.5)} y={mainTop} width={x(taper.to + 0.5) - x(taper.from - 0.5)} height={tsbTop + tsbH - mainTop} fill="var(--t-color-track)" opacity={0.6} />
        {/* goal line on the base */}
        <line x1={4} x2={W - 4} y1={y(GOAL.ctlGoal)} y2={y(GOAL.ctlGoal)} stroke="var(--t-color-text-muted)" strokeWidth={1} strokeDasharray="1 3" />
        <text x={6} y={y(GOAL.ctlGoal) - 4} style={CAP} fill="var(--t-color-text-muted)">
          doel {GOAL.ctlGoal}
        </text>
        {/* fatigue (thin) and base (thick); solid = gereden, dashed = gepland */}
        <g opacity={0.6} clipPath="url(#lt-clip)">
          <path d={path(atlSmooth, y, first, 0)} fill="none" stroke={skin.fatigue} strokeWidth={1} />
          <path d={path(atlSmooth, y, 0, last)} fill="none" stroke={skin.fatigue} strokeWidth={1} strokeDasharray="2 3" />
        </g>
        <path d={path((q) => q.ctl, y, first, 0)} fill="none" stroke={skin.base} strokeWidth={skin.main} strokeLinejoin="round" strokeLinecap="round" />
        <path d={path((q) => q.ctl, y, 0, last)} fill="none" stroke={skin.base} strokeWidth={skin.main} strokeDasharray="5 4" strokeLinejoin="round" />
        {/* freshness: bars around zero, the good zone on the goal day */}
        <rect x={x(last - 6)} y={yT(FRESH_BAND.high)} width={x(last) - x(last - 6) + 3} height={yT(FRESH_BAND.low) - yT(FRESH_BAND.high)} fill="var(--t-color-success)" opacity={0.28} data-testid="fresh-band" />
        {FITNESS.map((q) => (
          <rect
            key={q.day}
            x={x(q.day) - barW(q.day) / 2}
            y={q.tsb >= 0 ? yT(q.tsb) : tsbZero}
            width={barW(q.day)}
            height={Math.max(0.5, Math.abs(yT(q.tsb) - tsbZero))}
            fill={skin.fresh}
            opacity={q.planned ? 0.45 : 0.9}
          />
        ))}
        <line x1={4} x2={W - 4} y1={tsbZero} y2={tsbZero} stroke="var(--t-color-text-muted)" strokeWidth={1} />
        <text x={6} y={tsbTop + 8} style={CAP} fill="var(--t-color-text-muted)">
          fris ↑
        </text>
        <text x={6} y={tsbTop + tsbH} style={CAP} fill="var(--t-color-text-muted)">
          moe ↓
        </text>
        {/* axis: months, today */}
        {months.map((q) => (
          <g key={q.day}>
            <line x1={x(q.day)} x2={x(q.day)} y1={tsbTop + tsbH + 2} y2={tsbTop + tsbH + 6} stroke="var(--t-color-text-muted)" strokeWidth={1} />
            <text x={x(q.day) + 3} y={axisY} style={CAP} fill="var(--t-color-text-muted)" textAnchor={x(q.day) > W - 30 ? "end" : "start"}>
              {MONTH_SHORT[monthOf(q.day)]}
            </text>
          </g>
        ))}
        <line x1={todayX} x2={todayX} y1={phaseH + 2} y2={tsbTop + tsbH} stroke={skin.accent} strokeWidth={1.5} />
        {/* the chosen day */}
        {sel !== 0 ? <line x1={x(sel)} x2={x(sel)} y1={phaseH + 2} y2={tsbTop + tsbH} stroke="var(--t-color-text)" strokeWidth={1} data-testid="lt-cursor" /> : null}
        <circle cx={x(sel)} cy={y(p.ctl)} r={4.5} fill="var(--t-color-bg)" stroke={skin.base} strokeWidth={2.5} />
        <circle cx={x(sel)} cy={y(p.atl)} r={3} fill={skin.fatigue} />
      </svg>
      <figcaption className="mt-1 flex flex-wrap gap-x-3 gap-y-1 t-caption text-muted">
        <span>
          <LegendMark kind="pr" /> PR-moment
        </span>
        <span>
          <LegendMark kind="flag" /> A- en B-doel
        </span>
        <span>volle lijn = gereden, streepjes = gepland</span>
      </figcaption>
      {/* Tap targets for the events (≥ 44 px), under the chart: jump to the day. */}
      <ul className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Spring naar">
        {[{ day: 0, label: "Vandaag" }, ...[...GOALS].reverse().map((g) => ({ day: g.day, label: `${g.prio}-doel` })), ...[...PR_MOMENTS].reverse().map((m) => ({ day: m.day, label: `PR ${m.date}` }))].map((j) => (
            <li key={j.label} className="shrink-0">
              <button type="button" onClick={() => setSel(j.day)} aria-pressed={sel === j.day} className={`lt-jump min-h-11 px-3 t-caption ${sel === j.day ? "lt-jump-on" : ""}`}>
                {j.label}
              </button>
            </li>
          ))}
      </ul>
    </figure>
  );
}

function Read({ color, kind, label, value }: { color: string; kind: "line" | "thin" | "bar"; label: string; value: string | number }) {
  return (
    <div>
      <dt className="flex items-center gap-1 t-caption text-muted">
        <svg width="14" height="10" aria-hidden className="shrink-0">
          {kind === "bar" ? <rect x="4" y="1" width="6" height="8" fill={color} /> : <line x1="0" x2="14" y1="5" y2="5" stroke={color} strokeWidth={kind === "line" ? 3 : 1.5} />}
        </svg>
        {label}
      </dt>
      <dd className="m-0 t-number tnum">{value}</dd>
    </div>
  );
}

function LegendMark({ kind }: { kind: "pr" | "flag" }) {
  return (
    <svg width="12" height="12" aria-hidden className="mr-1 inline-block align-middle">
      {kind === "pr" ? <path d="M6,0 l6,6 l-6,6 l-6,-6 Z" fill="var(--t-color-text)" /> : <path d="M1,1 h10 v9 h-10 Z" fill="var(--t-color-text)" />}
    </svg>
  );
}

/* ------------------------------------------------------------------ 3 vermogens (r4 §2.3.1, D2) */

/** One row per ability: now, goal, and a bar from the start of the season to the goal. */
export function Abilities({ fill = "var(--t-color-signature)", className = "", rowClass = "" }: { fill?: string; className?: string; rowClass?: string }) {
  return (
    <ul className={`flex flex-col gap-4 ${className}`} data-testid="abilities">
      {ABILITIES.map((a) => (
        <li key={a.key} className={rowClass}>
          <AbilityRow a={a} fill={fill} />
        </li>
      ))}
    </ul>
  );
}

function AbilityRow({ a, fill }: { a: Ability; fill: string }) {
  const f = Math.max(0, Math.min(1, (a.now - a.start) / (a.goal - a.start)));
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="min-w-0">
          <span className="block t-label">{a.name}</span>
          <span className="block t-caption text-muted">{a.plain}</span>
        </span>
        <span className="shrink-0 text-right">
          <span className="t-number tnum">{a.nowText}</span>
          <span className="block t-caption text-muted">doel {a.goalText}</span>
        </span>
      </div>
      <div className="relative mt-2 h-2" aria-hidden>
        <div className="absolute inset-0 rounded-control bg-track" />
        <div className="absolute inset-y-0 left-0 rounded-control" style={{ width: `${f * 100}%`, background: fill }} />
      </div>
      <p className="mt-1 t-caption text-muted">{a.detail}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ Power profile as a web (r4 §2.3.3) */

/**
 * Six axes (15 s … 20 min). Every axis is scaled to what the goal asks, so the goal is a regular hexagon (dashed):
 * where your shape stays inside, there is work. Tap an axis label for your record and its date.
 */
export function PowerSpider({ now = "var(--t-color-signature)", season = "var(--t-color-text)", className = "" }: { now?: string; season?: string; className?: string }) {
  const [axis, setAxis] = useState<number | null>(null);
  const S = 300;
  const c = S / 2;
  const R = 104;
  const k = POWER_PROFILE.axes.length;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / k;
  const pt = (i: number, f: number) => [c + Math.cos(ang(i)) * R * f, c + Math.sin(ang(i)) * R * f] as const;
  // Radius shows the gap to the goal, amplified so a 5% gap is visible: goal = 0.75, −10% = 0.5, +10% = 1.
  const rad = (ratio: number) => Math.max(0.12, Math.min(1.05, 0.75 + (ratio - 1) * 2.5));
  const shape = (vals: number[]) => vals.map((v, i) => pt(i, rad(v / POWER_PROFILE.goal[i]))).map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join(" ") + " Z";
  const sel = axis === null ? null : { name: POWER_PROFILE.axes[axis], now: POWER_PROFILE.now[axis], pr: POWER_PROFILE.season[axis], goal: POWER_PROFILE.goal[axis], date: POWER_PROFILE.prDate[axis] };
  return (
    <figure className={`m-0 ${className}`} data-testid="spider">
      <div className="relative mx-auto" style={{ maxWidth: S }}>
        <svg viewBox={`0 0 ${S} ${S}`} className="block w-full" role="img" aria-label={`Vermogensprofiel: ${POWER_PROFILE.axes.map((a, i) => `${a} nu ${POWER_PROFILE.now[i]} W, beste ${POWER_PROFILE.season[i]} W, doel ${POWER_PROFILE.goal[i]} W`).join("; ")}`}>
          {[0.9, 1.1].map((f) => (
            <path key={f} d={shape(POWER_PROFILE.goal.map((g) => g * f))} fill="none" stroke="var(--t-color-track)" strokeWidth={1} />
          ))}
          {POWER_PROFILE.axes.map((_, i) => {
            const [a, b] = pt(i, 1);
            return <line key={i} x1={c} y1={c} x2={a} y2={b} stroke={axis === i ? "var(--t-color-text)" : "var(--t-color-track)"} strokeWidth={axis === i ? 1.5 : 1} />;
          })}
          <path d={shape(POWER_PROFILE.goal)} fill="none" stroke="var(--t-color-text)" strokeWidth={1.5} strokeDasharray="4 4" data-testid="spider-goal" />
          <path d={shape(POWER_PROFILE.season)} fill="none" stroke={season} strokeWidth={1.2} />
          <path d={shape(POWER_PROFILE.now)} fill={now} fillOpacity={0.22} stroke={now} strokeWidth={2.5} strokeLinejoin="round" />
        </svg>
        {POWER_PROFILE.axes.map((a, i) => {
          const [px, py] = pt(i, 1.2);
          return (
            <button
              key={a}
              type="button"
              onClick={() => setAxis(axis === i ? null : i)}
              aria-pressed={axis === i}
              aria-label={`${a}: toon je record`}
              className={`spider-axis absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center px-1 t-caption ${axis === i ? "spider-axis-on" : ""}`}
              style={{ left: `${(px / S) * 100}%`, top: `${(py / S) * 100}%` }}
            >
              {a}
            </button>
          );
        })}
      </div>
      <p className="mt-2 min-h-11 t-body" aria-live="polite" data-testid="spider-detail">
        {sel ? (
          <>
            <span className="t-label">{sel.name}:</span> record {sel.pr} W op {sel.date} · nu {sel.now} W · je doel vraagt {sel.goal} W
          </>
        ) : (
          <span className="text-muted">Tik op een duur voor je record en de datum.</span>
        )}
      </p>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 t-caption text-muted">
        <span className="w-full">Elke as is geschaald op je doel: waar je vorm onder de stippellijn blijft, ligt nog werk. De dunne ringen: 10% onder en 10% boven je doel.</span>
        <span>
          <Swatch kind="fill" color={now} /> nu (90 dagen)
        </span>
        <span>
          <Swatch kind="line" color={season} /> beste dit seizoen
        </span>
        <span>
          <Swatch kind="dash" color="var(--t-color-text)" /> wat je doel vraagt
        </span>
      </figcaption>
    </figure>
  );
}

function Swatch({ kind, color }: { kind: "fill" | "line" | "dash"; color: string }) {
  return (
    <svg width="16" height="10" aria-hidden className="mr-1 inline-block align-middle">
      {kind === "fill" ? <rect x="1" y="1" width="14" height="8" fill={color} fillOpacity={0.3} stroke={color} strokeWidth={2} /> : <line x1="0" x2="16" y1="5" y2="5" stroke={color} strokeWidth={kind === "line" ? 1.5 : 1.5} strokeDasharray={kind === "dash" ? "3 3" : undefined} />}
    </svg>
  );
}
