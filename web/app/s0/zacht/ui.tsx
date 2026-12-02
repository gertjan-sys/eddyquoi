"use client";

import Link from "next/link";
import { useState } from "react";
import { Abilities, LoadTimeline, PowerSpider } from "../charts";
import {
  ABILITY_INFO,
  BLOCK,
  GOAL,
  GOAL_FACTS,
  KASSEI_INFO,
  PHASES,
  SEASON,
  TODAY,
  WEEK,
  dayLabel,
  DAY_NAME,
  minutesLabel,
  rolling7,
  pathBand,
  weekLine,
  weekPct,
  type Category,
  type Ridable,
  type Workout,
} from "../model";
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
  durationKeys,
  durationSliderProps,
  profileLabel,
  useBlocks,
  useDurationDrag,
  useExport,
  useInitialMinutes,
  useSwap,
  useTodayState,
} from "../shared";

const NAV = "za-nav";

// MOCK: one short, gentle sentence per suggestion card (the 2-line "Waarom vandaag?" opens under the cards).
const CARD_LINE: Record<Ridable, string> = {
  sweetspot: "Je bent uitgerust: iets stevigs past.",
  vo2max: "Kort en hard, voor de steile stroken.",
  duur: "Rustig, en het telt mee voor je week.",
  herstel: "Heel licht, je benen blijven los.",
  "lange-rit": "Lang en rustig, voor de laatste hellingen.",
  drempel: "Stevig, en je bent uitgerust.",
};

/* ------------------------------------------------------------------ The path (signature) */

const TODAY_LOAD = SEASON.find((s) => s.day === 0)!.load;
/** Rolling 7-day load, with today's sample training swapped for your choice (MOCK presentation). */
const loadWith = (day: number, choice: number) => rolling7(day) + (day >= 0 && day <= 6 ? choice - TODAY_LOAD : 0);
/** The band where your load sits well: the week goals of your plan, smoothed over 7 days (MOCK data from model.ts). */
const bandAt = (day: number) => pathBand(day);
/** How many days of a window sit outside the band (honest copy over the whole window, not just today). */
function daysOut(from: number, to: number, choice: number) {
  let n = 0;
  for (let d = from; d <= to; d++) {
    const v = loadWith(d, choice);
    const b = bandAt(d);
    if (v > b.hi || v < b.lo) n++;
  }
  return n;
}
function bandWord(day: number, choice: number) {
  const v = loadWith(day, choice);
  const b = bandAt(day);
  return v > b.hi ? "boven" : v < b.lo ? "onder" : "in";
}

/**
 * The path: your load over ± 30 days in a soft band. The stretch from today on redraws itself
 * (stroke-dashoffset, motion.signature = 300 ms) when you pick another suggestion or duration.
 */
function Path({ from, to, choice, drawKey, height = 132, blocks = false, label }: { from: number; to: number; choice: number; drawKey?: string; height?: number; blocks?: boolean; label: string }) {
  const W = 358;
  const top = blocks ? 24 : 10;
  const H = height;
  const bottom = 18;
  const days: number[] = [];
  for (let d = from; d <= to; d++) days.push(d);
  const vals = days.map((d) => loadWith(d, choice));
  const bands = days.map(bandAt);
  const lo = Math.min(...vals, ...bands.map((b) => b.lo)) * 0.85;
  const hi = Math.max(...vals, ...bands.map((b) => b.hi)) * 1.05;
  const x = (d: number) => ((d - from) / (to - from)) * (W - 12) + 6;
  const y = (v: number) => top + (1 - (v - lo) / (hi - lo)) * (H - top - bottom);
  const band =
    days.map((d, i) => `${i ? "L" : "M"}${x(d).toFixed(1)},${y(bands[i].hi).toFixed(1)}`).join(" ") +
    " " +
    [...days].reverse().map((d) => `L${x(d).toFixed(1)},${y(bands[days.indexOf(d)].lo).toFixed(1)}`).join(" ") +
    " Z";
  const line = (a: number, b: number) =>
    days
      .filter((d) => d >= a && d <= b)
      .map((d, i) => `${i ? "L" : "M"}${x(d).toFixed(1)},${y(vals[days.indexOf(d)]).toFixed(1)}`)
      .join(" ");
  const t = Math.min(Math.max(0, from), to);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ height: H }} role="img" aria-label={label}>
      {blocks
        ? PHASES.filter((p) => p.to >= from && p.from <= to).map((p) => {
            const a = x(Math.max(from, p.from - 0.5));
            const b = x(Math.min(to, p.to + 0.5));
            const now = 0 >= p.from && 0 <= p.to;
            return (
              <g key={p.key}>
                <rect x={a + 1} y={2} width={Math.max(1, b - a - 2)} height={16} rx={8} fill={now ? "var(--t-color-signature)" : "var(--t-color-track)"} />
                {b - a > 50 ? (
                  <text x={(a + b) / 2} y={14} textAnchor="middle" style={{ fontSize: "var(--t-type-caption)" }} fill={now ? "var(--t-color-on-signature)" : "var(--t-color-text)"}>
                    {p.name}
                  </text>
                ) : null}
              </g>
            );
          })
        : null}
      <path d={band} fill="var(--t-color-band)" />
      <path d={line(from, t)} fill="none" stroke="var(--t-color-signature)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      {to > t ? (
        <path
          key={drawKey}
          d={line(t, to)}
          pathLength={1}
          fill="none"
          stroke="var(--t-color-signature)"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="za-draw"
          data-signature
          data-testid="path-stretch"
        />
      ) : null}
      {to > t ? <path d={line(t, to)} fill="none" stroke="var(--t-color-bg)" strokeWidth={1} strokeDasharray="0.1 6" strokeLinecap="round" /> : null}
      {t >= from && t <= to ? <circle cx={x(t)} cy={y(vals[days.indexOf(t)])} r={6} fill="var(--t-color-bg)" stroke="var(--t-color-signature)" strokeWidth={3} /> : null}
      <text x={6} y={H - 3} style={{ fontSize: "var(--t-type-caption)" }} fill="var(--t-color-text-muted)">
        {dayLabel(from).replace(/^\S+ /, "")}
      </text>
      {from < 0 && to > 0 ? (
        <text x={x(0)} y={H - 3} textAnchor="middle" style={{ fontSize: "var(--t-type-caption)" }} fill="var(--t-color-text)">
          vandaag
        </text>
      ) : null}
      {x(to) - x(0) > 80 || to <= 0 ? (
        <text x={W - 6} y={H - 3} textAnchor="end" style={{ fontSize: "var(--t-type-caption)" }} fill="var(--t-color-text-muted)">
          {dayLabel(to).replace(/^\S+ /, "")}
        </text>
      ) : (
        <text x={W - 6} y={H - 3} textAnchor="end" style={{ fontSize: "var(--t-type-caption)" }} fill="var(--t-color-text-muted)">
          zo
        </text>
      )}
    </svg>
  );
}

function PathLegend() {
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 t-caption text-muted">
      <span className="flex items-center gap-1">
        <span aria-hidden className="za-swatch-band" /> de band: hier zit je belasting goed
      </span>
      <span className="flex items-center gap-1">
        <span aria-hidden className="za-swatch-line" /> je pad (7 dagen)
      </span>
    </p>
  );
}

/* ------------------------------------------------------------------ Vandaag */
export function Vandaag() {
  const initial = useInitialMinutes();
  if (initial === null) return <Shell dir="zacht" active="vandaag" navClass={NAV}>{null}</Shell>;
  return <VandaagInner initial={initial} />;
}

function VandaagInner({ initial }: { initial: number }) {
  const s = useTodayState(initial);
  const ex = useExport();
  const [rest, setRest] = useState(false);
  const drag = useDurationDrag(s.minutes, s.setMinutes, s.setDragging);
  const all = [s.today.recommended, ...s.today.alternatives];
  const w = s.hero;
  const choice = rest ? 0 : w.kasseien;
  const word = bandWord(0, choice);
  const pick = (id: Category) => {
    setRest(false);
    s.choose(id);
  };
  return (
    <Shell dir="zacht" active="vandaag" navClass={NAV}>
      <p className="pt-2 t-label text-muted">
        {TODAY.weekday} {TODAY.date}
      </p>
      <h1 className="mt-1 t-display">Wat past vandaag?</h1>

      <section aria-label="Hoeveel tijd heb je?" className="mt-4 flex items-center gap-3">
        <StepButton dir={-1} onStep={s.step} className="za-step press motion-tap">
          −
        </StepButton>
        <div
          {...durationSliderProps(s.minutes)}
          aria-label="Hoeveel tijd heb je? Sleep opzij of gebruik de pijltjes."
          onKeyDown={durationKeys(s.step, s.setMinutes)}
          {...drag}
          className={`za-pill flex min-h-16 flex-1 flex-col items-center justify-center ${s.dragging ? "za-pill-drag" : ""}`}
        >
          <span className="flex items-baseline gap-1">
            <span className="t-hero tnum" data-testid="minutes">
              {s.minutes <= 120 ? s.minutes : minutesLabel(s.minutes)}
            </span>
            {s.minutes <= 120 ? <span className="t-label text-muted">min</span> : null}
          </span>
          <span className="t-caption text-muted">sleep opzij om te kiezen</span>
        </div>
        <StepButton dir={1} onStep={s.step} className="za-step press motion-tap">
          +
        </StepButton>
      </section>
      {s.minutes > 120 ? <p className="mt-2 text-center t-caption text-muted">Boven 2 uur: een rustige duurrit of een lange rit.</p> : null}

      <section className="mt-6" aria-labelledby="za-sugg">
        <h2 id="za-sugg" className="t-label text-muted">
          Een paar ideeën voor {minutesLabel(s.minutes)}
        </h2>
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {all.map((o, i) => {
            const on = !rest && o.id === w.id;
            return (
              <li key={o.id}>
                <SuggestionCard w={o} on={on} recommended={i === 0} onPick={() => pick(o.id)} />
              </li>
            );
          })}
          <li className={all.length % 2 ? "" : "col-span-2"}>
            <button type="button" onClick={() => setRest(true)} aria-pressed={rest} aria-label="Kies rust vandaag" className={`za-card motion-tap press flex h-full w-full gap-3 text-left ${all.length % 2 ? "min-h-40 flex-col" : "min-h-20 items-center"} ${rest ? "za-card-on" : ""}`}>
              <span className="za-icon">
                <CategoryIcon category="rust" size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block t-title">Rust</span>
                <span className="block t-caption text-muted">Rust vandaag. Telt ook.</span>
                <span className="block pt-1 t-caption">Je lichaam bouwt op als je rust.</span>
              </span>
              {rest ? <Check /> : null}
            </button>
          </li>
        </ul>
      </section>

      {rest ? (
        <section className="za-panel mt-4" aria-label="Rust vandaag">
          <h2 className="t-title">Rust vandaag</h2>
          <p className="mt-1 t-body">Een goeie keuze als je dag vol zit of je benen zwaar zijn. Morgen kijken we opnieuw.</p>
          <p className="mt-1 t-body text-muted">Je sleutelsessie schuift dan door naar donderdag.</p>
        </section>
      ) : (
        <Hero w={w} why={s.isRecommended ? s.today.why : undefined} onSend={ex.send} onFile={ex.file} />
      )}

      <section className="mt-8" aria-labelledby="za-path">
        <h2 id="za-path" className="t-title">
          Je pad
        </h2>
        <p className="mt-1 t-body" data-testid="path-word">
          {word === "in" ? "Met deze keuze blijf je mooi in de band." : word === "boven" ? "Hiermee kom je boven de band. Rust telt ook." : "Er is nog ruimte in de band, zonder haast."}
        </p>
        <div className="mt-3">
          <Path from={-23} to={5} choice={choice} drawKey={`${rest ? "rust" : w.id}-${s.minutes}`} label={`Je pad over 4 weken: je belasting ${word} de band, met je keuze van vandaag erbij`} />
        </div>
        <PathLegend />
        <WeekEffect kasseien={choice} />
      </section>
      <Toast text={ex.toast} />
    </Shell>
  );
}

function Check() {
  return (
    <span className="za-check" aria-hidden>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M2.5 7.5l3 3 6-7" />
      </svg>
    </span>
  );
}

function SuggestionCard({ w, on, recommended, onPick }: { w: Workout; on: boolean; recommended: boolean; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={on}
      aria-label={`${on ? "Gekozen" : "Kies"}: ${w.name} ${w.detail}, plus ${weekPct(w.kasseien)}% van je weekdoel`}
      data-testid={on ? undefined : "alternative"}
      className={`za-card motion-tap press flex h-full min-h-40 w-full flex-col text-left ${on ? "za-card-on" : ""}`}
    >
      <span className="flex items-center justify-between">
        <span className="za-icon">
          <CategoryIcon category={w.category} size={20} />
        </span>
        {on ? <Check /> : recommended ? <span className="t-caption text-muted">past het best</span> : null}
      </span>
      <span className="mt-2 block t-title">
        {w.name} {w.key ? <span className="key-star" aria-hidden>★</span> : null}
      </span>
      <span className="block t-caption text-muted">{w.detail}</span>
      <span className="mt-2 block">
        <BlockProfile segments={w.segments} height={24} gap={1} />
      </span>
      <span className="mt-2 block t-caption">{CARD_LINE[w.category as Ridable]}</span>
    </button>
  );
}

function Hero({ w, why, onSend, onFile }: { w: Workout; why?: readonly (string | undefined)[]; onSend: () => void; onFile: (k: string) => void }) {
  const b = useBlocks(w);
  return (
    <article className="za-panel mt-4" aria-labelledby="za-hero-name" data-testid="hero">
      <p className="t-caption text-muted">{why ? "Je keuze, past vandaag het best" : "Je keuze"}</p>
      <h2 id="za-hero-name" className="mt-1 t-title">
        {w.name} {w.detail} {w.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
      </h2>
      <div className="mt-3">
        <div className="profile-hit za-profile" {...b.aria} {...b.handlers}>
          <BlockProfile segments={w.segments} height={72} gap={2} active={b.active} label={profileLabel(w)} />
        </div>
        <BlockStrip blocks={b.blocks} active={b.active} className="za-strip mt-2" />
        <ZoneLegend w={w} className="mt-1" />
      </div>
      <p className="mt-3 t-body">
        {minutesLabel(w.minutes)} · {w.kasseien} kasseien · +{weekPct(w.kasseien)}% van je weekdoel
      </p>
      {why ? <WhyToday why={why} className="mt-3" /> : <p className="mt-3 t-body text-muted">{CARD_LINE[w.category as Ridable]}</p>}
      <button type="button" data-testid="primary" onClick={onSend} className="press motion-tap mt-4 flex min-h-12 w-full items-center justify-center rounded-control bg-primary-fill px-5 t-label text-on-primary">
        Stuur naar je toestel
      </button>
      <Disclosure summaryClass="t-label text-muted justify-center" summary="Ander toestel of bestand">
        <ul className="mb-1 flex flex-col items-center">
          {EXPORT_TARGETS.map((t) => (
            <li key={t}>
              <button type="button" className="min-h-11 min-w-11 px-2 t-label underline underline-offset-4" onClick={() => onFile(t)}>
                {t}
              </button>
            </li>
          ))}
        </ul>
      </Disclosure>
    </article>
  );
}

function WeekEffect({ kasseien }: { kasseien: number }) {
  const [info, setInfo] = useState(false);
  return (
    <div className="mt-4" data-testid="week-effect">
      <p className="flex items-center gap-2 t-body">
        <span>
          Laatste 7 dagen: <span className="t-number tnum">{WEEK.done}</span> van {WEEK.goalLow}–{WEEK.goalHigh} kasseien
        </span>
        <button type="button" className="za-info min-h-11 min-w-11 px-2 t-caption underline underline-offset-4" aria-expanded={info} onClick={() => setInfo(!info)}>
          Kassei?
        </button>
      </p>
      {info ? <p className="t-caption text-muted">{KASSEI_INFO}</p> : null}
      <p className="t-body text-muted" data-testid="week-line">
        {kasseien > 0 ? weekLine(kasseien) : `Nog ${WEEK.goalLow - WEEK.done} kasseien tot je weekdoel, en de week is nog lang.`}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ Week */
export function Week() {
  const [open, setOpen] = useState(false);
  const sw = useSwap();
  const [replace, setReplace] = useState<string | null>(null);
  const ex = useExport();
  const replaceDay = sw.days.find((d) => d.short === replace);
  const word = bandWord(0, 56);
  return (
    <Shell dir="zacht" active="week" navClass={NAV}>
      <div className="flex items-baseline justify-between pt-2">
        <h1 className="t-display">Je week</h1>
        <Link href="/s0/zacht/plan" className="inline-flex min-h-11 items-center t-label underline underline-offset-4">
          Plan aanpassen
        </Link>
      </div>
      <p className="t-body text-muted">8 tot 14 maart · {BLOCK.name}, week {BLOCK.week} van {BLOCK.of}</p>

      <section className="za-panel mt-4" aria-label="Je pad deze weken">
        <p className="t-body">
          {daysOut(-23, 0, 56) === 0 ? "Tot vandaag loopt je pad in de band." : "Je pad schommelt rond de band, en dat mag."}
          {(() => {
            const d = [1, 2, 3, 4, 5].find((x) => loadWith(x, 56) > bandAt(x).hi);
            return d === undefined ? " Wat gepland staat, past er ook in." : ` ${DAY_NAME[dayLabel(d).split(" ")[0]][0].toUpperCase()}${DAY_NAME[dayLabel(d).split(" ")[0]].slice(1)} komt het even boven de band. Ook dat mag.`;
          })()}
        </p>
        <div className="mt-2">
          <Path from={-23} to={5} choice={56} blocks label={`Je pad over 4 weken met je blokken: herstelweek en opbouw, je belasting ${word} de band`} />
        </div>
        <PathLegend />
      </section>

      <PhaseStrip className="mt-6" />

      <h2 className="mt-6 t-title">Je dagen</h2>
      <p className="t-caption text-muted">Sleep een training naar een andere dag om te wisselen, of tik op Wissel.</p>
      <ul className="mt-2 flex flex-col gap-2">
        {sw.days.map((d) => (
          <li
            key={d.num}
            data-day={d.short}
            className={`za-row flex min-h-16 items-center gap-3 ${d.status === "vandaag" ? "za-row-today" : ""} ${sw.over === d.short && sw.dragFrom !== d.short ? "drag-over" : ""} ${sw.dragFrom === d.short ? "drag-from" : ""}`}
          >
            <span className="w-10 t-label">
              {d.short}
              <span className="block tnum t-caption text-muted">{d.num}</span>
            </span>
            <span className={`za-icon ${d.status !== "gereden" ? "drag-handle" : ""}`} {...(d.status !== "gereden" ? sw.dragProps(d.short) : {})} aria-hidden>
              <CategoryIcon category={d.category} size={20} />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block t-label ${d.category === "rust" ? "text-muted" : ""}`}>
                {d.name} {d.key ? <span className="key-star" aria-label="sleutelsessie">★</span> : null}
              </span>
              <span className="block t-caption text-muted">
                {d.category === "rust" ? "Rust telt ook" : minutesLabel(d.minutes)}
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
            ) : (
              <span className="za-check" aria-hidden>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M2.5 7.5l3 3 6-7" />
                </svg>
              </span>
            )}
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

      <WeekEffect kasseien={56} />
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="press motion-tap mt-6 flex min-h-12 w-full items-center justify-center rounded-control bg-primary-fill t-label text-on-primary" data-testid="primary">
        Pas je week aan
      </button>
      {open ? (
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {["Drukke week", "Ziek", "Vakantie"].map((a) => (
            <li key={a}>
              <button type="button" className="za-soft flex min-h-12 w-full items-center justify-center t-label">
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
  const word = bandWord(0, 56);
  const out = daysOut(-29, 0, 56);
  return (
    <Shell dir="zacht" active="voortgang" navClass={NAV}>
      <p className="pt-2 t-label text-muted">Je laatste 30 dagen</p>
      <section className="za-panel mt-2" aria-label="Je pad over 30 dagen">
        <p className="t-body">{out === 0 ? "Je pad loopt al 30 dagen in de band, ook door je herstelweek." : `Je pad liep ${30 - out} van de 30 dagen in de band. Even erbuiten mag.`}</p>
        <div className="mt-2">
          <Path from={-29} to={0} choice={56} blocks height={150} label={`Je pad over de laatste 30 dagen met je blokken: ${30 - out} van de 30 dagen in de band, vandaag ${word} de band`} />
        </div>
        <PathLegend />
      </section>

      <h1 className="mt-8 t-display">{GOAL.name}</h1>
      <p className="mt-1 t-body text-muted">
        {GOAL.km} km, {GOAL.date} · A-doel
      </p>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="t-hero">{GOAL.daysLeft}</span>
        <span className="t-body">dagen, rustig aan</span>
      </p>

      <section className="za-panel mt-6" aria-labelledby="za-abil">
        <h2 id="za-abil" className="t-title">
          Je 3 vermogens
        </h2>
        <p className="t-caption text-muted">waar je nu staat, en wat je doel vraagt</p>
        <Abilities className="mt-4" />
        <Disclosure className="mt-3" summaryClass="t-body" summary="Hoe meten we dit?">
          <ul className="mb-2 flex flex-col gap-1 t-body text-muted">
            {ABILITY_INFO.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Disclosure>
      </section>

      <section className="mt-8" aria-labelledby="za-load">
        <h2 id="za-load" className="t-title">
          Op weg naar 3 april
        </h2>
        <p className="mt-1 t-body text-muted">Je trainingsbasis groeit rustig tot {GOAL.ctlGoal}, de laatste week wordt het lichter zodat je fris aan de start staat.</p>
        <div className="mt-3">
          <LoadTimeline skin={{ base: "var(--t-color-signature)", fresh: "var(--t-color-z2)", accent: "var(--t-color-signature)", main: 3 }} />
        </div>
      </section>

      <section className="mt-8" aria-labelledby="za-spider">
        <h2 id="za-spider" className="t-title">
          Je vermogensprofiel
        </h2>
        <PowerSpider className="mt-2" />
      </section>

      <section className="za-panel mt-8" aria-labelledby="za-goal">
        <h2 id="za-goal" className="t-title">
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
  return <PlanScreen dir="zacht" navClass={NAV} />;
}
