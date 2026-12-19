import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";

// Both families cover Latin and Arabic, so the two languages share one voice.
// `subsets` only decides what is preloaded: each language preloads its own letters,
// and the browser fetches the other script if a page uses it.
const display = Alexandria({ variable: "--font-alexandria", subsets: ["latin"], display: "swap" });
const body = IBM_Plex_Sans_Arabic({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const fonts = `${display.variable} ${body.variable}`;
