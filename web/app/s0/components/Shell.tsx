"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { DirKey } from "../directions";

type Theme = "auto" | "light" | "dark";
const NEXT: Record<Theme, Theme> = { auto: "light", light: "dark", dark: "auto" };
const LABEL: Record<Theme, string> = { auto: "Thema: systeem", light: "Thema: licht", dark: "Thema: donker" };

export function Shell({ dir, active, children }: { dir: DirKey; active: "vandaag" | "analyse"; children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("auto");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("theme");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem("eddy-s0-theme");
    } catch {}
    const t = fromUrl ?? stored;
    if (t === "light" || t === "dark" || t === "auto") setTheme(t);
  }, []);

  const cycle = () => {
    const t = NEXT[theme];
    setTheme(t);
    try {
      window.localStorage.setItem("eddy-s0-theme", t);
    } catch {}
  };

  return (
    <div data-dir={dir} data-theme={theme} className="min-h-dvh">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col">
        <div className="flex items-center justify-between px-4 pt-1 text-caption text-muted">
          <Link href="/s0" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Alle richtingen
          </Link>
          <button type="button" onClick={cycle} className="min-h-11 rounded-pill px-3 underline underline-offset-4" aria-label={`${LABEL[theme]}. Tik om te wisselen.`}>
            {LABEL[theme]}
          </button>
        </div>
        <main className="flex-1 px-4 pb-20">{children}</main>
        <BottomNav dir={dir} active={active} />
      </div>
    </div>
  );
}

function BottomNav({ dir, active }: { dir: DirKey; active: "vandaag" | "analyse" }) {
  const items = [
    { key: "vandaag", label: "Vandaag", href: `/s0/${dir}/vandaag` },
    { key: "week", label: "Week" },
    { key: "doel", label: "Doel" },
    { key: "analyse", label: "Analyse", href: `/s0/${dir}/score` },
  ];
  return (
    <nav aria-label="Hoofdmenu" className="fixed inset-x-0 bottom-0 border-t border-line bg-surface">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {items.map((it) => {
          const on = it.key === active;
          const inner = (
            <span className="flex min-h-16 flex-col items-center justify-center gap-1 text-label">
              <span aria-hidden className={`h-1 w-8 rounded-pill ${on ? "bg-sig" : "bg-transparent"}`} />
              <span className={on ? "text-ink" : "text-muted"}>{it.label}</span>
            </span>
          );
          return (
            <li key={it.key}>
              {it.href ? (
                <Link href={it.href} aria-current={on ? "page" : undefined} className="block">
                  {inner}
                </Link>
              ) : (
                <span className="block">
                  {inner}
                  <span className="sr-only">(binnenkort)</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
