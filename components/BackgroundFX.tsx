import { AMBIENT_ID } from "@/lib/ambient-id";

/** One light over the page. It takes the colour of the app in view (see lib/ambient.ts). */
export function BackgroundFX() {
  return <div id={AMBIENT_ID} aria-hidden className="ambient-light pointer-events-none fixed inset-0 -z-10" />;
}
