import { Archivo, DM_Mono, Figtree, Fraunces, Instrument_Sans, Sora } from "next/font/google";

// All six families: SIL Open Font License 1.1, self-hosted by next/font at build time (no call to Google from the browser).
// Variable fonts load without a weight list (all weights available). DM Mono is static: 400 and 500.
// Archivo also loads its width axis (wdth 62–125): Clubmakker uses 87.5% (SemiCondensed) for numbers.
// Fraunces loads its "SOFT" axis: Zacht sets it to 100 (rounded serifs).
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
export const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
export const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
export const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono" });
export const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--font-fraunces" });
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const fontVariables = [archivo, sora, instrumentSans, dmMono, fraunces, figtree].map((f) => f.variable).join(" ");
