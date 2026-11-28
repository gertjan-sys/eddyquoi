import Link from "next/link";
import { DIRECTIONS, DIR_KEYS } from "./directions";

export default function Overview() {
  return (
    <div data-dir="a" data-theme="auto" className="min-h-dvh">
      <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-8">
        <header className="flex flex-col gap-2">
          <h1 className="font-display text-title text-ink">Eddy, drie richtingen</h1>
          <p className="text-body text-ink">Open ze op je gsm, naast elkaar. Elke richting heeft Vandaag (ook in een drukke week) en Score. Bovenaan wissel je tussen licht en donker.</p>
        </header>
        {DIR_KEYS.map((k) => {
          const d = DIRECTIONS[k];
          return (
            <section key={k} data-dir={k} data-theme="auto" className="flex flex-col gap-3 rounded-md border-2 border-line p-4">
              <h2 className="font-display text-title text-ink">
                {k.toUpperCase()}. {d.name}
              </h2>
              <p className="text-body text-ink">{d.pitch}</p>
              <ul className="flex flex-col gap-1 text-label">
                <li>
                  <Link className="inline-flex min-h-11 items-center text-sig underline underline-offset-4" href={`/s0/${k}/vandaag`}>
                    Vandaag
                  </Link>
                </li>
                <li>
                  <Link className="inline-flex min-h-11 items-center text-sig underline underline-offset-4" href={`/s0/${k}/vandaag?status=drukke-week`}>
                    Vandaag, drukke week
                  </Link>
                </li>
                <li>
                  <Link className="inline-flex min-h-11 items-center text-sig underline underline-offset-4" href={`/s0/${k}/score`}>
                    Score en inzichten
                  </Link>
                </li>
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
