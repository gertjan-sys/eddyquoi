import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eddy · S0 stijlrichtingen ronde 3",
  description: "Drie stijlrichtingen voor Eddy (Clubmakker, Rugnummer, Blauw uur), om naast elkaar op je gsm te bekijken.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
