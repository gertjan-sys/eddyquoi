"use client";

import { PlanScreen, Shell } from "../shared";

export function Vandaag() {
  return <Shell dir="zacht" active="vandaag">{null}</Shell>;
}
export function Week() {
  return <Shell dir="zacht" active="week">{null}</Shell>;
}
export function Voortgang() {
  return <Shell dir="zacht" active="voortgang">{null}</Shell>;
}
export function Plan() {
  return <PlanScreen dir="zacht" navClass="" />;
}
