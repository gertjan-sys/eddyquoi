import { Atkinson_Hyperlegible, Big_Shoulders, Bricolage_Grotesque, Figtree, Fredoka, Instrument_Sans } from "next/font/google";

// Variable fonts load without a weight list: asking Google for fixed weights of a variable font
// sometimes returns extension-less /l/font URLs that break next/font at build time.
// All fonts: SIL Open Font License 1.1. Self-hosted by next/font at build time (no call to Google from the browser).
export const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
export const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
export const bigShoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-big-shoulders" });
export const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson" });

export const fontVariables = [fredoka, figtree, bricolage, instrument, bigShoulders, atkinson].map((f) => f.variable).join(" ");
