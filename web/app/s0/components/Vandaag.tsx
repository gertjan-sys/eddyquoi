"use client";

import Link from "next/link";
import { useState } from "react";
import type { DirKey } from "../directions";
import { bandStatus, type Option, type Week } from "../model";
import { BidonMotif, PathMotif, SignMeter } from "./Motifs";

const ZONE_BG = { 1: "bg-z1 text-on-z1", 2: "bg-z2 text-on-z2", 3: "bg-z3 text-on-z3" } as const;
const STATUS_ICON = { room: "↗", inside: "✓", above: "!" } as const;

export function Vandaag({ dir, week }: { dir: DirKey; week: Week }) {
  const [selectedId, setSelectedId] = useState(week.defaultId);
  const selected = week.options.find((o) => o.id === selectedId) ?? week.options[0];
  const projected = week.done + selected.points;
  const status = bandStatus(projected, week.budget);
  const base = `/s0/${dir}/vandaag`;

  // Radio group keyboard pattern: arrows move and select, Home/End jump; only the checked card is a tab stop.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const ids = week.options.map((o) => o.id);
    const i = ids.indexOf(selected.id);
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const id = ids[(next + ids.length) % ids.length];
    setSelectedId(id);
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-option="${id}"]`)?.focus();
  };

  return (
    <div className="flex flex-col gap-4 pt-1">
      <header className="flex flex-col gap-1">
        <p className="text-caption text-muted">Zaterdag 29 november</p>
        <h1 className="font-display text-title text-ink">{week.busy ? "Drukke week? Dan is dit al genoeg." : "Wat past vandaag?"}</h1>
        {week.busy ? (
          <div className="flex flex-wrap items-center gap-3 text-label">
            <span className="inline-flex items-center gap-2 rounded-pill bg-sig-soft px-3 py-1 text-ink">
              <span aria-hidden>☕</span> Drukke week
            </span>
            <Link href={base} className="inline-flex min-h-11 items-center text-sig underline underline-offset-4">
              Toch een normale week
            </Link>
          </div>
        ) : (
          <Link href={`${base}?status=drukke-week`} className="inline-flex min-h-11 w-fit items-center gap-2 text-label text-sig underline underline-offset-4">
            <span aria-hidden>☕</span> Drukke week?
          </Link>
        )}
      </header>

      <WeekCard dir={dir} week={week} projected={projected} selected={selected} status={status} />

      <section aria-labelledby="keuze" className="flex flex-col gap-3">
        <h2 id="keuze" className="text-label text-muted">
          {week.busy ? "Twee opties voor vandaag" : "Drie opties voor vandaag"}
        </h2>
        <div role="radiogroup" aria-labelledby="keuze" className="flex flex-col gap-3" onKeyDown={onKeyDown}>
          {week.options.map((o) => (
            <OptionCard key={o.id} dir={dir} option={o} selected={o.id === selected.id} onSelect={() => setSelectedId(o.id)} />
          ))}
        </div>
      </section>

      <div className="sticky bottom-16 z-10 -mx-4 bg-canvas px-4 py-3">
        <button type="button" data-testid="primary" className={`motion-tap press min-h-14 w-full bg-sig px-5 text-label text-on-sig ${dir === "c" ? "rounded-sm" : "rounded-pill"}`}>
          {selected.minutes ? `Kies ${selected.short}, ${selected.minutes} min` : `Kies ${selected.short}`}
        </button>
      </div>
      <Link href={`/s0/${dir}/score`} className="-mt-3 inline-flex min-h-11 items-center self-center text-label text-sig underline underline-offset-4">
        Waarom dit voorstel? ›
      </Link>
    </div>
  );
}

type Status = ReturnType<typeof bandStatus>;

function StatusLine({ status, selected }: { status: Status; selected: Option }) {
  return (
    <p className="flex items-center gap-2 text-label" data-testid="status">
      <span aria-hidden className={`inline-flex size-6 items-center justify-center rounded-pill ${status.key === "inside" ? "bg-success text-on-sig" : "bg-sig-soft text-ink"}`}>
        {STATUS_ICON[status.key]}
      </span>
      <span className="text-ink">
        Met {selected.short}: {status.word}
      </span>
    </p>
  );
}

function Hero({ week }: { week: Week }) {
  return (
    <p className="flex items-baseline gap-2">
      <span className="tnum font-display text-hero text-ink" data-testid="hero">
        {week.done}
      </span>
      <span className="text-caption text-muted">
        van <span className="tnum">~{week.budget}</span> trainingspunten
      </span>
    </p>
  );
}

function WeekCard({ dir, week, projected, selected, status }: { dir: DirKey; week: Week; projected: number; selected: Option; status: Status }) {
  if (dir === "a") {
    return (
      <section aria-label="Je week" className="flex flex-col gap-2 rounded-lg bg-surface p-4 shadow-card">
        <Hero week={week} />
        <PathMotif budget={week.budget} done={week.done} projected={projected} />
        <StatusLine status={status} selected={selected} />
        <p className="text-body text-ink">{selected.effect}</p>
      </section>
    );
  }
  if (dir === "b") {
    return (
      <section aria-label="Je week" className="grid grid-cols-5 items-center gap-4 rounded-lg bg-surface p-4 shadow-card">
        <div className="col-span-2 h-44">
          <BidonMotif budget={week.budget} done={week.done} projected={projected} />
        </div>
        <div className="col-span-3 flex flex-col gap-3">
          <p className="flex flex-col">
            <span className="tnum font-display text-hero text-ink" data-testid="hero">
              {week.done}
            </span>
            <span className="text-caption text-muted">
              van <span className="tnum">~{week.budget}</span> trainingspunten
            </span>
          </p>
          <StatusLine status={status} selected={selected} />
          <p className="text-body text-ink">{selected.effect}</p>
        </div>
      </section>
    );
  }
  return (
    <section aria-label="Je week" className="overflow-hidden rounded-md border-4 border-ink bg-surface">
      <div className="flex items-center justify-between bg-sig px-4 py-2 text-on-sig">
        <span className="font-display text-title">Week 48</span>
        <span className="text-label">{week.busy ? "drukke week" : "nog 2 dagen"}</span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <Hero week={week} />
        <SignMeter budget={week.budget} done={week.done} projected={projected} />
        <StatusLine status={status} selected={selected} />
        <p className="text-body text-ink">{selected.effect}</p>
      </div>
    </section>
  );
}

function OptionCard({ dir, option, selected, onSelect }: { dir: DirKey; option: Option; selected: boolean; onSelect: () => void }) {
  const label = `${option.title}, ${option.kind.toLowerCase()}, ${option.zoneLabel}, ${option.minutes ? `${option.minutes} minuten` : "geen training"}. ${option.effect}`;
  const shape =
    dir === "a"
      ? `rounded-md shadow-card border-2 ${selected ? "border-sig bg-sig-soft" : "border-transparent bg-surface"}`
      : dir === "b"
        ? `rounded-lg border-2 ${selected ? "border-sig bg-sig-soft" : "border-line bg-surface"}`
        : `rounded-sm border-2 border-ink ${selected ? "bg-sig-soft" : "bg-surface"}`;
  return (
    <button type="button" role="radio" aria-checked={selected} aria-label={label} tabIndex={selected ? 0 : -1} data-option={option.id} onClick={onSelect} className={`motion-tap press flex w-full items-stretch gap-3 overflow-hidden text-left ${shape}`}>
      {dir === "c" && <span aria-hidden className={`w-3 shrink-0 ${ZONE_BG[option.zone]}`} />}
      <span className={`flex flex-1 items-start gap-3 py-3 ${dir === "c" ? "pr-3" : "px-3"}`}>
        {dir !== "c" && (
          <span aria-hidden className={`flex size-11 shrink-0 items-center justify-center text-body ${dir === "a" ? "rounded-pill" : "rounded-md"} ${ZONE_BG[option.zone]}`}>
            {option.emoji}
          </span>
        )}
        <span className="flex flex-1 flex-col gap-1">
          <span className="flex items-center gap-2 text-caption text-muted">
            {dir === "c" && <span aria-hidden>{option.emoji}</span>}
            <span>{option.kind}</span>
            <span aria-hidden className={`rounded-pill px-2 ${ZONE_BG[option.zone]}`}>{option.zoneLabel}</span>
          </span>
          <span className="flex items-baseline justify-between gap-2">
            <span className={`text-ink ${dir === "c" ? "font-display text-title" : "text-body font-bold"}`}>{option.title}</span>
            <span className="tnum shrink-0 text-label text-ink">{option.minutes ? `${option.minutes} min` : "rust"}</span>
          </span>
          {option.note && <span className="text-caption text-muted">{option.note}</span>}
        </span>
      </span>
    </button>
  );
}
