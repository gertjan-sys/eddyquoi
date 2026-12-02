"use client";

import { PlanScreen, Shell } from "../shared";

export function Vandaag() {
  return <Shell dir="blauw-uur" active="vandaag">{null}</Shell>;
}
export function Week() {
  return <Shell dir="blauw-uur" active="week">{null}</Shell>;
}
export function Voortgang() {
  return <Shell dir="blauw-uur" active="voortgang">{null}</Shell>;
}
export function Plan() {
  return <PlanScreen dir="blauw-uur" navClass="bu-nav" />;
}
