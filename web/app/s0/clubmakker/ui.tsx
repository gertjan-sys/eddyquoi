"use client";

import Link from "next/link";
import { useState } from "react";
import { Abilities, LoadTimeline, PowerSpider } from "../charts";
import { BLOCK, DURATION_VALUES, GOAL, GOAL_FACTS, ABILITY_INFO, KASSEI_INFO, TODAY, WEEK, minutesLabel, weekLine, weekPct, type Workout } from "../model";
import {
  BlockProfile,
  BlockStrip,
  CategoryIcon,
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
  profileLabel,
  useBlocks,
  useExport,
  useInitialMinutes,
  useSwap,
  useTodayState,
} from "../shared";

const SCALE = 420; // bar scale in kasseien (a bit above the week goal top)
const pctOf = (k: number) => `${(Math.min(k, SCALE) / SCALE) * 100}%`;
const NAV = "cm-nav";

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="clubmakker" active="vandaag" navClass={NAV}>{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const w = s.hero;
  const b = useBlocks(w);
  const idx = DURATION_VALUES.indexOf(s.minutes);
  return (
    <Shell dir="clubmakker" active="vandaag" navClass={NAV}>
      <h1 className="sr-only">Vandaag</h1>
      <section aria-label="Hoeveel tijd heb je?" className="pt-2">
        <div className="flex items-baseline justify-between">
          <p className="t-label text-muted">
            {TODAY.weekday} {TODAY.date}
          </p>
          <p className="t-title tnum" aria-hidden data-testid="minutes">
            {minutesLabel(s.minutes)}
          </p>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <StepButton dir={-1} onStep={s.step} className="cm-step press motion-tap">
            −
          </StepButton>
          {/* The range runs over the allowed values (5 min steps to 2 h, then 15 min), so slider, +/− and number are one value. */}
          <input
            type="range"
            className="cm-range flex-1"
            min={0}
            max={DURATION_VALUES.length - 1}
            step={1}
            value={idx}
            aria-label="Duur van je training"
            aria-valuetext={`${s.minutes} minuten`}
            data-testid="duration"
            onPointerDown={() => s.setDragging(true)}
            onPointerUp={() => s.setDragging(false)}
            onPointerCancel={() => s.setDragging(false)}
            onKeyUp={() => s.setDragging(false)}
            onChange={(e) => s.setMinutes(DURATION_VALUES[Number(e.target.value)])}
          />
          <StepButton dir={1} onStep={s.step} className="cm-step press motion-tap">
            +
          </StepButton>
        </div>
        <div className="cm-ticks relative h-5 t-caption text-muted" aria-hidden>
          {[30, 60, 120, 240, 360].map((v) => (
            <span key={v} className="absolute -translate-x-1/2 tnum" style={{ left: `${(DURATION_VALUES.indexOf(v) / (DURATION_VALUES.length - 1)) * 100}%` }}>
              {v < 120 ? v : `${v / 60}u`}
            </span>
          ))}
        </div>
        {s.minutes > 120 ? <p className="t-caption text-muted">Boven 2 uur: duur of een lange rit. Houd −/+ ingedrukt om sneller te gaan.</p> : null}
      </section>

      <article className="mt-3 rounded-card bg-surface p-5" aria-labelledby="cm-hero-name" data-testid="hero">
        <p className="flex items-center gap-2 t-label text-muted">
          <CategoryIcon category={w.category} size={20} />
          {w.key ? (
            <span>
              Sleutelsessie <span className="key-star" aria-hidden>★</span>
            </span>
          ) : (
            <span>{s.isRecommended ? "Past vandaag" : "Jouw keuze"}</span>
          )}
        </p>
        <h2 id="cm-hero-name" className="mt-2 t-display">
          {w.name}
          <span className="block">{w.detail}</span>
        </h2>
        <div className="mt-4">
          <div className="profile-hit" {...b.aria} {...b.handlers}>
            <BlockProfile segments={w.segments} height={84} gap={2} active={b.active} label={profileLabel(w)} />
          </div>
          <BlockStrip blocks={b.blocks} active={b.active} className="cm-strip mt-2" />
          <ZoneLegend w={w} className="mt-1" />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2">
          <Fig label="duur" value={minutesLabel(w.minutes)} />
          <Fig label="kasseien" value={String(w.kasseien)} />
          <Fig label="van je weekdoel" value={`${weekPct(w.kasseien)}%`} />
        </dl>
        {s.isRecommended ? <WhyToday why={s.today.why} className="mt-4 border-t border-line pt-3" /> : null}
        <div className="mt-4 flex items-center gap-2">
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
      <Toast text={ex.toast} />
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

/** Signature: the week-goal bar. The dashed preview follows the duration and snaps solid on release (200 ms, ease-out). */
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
            data-signature
            key={live ? kasseien : undefined}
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
      <p className="t-caption text-muted">Effen is gereden, oranje is vandaag.</p>
      <p className="mt-2 flex items-center gap-2 t-body">
        <span>
          <span className="t-number">{WEEK.done}</span> van {WEEK.goalLow}–{WEEK.goalHigh} kasseien in 7 dagen
        </span>
        <button type="button" className="cm-info" aria-expanded={info} aria-label="Wat is een kassei?" onClick={() => setInfo(!info)}>
          i
        </button>
      </p>
      {info ? <p className="mt-1 t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="mt-1 t-body" data-testid="week-line">
        {weekLine(kasseien)}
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
  const sw = useSwap();
  const [replace, setReplace] = useState<string | null>(null);
  const ex = useExport();
  const replaceDay = sw.days.find((d) => d.short === replace);
  return (
    <Shell dir="clubmakker" active="week" navClass={NAV}>
      <div className="flex items-baseline justify-between pt-2">
        <h1 className="t-title">Deze week</h1>
        <Link href="/s0/clubmakker/plan" className="inline-flex min-h-11 items-center t-label underline underline-offset-4">
          Plan aanpassen
        </Link>
      </div>
      <p className="t-caption text-muted">8 tot 14 maart, {GOAL.daysLeft} dagen tot je doel</p>
      <PhaseStrip className="mt-4" />

      <ol className="mt-6 grid grid-cols-7 gap-1" aria-label="Dagen van deze week">
        {sw.days.map((d) => (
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
      <p className="mt-4 t-caption text-muted">Sleep een training op een andere dag om te wisselen, of tik op Wissel.</p>
      <ul className="mt-1">
        {sw.days.map((d) => (
          <li
            key={d.num}
            data-day={d.short}
            className={`flex min-h-16 items-center gap-2 ${d.category === "rust" ? "text-muted" : ""} ${sw.over === d.short && sw.dragFrom !== d.short ? "drag-over" : ""} ${sw.dragFrom === d.short ? "drag-from" : ""}`}
          >
            <span className="w-11 t-label">
              {d.short} <span className="tnum">{d.num}</span>
            </span>
            <span className={`cm-dot ${d.status !== "gereden" ? "drag-handle" : ""}`} {...(d.status !== "gereden" ? sw.dragProps(d.short) : {})} aria-hidden>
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
            {d.status !== "gereden" ? (
              <span className="flex">
                <button type="button" className="cm-mini min-h-11 min-w-11 px-1 t-caption underline underline-offset-4" data-testid={`swap-${d.short}`} onClick={() => sw.startPick(d.short)}>
                  Wissel
                </button>
                {d.category !== "rust" ? (
                  <button type="button" className="cm-mini min-h-11 min-w-11 px-1 t-caption underline underline-offset-4" data-testid={`replace-${d.short}`} onClick={() => setReplace(d.short)}>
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

      <WeekGoal kasseien={56} dragging={false} />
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
      <Toast text={ex.toast} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ Voortgang */
export function Voortgang() {
  return (
    <Shell dir="clubmakker" active="voortgang" navClass={NAV}>
      <h1 className="pt-2 t-display">{GOAL.name}</h1>
      <p className="mt-1 t-body text-muted">
        {GOAL.km} km, {GOAL.date} · A-doel
      </p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="t-hero">{GOAL.daysLeft}</span>
        <span className="t-body">dagen te gaan</span>
      </p>

      <section className="mt-5" aria-labelledby="cm-fit">
        <h2 id="cm-fit" className="t-title">
          Naar 3 april
        </h2>
        <p className="mt-1 t-body">Je trainingsbasis groeit tot {GOAL.ctlGoal}, de laatste week rij je fris naar de start.</p>
        <div className="mt-3">
          <LoadTimeline skin={{ base: "var(--t-color-signature)", fresh: "var(--t-color-z2)", accent: "var(--t-color-signature)" }} />
        </div>
      </section>

      <section className="mt-8 rounded-card bg-surface p-5" aria-labelledby="cm-abil">
        <h2 id="cm-abil" className="t-title">
          Je 3 vermogens
        </h2>
        <p className="t-caption text-muted">nu, en wat je doel vraagt</p>
        <Abilities className="mt-4" />
        <Disclosure className="mt-3 border-t border-line" summaryClass="t-body" summary="Hoe meten we dit?">
          <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
            {ABILITY_INFO.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Disclosure>
      </section>

      <section className="mt-8" aria-labelledby="cm-spider">
        <h2 id="cm-spider" className="t-title">
          Je vermogensprofiel
        </h2>
        <PowerSpider className="mt-2" />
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

export function Plan() {
  return <PlanScreen dir="clubmakker" navClass={NAV} />;
}

