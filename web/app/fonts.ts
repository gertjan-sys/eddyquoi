import { Archivo, Atkinson_Hyperlegible_Next, Big_Shoulders, Sora } from "next/font/google";

// All four families: SIL Open Font License 1.1, self-hosted by next/font at build time (no call to Google from the browser).
// Variable fonts load without a weight list (all weights 100–900 available).
// Archivo also loads its width axis (wdth 62–125): Clubmakker uses 87.5% (SemiCondensed) for numbers.
// "Big Shoulders Display" is now published as "Big Shoulders" with an optical-size axis; display sizes use the display cut automatically.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
export const bigShoulders = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--font-big-shoulders" });
export const atkinsonNext = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson-next" });
export const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const fontVariables = [archivo, bigShoulders, atkinsonNext, sora].map((f) => f.variable).join(" ");
