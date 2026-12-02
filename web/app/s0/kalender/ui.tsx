"use client";

import { PlanScreen, Shell } from "../shared";

export function Vandaag() {
  return <Shell dir="kalender" active="vandaag">{null}</Shell>;
}
export function Week() {
  return <Shell dir="kalender" active="week">{null}</Shell>;
}
export function Voortgang() {
  return <Shell dir="kalender" active="voortgang">{null}</Shell>;
}
export function Plan() {
  return <PlanScreen dir="kalender" navClass="" />;
}
