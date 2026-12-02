import Link from "next/link";

const DIRS = [
  { key: "clubmakker", name: "A · Clubmakker", pitch: "Warm papier, een zware letter en signaaloranje. De weekdoel-balk klikt vast als je je duur kiest." },
  { key: "blauw-uur", name: "B · Blauw uur", pitch: "Schemerblauw met één witte lijn. Sleep het einde van de lijn, of tik −/+: de lijn rekt mee." },
  { key: "kalender", name: "C · Kalender", pitch: "Tijd als raster: één teken per dag tot je doel, en je training als blok in je avond." },
  { key: "zacht", name: "D · Zacht", pitch: "Zachte suggesties, rust telt als keuze, en een pad dat toont of je goed zit." },
] as const;

export default function Overview() {
  return (
    <div data-dir="clubmakker" data-theme="auto" className="min-h-dvh bg-canvas text-ink">
      <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-8">
        <header>
          <h1 className="t-title">Eddy, concepten ronde 4</h1>
          <p className="mt-2 t-body">Dezelfde schermen en dezelfde data, vier concepten. Open ze op je gsm. Bovenaan elk scherm wissel je tussen licht en donker.</p>
        </header>
        {DIRS.map((d) => (
          <section key={d.key} data-dir={d.key} data-theme="auto" className="flex flex-col gap-2 bg-canvas p-4 text-ink">
            <h2 className="t-title">{d.name}</h2>
            <p className="t-body">{d.pitch}</p>
            <ul className="flex flex-col t-label">
              {[
                { href: `/s0/${d.key}/vandaag`, label: "Vandaag, 60 min" },
                { href: `/s0/${d.key}/vandaag?min=30`, label: "Vandaag, 30 min" },
                { href: `/s0/${d.key}/week`, label: "Week" },
                { href: `/s0/${d.key}/voortgang`, label: "Voortgang" },
                { href: `/s0/${d.key}/plan`, label: "Plan aanpassen" },
              ].map((l) => (
                <li key={l.href}>
                  <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}
