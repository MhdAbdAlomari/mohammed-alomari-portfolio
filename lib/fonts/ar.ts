import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";

// The same families as English (see en.ts), with the Arabic letters preloaded.
const display = Alexandria({ variable: "--font-alexandria", subsets: ["arabic"], display: "swap" });
const body = IBM_Plex_Sans_Arabic({ variable: "--font-body", subsets: ["arabic"], weight: ["400", "500", "600"], display: "swap" });

export const fonts = `${display.variable} ${body.variable}`;
