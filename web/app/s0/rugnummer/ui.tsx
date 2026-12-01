"use client";

import { useRef, useState } from "react";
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
  minutesLabel,
  stepsOf,
  weekLine,
  weekPct,
  type Workout,
} from "../model";
import { BlockProfile, Disclosure, EXPORT_TARGETS, Shell, Toast, ZoneLegend, profileLabel, useExport, useInitialMinutes, useTodayState } from "../shared";

const SCALE = 420;
const pctOf = (k: number) => `${(Math.min(k, SCALE) / SCALE) * 100}%`;
const PX_PER_STEP = 14; // horizontal swipe distance for one 5-minute step

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="rugnummer" active="vandaag" navClass="rn-nav">{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const [longer, setLonger] = useState(initial > DURATION.max);
  const max = longer ? DURATION.longerMax : DURATION.max;
  const set = (m: number) => s.setMinutes(Math.min(max, Math.max(DURATION.min, m)));
  const drag = useRef<{ x: number; start: number } | null>(null);
  const w = s.hero;

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") set(s.minutes + DURATION.step);
    else if (k === "ArrowLeft" || k === "ArrowDown") set(s.minutes - DURATION.step);
    else if (k === "Home") set(DURATION.min);
    else if (k === "End") set(max);
    else return;
    e.preventDefault();
  };

  return (
    <Shell dir="rugnummer" active="vandaag" navClass="rn-nav">
      <h1 className="sr-only">Vandaag</h1>
      <p className="pt-2 t-label">
        {TODAY.weekday} {TODAY.date}
      </p>
      <section className="rn-bib relative mt-2 select-none" aria-label="Hoeveel tijd heb je?">
        {["left-1 top-1", "right-1 top-1", "left-1 bottom-1", "right-1 bottom-1"].map((p) => (
          <span key={p} aria-hidden className={`rn-pin absolute ${p}`} />
        ))}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Duur van je training. Veeg links of rechts."
          aria-valuemin={DURATION.min}
          aria-valuemax={max}
          aria-valuenow={s.minutes}
          aria-valuetext={`${s.minutes} minuten`}
          data-testid="duration"
          className="rn-number flex items-end justify-center gap-2 pt-8 pb-2"
          onKeyDown={onKey}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, start: s.minutes };
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            s.setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const steps = Math.round((e.clientX - drag.current.x) / PX_PER_STEP);
            set(drag.current.start + steps * DURATION.step);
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
          <Odometer value={s.minutes} />
          <span className="mb-3 t-title" aria-hidden>
            min
          </span>
        </div>
        <div className="flex items-center justify-between px-6 pb-5">
          <button type="button" className="rn-step press motion-tap" aria-label="5 minuten korter" onClick={() => set(s.minutes - DURATION.step)}>
            −
          </button>
          {longer ? (
            <span className="t-caption text-muted">tot 6 uur</span>
          ) : (
            <button type="button" className="min-h-11 t-caption text-muted underline underline-offset-4" onClick={() => setLonger(true)}>
              Langer dan 2 uur?
            </button>
          )}
          <button type="button" className="rn-step press motion-tap" aria-label="5 minuten langer" onClick={() => set(s.minutes + DURATION.step)}>
            +
          </button>
        </div>
      </section>
      <hr className="rn-rule" />

      <article className="mt-5" aria-labelledby="rn-hero-name" data-testid="hero">
        <h2 id="rn-hero-name" className="t-display uppercase">
          {w.name} {w.detail.replace(" min", "")} {w.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
        </h2>
        {!s.isRecommended ? <p className="t-caption text-muted">Jouw keuze in plaats van de aanbevolen training.</p> : null}
        <div className="mt-3">
          <BlockProfile segments={w.segments} height={64} gap={1.5} label={profileLabel(w)} />
          <ZoneLegend w={w} className="mt-2" />
        </div>
        <p className="mt-3 t-body">
          <span className="font-bold tnum">{minutesLabel(w.minutes)}</span>, <span className="font-bold tnum">{w.kasseien}</span> kasseien, <span className="font-bold tnum">{weekPct(w.kasseien)}%</span> van je weekdoel
        </p>
        {s.isRecommended ? (
          <Disclosure className="mt-2" summaryClass="t-body" summary={s.today.why[0]}>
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
        <button type="button" data-testid="primary" onClick={ex.send} className="press motion-tap mt-3 flex h-14 w-full items-center justify-center bg-primary-fill t-label text-on-primary">
          Stuur naar je toestel
        </button>
        <Disclosure summaryClass="t-label text-muted" summary="Ander toestel of bestand">
          <ul className="mb-2 flex flex-col">
            {EXPORT_TARGETS.map((t) => (
              <li key={t}>
                <button type="button" className="flex min-h-11 w-full items-center t-label underline underline-offset-4" onClick={() => ex.file(t)}>
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </Disclosure>
      </article>

      <section className="mt-8" aria-labelledby="rn-alt">
        <h2 id="rn-alt" className="t-label text-muted">
          Of iets anders, {minutesLabel(s.minutes)}
        </h2>
        <ul className="mt-1">
          {s.others.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => s.choose(o.id)}
                className="press motion-tap flex min-h-14 w-full items-center gap-3 text-left"
                aria-label={`Kies ${o.name} ${o.detail}, plus ${weekPct(o.kasseien)}% van je weekdoel`}
                data-testid="alternative"
              >
                <span className="flex-1 t-label">
                  {o.name} <span className="font-normal text-muted">{o.detail}</span>
                </span>
                <span className="w-16">
                  <BlockProfile segments={o.segments} height={18} gap={1} />
                </span>
                <span className="w-12 text-right t-label tnum">+{weekPct(o.kasseien)}%</span>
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

/** Signature: the number rolls like an odometer, each digit on its own (120 ms per step). Reduced motion: it just changes. */
function Odometer({ value }: { value: number }) {
  const digits = String(value).split("");
  return (
    <span className="t-hero rn-odo" aria-hidden data-testid="odometer">
      {digits.map((d, i) => (
        <span key={`${digits.length}-${i}`} className="rn-digit">
          <span className="rn-strip" style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
            {"0123456789".split("").map((n) => (
              <span key={n} className="block">
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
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

function WeekGoal({ kasseien }: { kasseien: number }) {
  const [info, setInfo] = useState(false);
  return (
    <section className="mt-8" aria-labelledby="rn-week">
      <h2 id="rn-week" className="t-label text-muted">
        Je week
      </h2>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="t-number">{WEEK.done}</span>
        <span className="t-body">
          / {WEEK.goalLow}–{WEEK.goalHigh} kasseien
        </span>
        <button type="button" className="ml-auto min-h-11 t-caption underline underline-offset-4" aria-expanded={info} onClick={() => setInfo(!info)}>
          Wat is een kassei?
        </button>
      </p>
      {info ? <p className="t-caption text-muted">{KASSEI_INFO}</p> : null}
      <div className="relative mt-2 h-2" aria-hidden>
        <div className="absolute inset-0 bg-track" />
        <div className="absolute inset-y-0 left-0 bg-ink" style={{ width: pctOf(WEEK.done) }} />
        <div className="rn-preview absolute inset-y-0" style={{ left: pctOf(WEEK.done), width: pctOf(kasseien) }} data-testid="preview" />
        {[WEEK.goalLow, WEEK.goalHigh].map((v) => (
          <span key={v} className="absolute -top-2 -bottom-2 w-0.5 bg-ink" style={{ left: pctOf(v) }} />
        ))}
      </div>
      <p className="mt-3 t-caption text-muted">Vol is gereden, gestreept is vandaag.</p>
      <p className="mt-1 t-body" data-testid="week-line">
        {weekLine(kasseien)} Je klimblok staat nog open.
      </p>
      <p className="t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, {BLOCK.status}.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ Week */
export function Week() {
  const [open, setOpen] = useState(false);
  return (
    <Shell dir="rugnummer" active="week" navClass="rn-nav">
      <h1 className="pt-2 t-title">Deze week</h1>
      <p className="t-caption text-muted">
        {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}, {BLOCK.status}
      </p>
      <hr className="rn-rule mt-3" />
      <ol className="mt-2">
        {WEEK_DAYS.map((d) => {
          const today = d.status === "vandaag";
          return (
            <li key={d.num} className={`-mx-2 flex min-h-16 items-center gap-4 px-2 ${today ? "rn-today" : ""}`} aria-current={today ? "date" : undefined}>
              <span className={`w-14 t-number ${d.category === "rust" && !today ? "text-muted" : ""}`}>{d.num}</span>
              <span className="min-w-0 flex-1">
                <span className={`block t-label ${d.category === "rust" && !today ? "text-muted" : ""}`}>
                  {d.name} {d.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
                </span>
                <span className="block t-caption">
                  {d.short}
                  {d.category !== "rust" ? `, ${minutesLabel(d.minutes)}` : ""}
                  {today ? ", vandaag" : d.status === "gereden" ? ", gereden ✓" : ""}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <WeekGoal kasseien={55} />
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="press motion-tap mt-6 flex h-14 w-full items-center justify-center bg-primary-fill t-label text-on-primary" data-testid="primary">
        Pas je week aan
      </button>
      {open ? (
        <ul className="mt-2 flex flex-col">
          {["Drukke week", "Ziek", "Vakantie"].map((a) => (
            <li key={a}>
              <button type="button" className="flex min-h-12 w-full items-center t-label underline underline-offset-4">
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
    <Shell dir="rugnummer" active="voortgang" navClass="rn-nav">
      <p className="pt-2 t-label">
        {GOAL.name}, {GOAL.km} km
      </p>
      <p className="t-caption text-muted">
        {GOAL.date}, nog {GOAL.daysLeft} dagen
      </p>
      <h1 className="sr-only">Voortgang</h1>
      <section className="mt-2" aria-label={`Trainingsbasis ${GOAL.ctlNow}, doel ${GOAL.ctlGoal}`}>
        <p className="flex items-end gap-3">
          <span className="t-hero">{GOAL.ctlNow}</span>
          <span className="mb-4 t-body">
            trainingsbasis
            <span className="block text-muted">doel {GOAL.ctlGoal}</span>
          </span>
        </p>
        <FitnessChart variant="rugnummer" height={200} />
      </section>
      <hr className="rn-rule mt-4" />
      <section className="mt-4" aria-labelledby="score-h">
        <h2 id="score-h" className="t-label">Conditiescore</h2>
        <p className="t-caption">op je eigen schaal van 0 tot 100</p>
        <div className="mt-2 grid grid-cols-2 gap-4">
          <div>
            <p className="t-number">{SCORE.performance}</p>
            <p className="t-caption">prestatie</p>
            <ScoreLine value={SCORE.performance} />
          </div>
          <div>
            <p className="t-number">{SCORE.base}</p>
            <p className="t-caption">basis, doelscore {SCORE.goalScore}</p>
            <ScoreLine value={SCORE.base} goal={SCORE.goalScore}  />
          </div>
        </div>
      </section>
      <p className="mt-3 t-body">
        Voor de Ronde-cyclo (± {GOAL.expectedHours}) mik je op een trainingsbasis van {GOAL.ctlGoal}. Jij zit nu op {GOAL.ctlNow}.
      </p>
      <Disclosure className="mt-1" summaryClass="t-body" summary="Hoe evalueren we je conditie?">
        <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
          {EVAL_LINES.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Disclosure>
      <section className="mt-4 grid grid-cols-2 gap-6" aria-label="Drempelvermogen en vermogenscurve">
        <div>
          <p className="t-number">{EFTP.watts} W</p>
          <p className="t-caption">drempelvermogen, {EFTP.wkg} W/kg</p>
          <Spark series={[EFTP.trend]} label={`Drempelvermogen: ${EFTP.change}`} />
          <p className="t-caption text-muted">{EFTP.change}</p>
        </div>
        <div>
          <p className="t-label">Vermogenscurve</p>
          <p className="t-caption text-muted">5 s tot 60 min</p>
          <PowerCurve now={POWER_CURVE.now} d90={POWER_CURVE.d90} season={POWER_CURVE.season} labels={POWER_CURVE.labels} stroke="var(--t-color-text)" />
          <p className="t-caption text-muted">streepjes: 90 dagen geleden</p>
        </div>
      </section>
      <hr className="rn-rule mt-6" />
      <section className="mt-4" aria-labelledby="rn-goal">
        <h2 id="rn-goal" className="t-title">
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
