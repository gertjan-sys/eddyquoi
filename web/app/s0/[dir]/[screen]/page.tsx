import { notFound } from "next/navigation";
import * as clubmakker from "../../clubmakker/ui";
import * as blauwUur from "../../blauw-uur/ui";
import * as kalender from "../../kalender/ui";
import * as zacht from "../../zacht/ui";

const PAGES = {
  clubmakker: { vandaag: clubmakker.Vandaag, week: clubmakker.Week, voortgang: clubmakker.Voortgang, plan: clubmakker.Plan },
  "blauw-uur": { vandaag: blauwUur.Vandaag, week: blauwUur.Week, voortgang: blauwUur.Voortgang, plan: blauwUur.Plan },
  kalender: { vandaag: kalender.Vandaag, week: kalender.Week, voortgang: kalender.Voortgang, plan: kalender.Plan },
  zacht: { vandaag: zacht.Vandaag, week: zacht.Week, voortgang: zacht.Voortgang, plan: zacht.Plan },
} as const;

export function generateStaticParams() {
  return Object.entries(PAGES).flatMap(([dir, screens]) => Object.keys(screens).map((screen) => ({ dir, screen })));
}

export default async function Page({ params }: { params: Promise<{ dir: string; screen: string }> }) {
  const { dir, screen } = await params;
  const screens = PAGES[dir as keyof typeof PAGES] as Record<string, React.ComponentType> | undefined;
  const C = screens?.[screen];
  if (!C) notFound();
  return <C />;
}
