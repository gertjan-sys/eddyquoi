import type { DirKey } from "../directions";
import { BAND, SCORE } from "../model";

export function Score({ dir }: { dir: DirKey }) {
  const cardShape = dir === "a" ? "rounded-lg shadow-card" : dir === "b" ? "rounded-lg shadow-card" : "rounded-sm border-2 border-ink";
  return (
    <div className="flex flex-col gap-5 pt-2">
      <header className="flex flex-col gap-2">
        <p className="text-caption text-muted">Analyse, laatste 8 weken</p>
        <h1 className="font-display text-title text-ink">Je wordt sterker.</h1>
        <p className="text-body text-ink">
          <span className="tnum">+6%</span> in 8 weken op je 20 minuten.
        </p>
      </header>

      <section aria-label="Je scores" className="grid grid-cols-2 gap-3">
        {[SCORE.performance, SCORE.base].map((s, i) => (
          <div key={s.label} className={`flex flex-col gap-1 bg-surface p-4 ${cardShape} ${dir === "c" ? (i === 0 ? "border-t-8 border-t-sig" : "border-t-8 border-t-ink") : ""}`}>
            <span className="text-label text-muted">{s.label}</span>
            <span className="tnum font-display text-hero text-ink" data-testid="score-number">
              {s.value}
            </span>
            <span className="flex items-center gap-1 text-label text-success">
              <span aria-hidden>↗</span>
              <span className="tnum">{s.change}</span>
            </span>
          </div>
        ))}
      </section>

      <section aria-labelledby="weken" className={`flex flex-col gap-3 bg-surface p-4 ${cardShape}`}>
        <h2 id="weken" className="text-label text-ink">
          Je weken tegenover de band
        </h2>
        <WeekGlyphs dir={dir} />
        <p className="text-caption text-muted">6 van de 8 weken binnen de band. Week 4 was een drukke week, en dat is oké.</p>
      </section>

      <section aria-label="Inzichten" className="flex flex-col gap-3">
        {SCORE.insights.map((ins) => (
          <article key={ins.title} data-testid="insight" className={`flex flex-col gap-1 bg-surface p-4 ${cardShape}`}>
            <h3 className={`text-ink ${dir === "c" ? "font-display text-title" : "text-body font-bold"}`}>{ins.title}</h3>
            <p className="text-body text-ink">{ins.body}</p>
            <details className="group">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-label text-sig underline underline-offset-4">Waarom? ›</summary>
              <p className="text-caption text-muted">{ins.why}</p>
            </details>
          </article>
        ))}
      </section>
    </div>
  );
}

function inBand(r: number) {
  return r >= BAND.low && r <= BAND.high;
}

/* Pattern #7: one glyph per week that reads as a pattern. Each direction draws it in its own motif. */
function WeekGlyphs({ dir }: { dir: DirKey }) {
  const weeks = SCORE.weeks;
  const label = weeks.map((r, i) => `week ${i + 1}: ${Math.round(r * 100)}%${inBand(r) ? ", binnen de band" : ""}`).join("; ");
  return (
    <div role="img" aria-label={label} className="flex flex-col gap-2">
      <svg viewBox="0 0 320 96" className="w-full" aria-hidden>
        {dir === "a" && <PathGlyphs weeks={weeks} />}
        {dir === "b" && <BidonGlyphs weeks={weeks} />}
        {dir === "c" && <SignGlyphs weeks={weeks} />}
      </svg>
      <div className="grid grid-cols-8 text-center text-caption text-muted">
        {weeks.map((_, i) => (
          <span key={i} className="tnum">
            w{i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

const slot = (i: number) => 20 + i * 40;
const y = (r: number) => 86 - (r / 1.3) * 76;

function PathGlyphs({ weeks }: { weeks: readonly number[] }) {
  const pts = weeks.map((r, i) => `${slot(i)},${y(r)}`).join(" ");
  return (
    <>
      <rect x={0} y={y(BAND.high)} width={320} height={y(BAND.low) - y(BAND.high)} fill="var(--t-color-signature-soft)" stroke="var(--t-color-text-muted)" strokeWidth={1.5} strokeDasharray="4 4" rx={8} />
      <polyline points={pts} fill="none" stroke="var(--t-color-signature)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {weeks.map((r, i) => (
        <circle key={i} cx={slot(i)} cy={y(r)} r={6} fill={inBand(r) ? "var(--t-color-signature)" : "var(--t-color-surface)"} stroke="var(--t-color-signature)" strokeWidth={3} />
      ))}
    </>
  );
}

function BidonGlyphs({ weeks }: { weeks: readonly number[] }) {
  return (
    <>
      {weeks.map((r, i) => {
        const h = 70;
        const fill = (r / 1.3) * h;
        return (
          <g key={i} transform={`translate(${slot(i) - 11} 14)`}>
            <rect x={6} y={-8} width={10} height={8} rx={2} fill="var(--t-color-text)" />
            <rect x={0} y={0} width={22} height={h} rx={7} fill="var(--t-color-track)" />
            <rect x={0} y={h - fill} width={22} height={fill} rx={7} fill={inBand(r) ? "var(--t-color-signature)" : "var(--t-color-text-muted)"} />
            <line x1={-3} x2={25} y1={h - (BAND.low / 1.3) * h} y2={h - (BAND.low / 1.3) * h} stroke="var(--t-color-text)" strokeWidth={1.5} />
            <line x1={-3} x2={25} y1={h - (BAND.high / 1.3) * h} y2={h - (BAND.high / 1.3) * h} stroke="var(--t-color-text)" strokeWidth={1.5} />
          </g>
        );
      })}
    </>
  );
}

function SignGlyphs({ weeks }: { weeks: readonly number[] }) {
  return (
    <>
      {weeks.map((r, i) => (
        <g key={i} transform={`translate(${slot(i) - 16} 18)`}>
          <rect x={0} y={0} width={32} height={60} fill="var(--t-color-surface)" stroke="var(--t-color-text)" strokeWidth={2.5} />
          <rect x={0} y={0} width={32} height={14} fill={inBand(r) ? "var(--t-color-signature)" : "var(--t-color-track)"} />
          <text x={16} y={44} textAnchor="middle" fill="var(--t-color-text)" style={{ font: "var(--t-type-label-weight) var(--t-type-label) var(--t-font-display)" }}>
            {Math.round(r * 100)}
          </text>
        </g>
      ))}
    </>
  );
}
