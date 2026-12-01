"use client";

import { useState } from "react";
import { FitnessChart, PowerCurve, Spark } from "../charts";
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
  minutesLabel,
  stepsOf,
  weekLine,
  weekPct,
  type Workout,
} from "../model";
import {
  BlockProfile,
  CategoryIcon,
  Disclosure,
  EXPORT_TARGETS,
  Shell,
  Toast,
  ZoneLegend,
  profileLabel,
  useExport,
  useInitialMinutes,
  useTodayState,
} from "../shared";

const SCALE = 420; // bar scale in kasseien (a bit above the week goal top)
const pctOf = (k: number) => `${(Math.min(k, SCALE) / SCALE) * 100}%`;

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="clubmakker" active="vandaag" navClass="cm-nav">{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const [longer, setLonger] = useState(initial > DURATION.max);
  const w = s.hero;
  return (
    <Shell dir="clubmakker" active="vandaag" navClass="cm-nav">
      <h1 className="sr-only">Vandaag</h1>
      <section aria-label="Hoeveel tijd heb je?" className="pt-2">
        <div className="flex items-baseline justify-between">
          <p className="t-label text-muted">
            {TODAY.weekday} {TODAY.date}
          </p>
          <p className="t-title tnum" aria-hidden>
            {minutesLabel(s.minutes)}
          </p>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <button type="button" className="cm-step press motion-tap" aria-label="5 minuten korter" onClick={() => s.setMinutes(s.minutes - DURATION.step)}>
            −
          </button>
          <input
            type="range"
            className="cm-range flex-1"
            min={DURATION.min}
            max={longer ? DURATION.longerMax : DURATION.max}
            step={DURATION.step}
            value={s.minutes}
            list="cm-snaps"
            aria-label="Duur van je training"
            aria-valuetext={`${s.minutes} minuten`}
            data-testid="duration"
            onPointerDown={() => s.setDragging(true)}
            onPointerUp={() => s.setDragging(false)}
            onPointerCancel={() => s.setDragging(false)}
            onKeyUp={() => s.setDragging(false)}
            onChange={(e) => s.setMinutes(Number(e.target.value))}
          />
          <button type="button" className="cm-step press motion-tap" aria-label="5 minuten langer" onClick={() => s.setMinutes(s.minutes + DURATION.step)}>
            +
          </button>
        </div>
        <datalist id="cm-snaps">
          {DURATION.snaps.map((v) => (
            <option key={v} value={v} />
          ))}
        </datalist>
        {!longer ? (
          <button type="button" className="mt-1 inline-flex min-h-11 items-center t-label text-muted underline underline-offset-4" onClick={() => setLonger(true)}>
            Langer dan 2 uur?
          </button>
        ) : (
          <p className="mt-1 min-h-11 t-caption text-muted">Tot 6 uur, voor je lange rit.</p>
        )}
      </section>

      <article className="mt-2 rounded-card bg-surface p-5" aria-labelledby="cm-hero-name" data-testid="hero">
        <p className="flex items-center gap-2 t-label text-muted">
          <CategoryIcon category={w.category} size={20} />
          {w.key ? <span>Sleutelsessie <span className="key-star" aria-hidden>★</span></span> : <span>{s.isRecommended ? "Past vandaag" : "Jouw keuze"}</span>}
        </p>
        <h2 id="cm-hero-name" className="mt-2 t-display">
          {w.name}
          <span className="block">{w.detail}</span>
        </h2>
        <div className="mt-4">
          <BlockProfile segments={w.segments} height={76} gap={2} label={profileLabel(w)} />
          <ZoneLegend w={w} className="mt-2" />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2">
          <Fig label="duur" value={minutesLabel(w.minutes)} />
          <Fig label="kasseien" value={String(w.kasseien)} />
          <Fig label="van je weekdoel" value={`${weekPct(w.kasseien)}%`} />
        </dl>
        {s.isRecommended ? (
          <Disclosure className="mt-3 border-t border-line" summaryClass="t-body" summary={<>Waarom deze? {s.today.why[0]}</>}>
            <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
              {s.today.why.slice(1).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Disclosure>
        ) : null}
        <Disclosure className="border-t border-line" summaryClass="t-body" summary="Stappen">
          <Steps w={w} />
        </Disclosure>
        <div className="mt-3 flex items-center gap-2">
          <button type="button" data-testid="primary" onClick={ex.send} className="press motion-tap flex min-h-12 flex-1 items-center justify-center rounded-control bg-primary-fill px-5 t-label text-on-primary">
            Stuur naar je toestel
          </button>
          <ExportMore onPick={ex.file} />
        </div>
      </article>

      <section className="mt-6" aria-labelledby="cm-alt">
        <h2 id="cm-alt" className="t-label text-muted">
          Of kies iets anders, {minutesLabel(s.minutes)}
        </h2>
        <ul className="mt-1">
          {s.others.map((o) => (
            <li key={o.id}>
              <AltRow w={o} onPick={() => s.choose(o.id)} />
            </li>
          ))}
          <li>
            <div className="flex min-h-14 items-center gap-3 text-muted">
              <span className="cm-dot">
                <CategoryIcon category="rust" size={20} />
              </span>
              <span className="flex-1 t-body">Rust vandaag. Telt ook.</span>
            </div>
          </li>
        </ul>
      </section>

      <WeekGoal kasseien={w.kasseien} dragging={s.dragging} live />
      <Toast text={ex.toast} className="cm-toast" />
    </Shell>
  );
}

function Fig({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="m-0">
        <span className="block t-number">{value}</span>
        <span aria-hidden className="block t-caption text-muted">
          {label}
        </span>
      </dd>
    </div>
  );
}

function Steps({ w }: { w: Workout }) {
  return (
    <table className="mb-3 w-full t-caption">
      <tbody>
        {stepsOf(w).map((r, i) => (
          <tr key={i} className="border-b border-line last:border-0">
            <td className="py-1.5">{r.label}</td>
            <td className="py-1.5 text-right tnum">{r.min} min</td>
            <td className="py-1.5 text-right tnum text-muted">{r.pct}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ExportMore({ onPick }: { onPick: (k: string) => void }) {
  return (
    <details className="relative">
      <summary className="press motion-tap flex size-12 list-none items-center justify-center rounded-control border border-ink [&::-webkit-details-marker]:hidden" aria-label="Andere bestemming">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden fill="currentColor">
          <circle cx="4" cy="10" r="1.8" />
          <circle cx="10" cy="10" r="1.8" />
          <circle cx="16" cy="10" r="1.8" />
        </svg>
      </summary>
      <ul className="absolute right-0 bottom-14 z-10 w-56 rounded-card bg-surface p-2 cm-pop">
        {EXPORT_TARGETS.map((t) => (
          <li key={t}>
            <button type="button" className="flex min-h-11 w-full items-center px-3 t-label" onClick={() => onPick(t)}>
              {t}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}

function AltRow({ w, onPick }: { w: Workout; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="press motion-tap flex min-h-16 w-full items-center gap-3 text-left"
      aria-label={`Kies ${w.name} ${w.detail}, plus ${weekPct(w.kasseien)}% van je weekdoel`}
      data-testid="alternative"
    >
      <span className="cm-dot">
        <CategoryIcon category={w.category} size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block t-label">{w.name}</span>
        <span className="block t-caption text-muted">{w.detail}</span>
      </span>
      <span className="w-20">
        <BlockProfile segments={w.segments} height={22} gap={1} />
      </span>
      <span className="w-12 text-right t-number">+{weekPct(w.kasseien)}%</span>
    </button>
  );
}

/** Signature: the week-goal bar. The dashed preview follows the slider and snaps solid on release (200 ms, ease-out). */
export function WeekGoal({ kasseien, dragging, live = false }: { kasseien: number; dragging: boolean; live?: boolean }) {
  const [info, setInfo] = useState(false);
  return (
    <section className="mt-6" aria-labelledby="cm-week">
      <h2 id="cm-week" className="t-label text-muted">
        Je week
      </h2>
      <div className="relative mt-3 h-6" aria-hidden>
        <div className="absolute inset-0 rounded-control bg-track" />
        <div className="absolute inset-y-0 left-0 rounded-l-control bg-ink" style={{ width: pctOf(WEEK.done) }} />
        {kasseien > 0 ? (
          <div
            data-testid="preview"
            className={`cm-preview absolute inset-y-0 ${dragging ? "cm-preview-drag" : live ? "cm-preview-set" : "cm-preview-static"}`}
            style={{ left: pctOf(WEEK.done), width: `calc(${pctOf(kasseien)})` }}
          />
        ) : null}
        {[WEEK.goalLow, WEEK.goalHigh].map((v) => (
          <span key={v} className="absolute -top-1 -bottom-1 w-0.5 bg-ink" style={{ left: pctOf(v) }} />
        ))}
      </div>
      <div className="relative mt-1 h-5 t-caption text-muted" aria-hidden>
        <span className="absolute -translate-x-1/2 tnum" style={{ left: pctOf(WEEK.goalLow) }}>
          {WEEK.goalLow}
        </span>
        <span className="absolute -translate-x-1/2 tnum" style={{ left: pctOf(WEEK.goalHigh) }}>
          {WEEK.goalHigh}
        </span>
      </div>
      <p className="t-caption text-muted">Zwart is gereden, oranje is vandaag.</p>
      <p className="mt-2 flex items-center gap-2 t-body">
        <span>
          <span className="t-number">{WEEK.done}</span> van {WEEK.goalLow}–{WEEK.goalHigh} kasseien
        </span>
        <button type="button" className="cm-info" aria-expanded={info} aria-label="Wat is een kassei?" onClick={() => setInfo(!info)}>
          i
        </button>
      </p>
      {info ? <p className="mt-1 t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="mt-1 t-body" data-testid="week-line">
        {kasseien > 0 ? weekLine(kasseien) : `Nog ${WEEK.goalLow - WEEK.done} kasseien tot je weekdoel.`} Je klimblok staat nog open.
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 t-caption text-muted">
        <span>
          {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}
        </span>
        <span className="flex items-center gap-1 text-success">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 7.5l3 3 7-7" />
          </svg>
          {BLOCK.status}
        </span>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ Week */
export function Week() {
  const [open, setOpen] = useState(false);
  return (
    <Shell dir="clubmakker" active="week" navClass="cm-nav">
      <h1 className="pt-2 t-title">Deze week</h1>
      <p className="t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, 8 tot 14 maart
      </p>
      <ol className="mt-4 grid grid-cols-7 gap-1" aria-label="Dagen van deze week">
        {WEEK_DAYS.map((d) => (
          <li key={d.num} className="flex flex-col items-center gap-1">
            <span className="t-caption text-muted">{d.short}</span>
            <span
              className={`cm-day ${d.status === "vandaag" ? "cm-day-today" : d.status === "gereden" ? "cm-day-done" : d.category === "rust" ? "cm-day-rest" : ""}`}
              aria-label={`${d.short} ${d.num}: ${d.name}${d.status === "vandaag" ? ", vandaag" : d.status === "gereden" ? ", gereden" : ""}`}
            >
              {d.status === "gereden" ? (
                <svg width="16" height="16" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 7.5l3 3 7-7" />
                </svg>
              ) : (
                <span className="tnum">{d.num}</span>
              )}
            </span>
          </li>
        ))}
      </ol>
      <ul className="mt-6">
        {WEEK_DAYS.map((d) => (
          <li key={d.num} className={`flex min-h-16 items-center gap-3 ${d.category === "rust" ? "text-muted" : ""}`}>
            <span className="w-12 t-label">
              {d.short} <span className="tnum">{d.num}</span>
            </span>
            <span className="cm-dot">
              <CategoryIcon category={d.category} size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block t-label">
                {d.name} {d.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
              </span>
              <span className="block t-caption text-muted">
                {d.category === "rust" ? "Rust telt ook" : minutesLabel(d.minutes)}
                {d.status === "vandaag" ? ", vandaag" : d.status === "gereden" ? ", gereden" : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <WeekGoal kasseien={55} dragging={false} />
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="press motion-tap mt-6 flex min-h-12 w-full items-center justify-center rounded-control bg-primary-fill t-label text-on-primary" data-testid="primary">
        Pas je week aan
      </button>
      {open ? (
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {["Drukke week", "Ziek", "Vakantie"].map((a) => (
            <li key={a}>
              <button type="button" className="flex min-h-12 w-full items-center justify-center rounded-control border border-ink t-label">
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
    <Shell dir="clubmakker" active="voortgang" navClass="cm-nav">
      <h1 className="pt-2 t-display">{GOAL.name}</h1>
      <p className="mt-1 t-body text-muted">
        {GOAL.km} km, {GOAL.date}
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="t-hero">{GOAL.daysLeft}</span>
        <span className="t-body">dagen te gaan</span>
      </p>

      <section className="mt-5 rounded-card bg-surface p-5" aria-labelledby="cm-score">
        <h2 id="cm-score" className="t-title">
          Je conditiescore
        </h2>
        <p className="t-caption text-muted">op je eigen schaal van 0 tot 100</p>
        <ScoreBar label="Prestatie" value={SCORE.performance} />
        <ScoreBar label="Basis" value={SCORE.base} goal={SCORE.goalScore} />
        <p className="mt-3 t-body">
          Voor de Ronde-cyclo ({GOAL.km} km, ± {GOAL.expectedHours}) mik je op een trainingsbasis van {GOAL.ctlGoal}. Jij zit nu op {GOAL.ctlNow}.
        </p>
      </section>

      <section className="mt-8" aria-labelledby="cm-fit">
        <h2 id="cm-fit" className="t-title">
          Naar {GOAL.date.replace("za ", "")}
        </h2>
        <p className="mt-1 t-body">Je bouwt op tot {GOAL.ctlGoal}, de laatste week rij je fris naar de start.</p>
        <div className="mt-3">
          <FitnessChart variant="clubmakker" />
        </div>
        <Disclosure className="mt-2 border-t border-line" summaryClass="t-body" summary="Hoe evalueren we je conditie?">
          <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
            {EVAL_LINES.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Disclosure>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-6" aria-label="Drempelvermogen en vermogenscurve">
        <div>
          <h2 className="t-label text-muted">Drempelvermogen</h2>
          <p className="mt-1">
            <span className="t-number">{EFTP.watts} W</span> <span className="t-caption text-muted">{EFTP.wkg} W/kg</span>
          </p>
          <Spark series={[EFTP.trend]} strokeVar="var(--t-color-text)" label={`Drempelvermogen: ${EFTP.change}`} />
          <p className="t-caption text-muted">{EFTP.change}</p>
        </div>
        <div>
          <h2 className="t-label text-muted">Vermogenscurve</h2>
          <p className="mt-1 t-caption">5 s tot 60 min</p>
          <PowerCurve now={POWER_CURVE.now} d90={POWER_CURVE.d90} season={POWER_CURVE.season} labels={POWER_CURVE.labels} stroke="var(--t-color-text)" />
          <p className="t-caption text-muted">streepjes: 90 dagen geleden</p>
        </div>
      </section>

      <section className="mt-8" aria-labelledby="cm-goal">
        <h2 id="cm-goal" className="t-title">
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

function ScoreBar({ label, value, goal }: { label: string; value: number; goal?: number }) {
  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between">
        <span className="t-label">{label}</span>
        <span className="t-number">{value}</span>
      </div>
      <div className="relative mt-1 h-3" aria-hidden>
        <div className="absolute inset-0 rounded-control bg-track" />
        <div className="absolute inset-y-0 left-0 rounded-control bg-ink" style={{ width: `${value}%` }} />
        {goal ? <span className="absolute -top-1.5 -bottom-1.5 w-1 rounded-control bg-sig" style={{ left: `${goal}%` }} data-testid="goal-mark" /> : null}
      </div>
      {goal ? <p className="mt-1 text-right t-caption text-muted">doelscore {goal}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ Palet: B-origineel naast bijgestuurd */
export function Palet() {
  const sw = ["bg", "surface", "text", "text-muted", "signature"] as const;
  const Col = ({ title, note, compare }: { title: string; note: string; compare?: boolean }) => (
    <div data-palette={compare ? "compare" : undefined} className="rounded-card bg-canvas p-3 text-ink cm-pop">
      <h2 className="t-label">{title}</h2>
      <p className="t-caption text-muted">{note}</p>
      <ul className="mt-3 grid grid-cols-1 gap-2">
        {sw.map((k) => (
          <li key={k} className="flex items-center gap-2 t-caption">
            <span className="cm-compare-swatch w-16" style={{ background: `var(--t-color-${k})` }} />
            {k}
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-card bg-surface p-3">
        <p className="t-title">Sweetspot</p>
        <div className="mt-2 h-3 rounded-control bg-track">
          <div className="h-3 w-2/3 rounded-control bg-sig" />
        </div>
        <p className="mt-2 flex min-h-11 items-center justify-center rounded-control bg-primary-fill t-label text-on-primary">Stuur</p>
      </div>
    </div>
  );
  return (
    <Shell dir="clubmakker" active={null} navClass="cm-nav">
      <h1 className="pt-2 t-title">Palet: B-origineel naast bijgestuurd</h1>
      <p className="mt-1 t-body text-muted">Links het crème papier en terracotta uit B. Rechts het minder gele papier en het signaaloranje van een fluohesje.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Col title="B-origineel" note="terracotta op crème" compare />
        <Col title="Bijgestuurd" note="signaaloranje op papier" />
      </div>
    </Shell>
  );
}
