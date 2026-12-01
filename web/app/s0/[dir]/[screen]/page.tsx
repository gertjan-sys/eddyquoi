import { notFound } from "next/navigation";
import * as clubmakker from "../../clubmakker/ui";
import * as rugnummer from "../../rugnummer/ui";
import * as blauwUur from "../../blauw-uur/ui";

const PAGES = {
  clubmakker: { vandaag: clubmakker.Vandaag, week: clubmakker.Week, voortgang: clubmakker.Voortgang, palet: clubmakker.Palet },
  rugnummer: { vandaag: rugnummer.Vandaag, week: rugnummer.Week, voortgang: rugnummer.Voortgang },
  "blauw-uur": { vandaag: blauwUur.Vandaag, week: blauwUur.Week, voortgang: blauwUur.Voortgang },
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
