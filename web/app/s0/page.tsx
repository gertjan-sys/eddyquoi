import Link from "next/link";

const DIRS = [
  {
    key: "clubmakker",
    name: "1 Clubmakker",
    pitch: "Warm papier, een zware letter en signaaloranje. De weekdoel-balk is de handtekening.",
    extra: { href: "/s0/clubmakker/palet", label: "Palet: B-origineel naast bijgestuurd" },
  },
  { key: "rugnummer", name: "2 Rugnummer", pitch: "Zwart op tyvek, één reusachtig getal. Het getal is de bediening: veeg om je minuten te kiezen." },
  { key: "blauw-uur", name: "3 Blauw uur", pitch: "Schemerblauw met één witte lijn: je training, je week en je seizoen. Sleep het einde van de lijn." },
] as const;

export default function Overview() {
  return (
    <div data-dir="clubmakker" data-theme="auto" className="min-h-dvh bg-canvas text-ink">
      <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-8">
        <header>
          <h1 className="t-title">Eddy, stijlrichtingen ronde 3</h1>
          <p className="mt-2 t-body">Dezelfde schermen en dezelfde data, drie stijlen. Open ze op je gsm. Bovenaan elk scherm wissel je tussen licht en donker.</p>
        </header>
        {DIRS.map((d) => (
          <section key={d.key} data-dir={d.key} data-theme="auto" className="flex flex-col gap-2 bg-canvas p-4 text-ink">
            <h2 className="t-title">{d.name}</h2>
            <p className="t-body">{d.pitch}</p>
            <ul className="flex flex-col t-label">
              {[
                { href: `/s0/${d.key}/vandaag`, label: "Vandaag, 60 min" },
                { href: `/s0/${d.key}/vandaag?min=30`, label: "Vandaag, slider op 30 min" },
                { href: `/s0/${d.key}/week`, label: "Week" },
                { href: `/s0/${d.key}/voortgang`, label: "Voortgang" },
                ...("extra" in d ? [d.extra] : []),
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
