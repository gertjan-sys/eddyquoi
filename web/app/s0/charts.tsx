import { FITNESS, FITNESS_GOAL_DAY, FRESH_BAND, GOAL } from "./model";

const CAP = { fontSize: "var(--t-type-caption)" } as const;

type Variant = "clubmakker" | "rugnummer" | "blauw-uur";

/**
 * FitnessChart: trainingsbasis (CTL), vermoeidheid (ATL), frisheid (TSB). 12 weeks done + the planned line to the goal day,
 * taper visible, freshness band on the goal day. Labels sit in the chart; abbreviations in the legend.
 */
export function FitnessChart({ variant, height = 220 }: { variant: Variant; height?: number }) {
  const W = 358;
  const H = height;
  const top = 18;
  const bottom = 26;
  const tsbH = 54; // lower band for freshness
  const mainH = H - top - bottom - tsbH - 8;
  const days = FITNESS.length;
  const x = (i: number) => (i / (days - 1)) * W;
  const yMax = 95;
  const yMin = 20;
  const y = (v: number) => top + mainH - ((v - yMin) / (yMax - yMin)) * mainH;
  const tsbMid = top + mainH + 8 + tsbH / 2;
  const yT = (v: number) => tsbMid - (v / 30) * (tsbH / 2);
  const todayIdx = FITNESS.findIndex((p) => p.day === 0);
  const path = (sel: (p: (typeof FITNESS)[number]) => number, yf: (v: number) => number, from: number, to: number) =>
    FITNESS.slice(from, to + 1)
      .map((p, k) => `${k ? "L" : "M"}${x(from + k).toFixed(1)},${yf(sel(p)).toFixed(1)}`)
      .join(" ");
  const last = days - 1;
  const main = variant === "blauw-uur" ? "var(--t-line-main)" : variant === "rugnummer" ? "3" : "2.5";
  const thin = variant === "blauw-uur" ? "var(--t-line-thin)" : "1.5";
  const ctlColor = variant === "clubmakker" ? "var(--t-color-signature)" : "var(--t-color-line)";
  const goalY = y(GOAL.ctlGoal);
  return (
    <figure className="m-0">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label={`Trainingsbasis nu ${GOAL.ctlNow}, gepland tot ${GOAL.ctlGoal} vóór de taper, ${Math.round(FITNESS_GOAL_DAY.ctl)} op ${GOAL.date} met frisheid +${Math.round(FITNESS_GOAL_DAY.tsb)}.`}>
        {/* goal line */}
        <line x1={0} x2={W} y1={goalY} y2={goalY} stroke="var(--t-color-text)" strokeWidth={1} strokeDasharray={variant === "rugnummer" ? undefined : "2 3"} />
        <text x={4} y={goalY - 5} fill="var(--t-color-text)" style={CAP}>doel {GOAL.ctlGoal}</text>
        {/* today marker */}
        <line x1={x(todayIdx)} x2={x(todayIdx)} y1={top - 6} y2={H - bottom} stroke="var(--t-color-track)" strokeWidth={1} />
        <text x={x(todayIdx) - 4} y={H - 8} fill="var(--t-color-text-muted)" style={CAP} textAnchor="end">vandaag</text>
        <text x={W} y={H - 8} fill="var(--t-color-text-muted)" style={CAP} textAnchor="end">{GOAL.date.replace("za ", "")}</text>
        <text x={0} y={H - 8} fill="var(--t-color-text-muted)" style={CAP}>12 weken terug</text>
        <defs>
          <clipPath id={`clip-${variant}`}>
            <rect x={0} y={top - 10} width={W} height={mainH + 10} />
          </clipPath>
        </defs>
        {/* freshness band on the goal day: the last week, +5 to +20 */}
        <rect x={x(last - 6)} y={yT(FRESH_BAND.high)} width={x(last) - x(last - 6)} height={yT(FRESH_BAND.low) - yT(FRESH_BAND.high)} fill="var(--t-color-success)" opacity={0.22} data-testid="fresh-band" />
        <text x={W} y={tsbMid - tsbH / 2 - 4} fill="var(--t-color-text)" style={CAP} textAnchor="end">start: frisheid +{Math.round(FITNESS_GOAL_DAY.tsb)}, in de goede zone</text>
        <line x1={0} x2={W} y1={tsbMid} y2={tsbMid} stroke="var(--t-color-track)" strokeWidth={1} />
        {/* fatigue */}
        <g opacity={0.55} clipPath={`url(#clip-${variant})`}>
          <path d={path((p) => p.atl, y, 0, todayIdx)} fill="none" stroke="var(--t-color-text-muted)" strokeWidth={1} />
          <path d={path((p) => p.atl, y, todayIdx, last)} fill="none" stroke="var(--t-color-text-muted)" strokeWidth={1} strokeDasharray="2 3" />
        </g>
        {/* freshness */}
        <path d={path((p) => p.tsb, yT, 0, todayIdx)} fill="none" stroke="var(--t-color-z1)" strokeWidth={thin} />
        <path d={path((p) => p.tsb, yT, todayIdx, last)} fill="none" stroke="var(--t-color-z1)" strokeWidth={thin} strokeDasharray="3 3" />
        {/* training base: the hero line */}
        <path d={path((p) => p.ctl, y, 0, todayIdx)} fill="none" stroke={ctlColor} strokeWidth={main} strokeLinejoin="round" />
        <path d={path((p) => p.ctl, y, todayIdx, last)} fill="none" stroke={ctlColor} strokeWidth={main} strokeDasharray="5 4" strokeLinejoin="round" />
        <circle cx={x(todayIdx)} cy={y(GOAL.ctlNow)} r={4} fill={ctlColor} />
        <text x={x(todayIdx) + 7} y={y(GOAL.ctlNow) + 15} fill="var(--t-color-text)" style={CAP} fontWeight={700}>{GOAL.ctlNow}</text>

      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 t-caption text-muted">
        <span>
          <LegendSwatch color={ctlColor} /> trainingsbasis (CTL)
        </span>
        <span>
          <LegendSwatch color="var(--t-color-text-muted)" /> vermoeidheid (ATL)
        </span>
        <span>
          <LegendSwatch color="var(--t-color-z1)" /> frisheid (TSB)
        </span>
        <span>gestreept = gepland</span>
      </figcaption>
    </figure>
  );
}

function LegendSwatch({ color }: { color: string }) {
  return (
    <svg width="14" height="8" aria-hidden className="mr-1 inline-block align-middle">
      <line x1="0" x2="14" y1="4" y2="4" stroke={color} strokeWidth="2.5" />
    </svg>
  );
}

/** Small line chart for trends (eFTP) or the power curve. */
export function Spark({ series, height = 40, strokeVar = "var(--t-color-text)", width = 120, label }: { series: number[][]; height?: number; strokeVar?: string | string[]; width?: number; label: string }) {
  const all = series.flat();
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const n = series[0].length;
  const strokes = Array.isArray(strokeVar) ? strokeVar : [strokeVar];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block w-full" style={{ height }} role="img" aria-label={label}>
      {series.map((s, k) => (
        <polyline
          key={k}
          points={s.map((v, i) => `${((i / (n - 1)) * (width - 4) + 2).toFixed(1)},${(height - 3 - ((v - lo) / (hi - lo || 1)) * (height - 6)).toFixed(1)}`).join(" ")}
          fill="none"
          stroke={strokes[k % strokes.length]}
          strokeWidth={k === 0 ? 2 : 1.2}
          strokeDasharray={k === 0 ? undefined : k === 1 ? "3 3" : undefined}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Power curve: now (solid, thick), 90 days ago (dashed), season best (dotted), labels at the right end. */
export function PowerCurve({ now, d90, season, labels, stroke = "var(--t-color-text)" }: { now: number[]; d90: number[]; season: number[]; labels: string[]; stroke?: string }) {
  const W = 170;
  const H = 70;
  const all = [...now, ...d90, ...season];
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const n = now.length;
  const X = (i: number) => 2 + (i / (n - 1)) * (W - 60);
  const Y = (v: number) => 8 + (1 - Math.sqrt((v - lo) / (hi - lo))) * (H - 16);
  const line = (s: number[]) => s.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  const rows = [
    { s: season, dash: "1 3", w: 1.5, name: "seizoen" },
    { s: d90, dash: "4 3", w: 1.2, name: "90 d" },
    { s: now, dash: undefined, w: 2.5, name: "nu" },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label="Vermogenscurve van 5 seconden tot 60 minuten: nu, 90 dagen geleden en je beste van het seizoen">
      {rows.map((r) => (
        <polyline key={r.name} points={line(r.s)} fill="none" stroke={stroke} strokeWidth={r.w} strokeDasharray={r.dash} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <text x={X(n - 1) + 4} y={Y(season[n - 1]) - 4} fill="var(--t-color-text-muted)" style={CAP}>seizoen</text>
      <text x={X(n - 1) + 4} y={Y(now[n - 1]) + 12} fill="var(--t-color-text)" style={CAP}>nu</text>
    </svg>
  );
}

/** Score component on the rider's own scale (0–100) with the goal score as a line. */
export function ScoreLine({ value, goal, fill = "var(--t-color-text)", mark = "var(--t-color-text)", thick = 4 }: { value: number; goal?: number; fill?: string; mark?: string; thick?: number }) {
  return (
    <svg viewBox="0 0 100 14" preserveAspectRatio="none" className="mt-1 block w-full" style={{ height: 14 }} aria-hidden>
      <rect x={0} y={7 - thick / 2} width={100} height={thick} fill="var(--t-color-track)" />
      <rect x={0} y={7 - thick / 2} width={value} height={thick} fill={fill} />
      {goal ? <rect x={Math.min(goal, 99)} y={0} width={1} height={14} fill={mark} data-testid="goal-mark" /> : null}
    </svg>
  );
}
