import { Atkinson_Hyperlegible, Big_Shoulders, Bricolage_Grotesque, Figtree, Fredoka, Instrument_Sans } from "next/font/google";

// All fonts: SIL Open Font License 1.1. Self-hosted by next/font at build time (no call to Google from the browser).
export const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fredoka" });
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-bricolage" });
export const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
export const bigShoulders = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-big-shoulders" });
export const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson" });

export const fontVariables = [fredoka, figtree, bricolage, instrument, bigShoulders, atkinson].map((f) => f.variable).join(" ");
