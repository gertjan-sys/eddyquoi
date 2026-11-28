"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { BAND } from "../model";

// Scale of every motif: 0 to 130% of the week budget, so "boven de band" stays visible.
const MAX = 1.3;
const pct = (points: number, budget: number) => Math.min(points / budget, MAX) * 100;

type MotifProps = { budget: number; done: number; projected: number };

/* A · Het pad: the week as a winding road; the verges (bermen) mark the band 80–120%. */
export function PathMotif({ budget, done, projected }: MotifProps) {
  const ref = useRef<SVGPathElement>(null);
  const [pts, setPts] = useState<{ dot: DOMPoint; flag: DOMPoint } | null>(null);
  const d = "M14 58 C 64 58 78 22 146 24 S 236 62 306 30";
  const doneP = pct(done, budget);
  const projP = pct(projected, budget);

  useLayoutEffect(() => {
    const p = ref.current;
    if (!p) return;
    const L = p.getTotalLength();
    setPts({ dot: p.getPointAtLength((L * doneP) / 130), flag: p.getPointAtLength((L * 100) / 130) });
  }, [doneP]);

  return (
    <svg viewBox="0 0 320 78" className="w-full" role="img" aria-label={`Je weekweg: ${done} van ${budget} trainingspunten. Tussen de bermen is binnen de band.`}>
      <path d={d} pathLength={130} fill="none" stroke="var(--t-color-text-muted)" strokeWidth={38} strokeDasharray={`0 ${BAND.low * 100} ${(BAND.high - BAND.low) * 100} 300`} />
      <path d={d} pathLength={130} fill="none" stroke="var(--t-color-signature-soft)" strokeWidth={34} strokeDasharray={`0 ${BAND.low * 100} ${(BAND.high - BAND.low) * 100} 300`} />
      <path ref={ref} d={d} pathLength={130} fill="none" stroke="var(--t-color-track)" strokeWidth={14} strokeLinecap="round" />
      <path d={d} pathLength={130} fill="none" stroke="var(--t-color-signature)" strokeOpacity={0.4} strokeWidth={14} strokeLinecap="round" strokeDasharray={`${projP} 300`} className="motion-signature" data-testid="motif-projected" />
      <path d={d} pathLength={130} fill="none" stroke="var(--t-color-signature)" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${doneP} 300`} />
      {pts && (
        <>
          <g transform={`translate(${pts.flag.x} ${pts.flag.y})`} aria-hidden>
            <line x1={0} y1={0} x2={0} y2={-26} stroke="var(--t-color-text)" strokeWidth={2} />
            <path d="M0 -26 L14 -21 L0 -16 Z" fill="var(--t-color-text)" />
          </g>
          <circle cx={pts.dot.x} cy={pts.dot.y} r={9} fill="var(--t-color-surface)" stroke="var(--t-color-text)" strokeWidth={3} aria-hidden />
        </>
      )}
    </svg>
  );
}

/* B · De bidon: the week budget as a bottle that fills; the stripes mark the band 80–120%. */
export function BidonMotif({ budget, done, projected }: MotifProps) {
  const H = 160; // inner height of the bottle body in viewBox units
  const top = 40;
  const level = (p: number) => H - (pct(p, budget) / 130) * H;
  const lowY = top + H - (BAND.low / MAX) * H;
  const highY = top + H - (BAND.high / MAX) * H;
  return (
    <svg viewBox="0 0 150 214" className="h-full w-full" role="img" aria-label={`Je bidon: ${done} van ${budget} trainingspunten. Tussen de streepjes is binnen de band.`}>
      <defs>
        <clipPath id="bidon-body">
          <rect x={14} y={top} width={100} height={H} rx={28} />
        </clipPath>
      </defs>
      <rect x={46} y={4} width={36} height={14} rx={5} fill="var(--t-color-text)" />
      <rect x={38} y={16} width={52} height={22} rx={8} fill="var(--t-color-text)" />
      <rect x={14} y={top} width={100} height={H} rx={28} fill="var(--t-color-track)" />
      <g clipPath="url(#bidon-body)">
        <g className="motion-signature" style={{ transform: `translateY(${level(projected)}px)` }} data-testid="motif-projected">
          <rect x={0} y={top} width={130} height={H + 20} fill="var(--t-color-signature)" opacity={0.4} />
        </g>
        <g style={{ transform: `translateY(${level(done)}px)` }}>
          <path d={`M0 ${top + 6} Q 32 ${top - 2} 64 ${top + 6} T 130 ${top + 6} V ${top + H + 20} H 0 Z`} fill="var(--t-color-signature)" />
        </g>
      </g>
      {/* the band: two stripes and a bracket */}
      <g aria-hidden stroke="var(--t-color-text)" strokeWidth={3} strokeLinecap="round">
        <line x1={96} y1={lowY} x2={112} y2={lowY} />
        <line x1={96} y1={highY} x2={112} y2={highY} />
        <path d={`M124 ${highY} H130 V${lowY} H124`} fill="none" strokeWidth={2} />
      </g>
      {/* Eddy's face: the one figure moment on this screen */}
      <g aria-hidden>
        <circle cx={50} cy={92} r={6} fill="var(--t-color-text)" />
        <circle cx={78} cy={92} r={6} fill="var(--t-color-text)" />
        <circle cx={52} cy={90} r={2} fill="var(--t-color-surface)" />
        <circle cx={80} cy={90} r={2} fill="var(--t-color-surface)" />
        <path d="M52 108 Q 64 118 76 108" fill="none" stroke="var(--t-color-text)" strokeWidth={4} strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* C · Het wegbord: a meter with the band as a marked zone and a needle that clicks into place. */
export function SignMeter({ budget, done, projected }: MotifProps) {
  const W = 300;
  const x = (p: number) => 10 + (pct(p, budget) / 130) * (W - 20);
  const ticks = Array.from({ length: 14 }, (_, i) => i * 10);
  return (
    <svg viewBox={`0 0 ${W} 58`} className="w-full" role="img" aria-label={`Weekmeter: ${done} van ${budget} trainingspunten. De gemarkeerde zone is binnen de band.`}>
      <rect x={10} y={22} width={W - 20} height={16} fill="var(--t-color-track)" />
      <rect x={x(budget * BAND.low)} y={20} width={x(budget * BAND.high) - x(budget * BAND.low)} height={20} fill="var(--t-color-signature-soft)" stroke="var(--t-color-text-muted)" strokeWidth={2} />
      <rect x={10} y={22} width={x(done) - 10} height={16} fill="var(--t-color-text)" />
      {ticks.map((t) => (
        <line key={t} x1={10 + (t / 130) * (W - 20)} x2={10 + (t / 130) * (W - 20)} y1={40} y2={t % 50 === 0 ? 50 : 45} stroke="var(--t-color-text)" strokeWidth={t === 100 ? 3 : 1.5} />
      ))}
      <g className="motion-signature" style={{ transform: `translateX(${x(projected)}px)` }} data-testid="motif-projected">
        <path d="M-8 4 H8 L0 18 Z" fill="var(--t-color-signature)" />
        <rect x={-1.5} y={16} width={3} height={24} fill="var(--t-color-signature)" />
      </g>
    </svg>
  );
}
