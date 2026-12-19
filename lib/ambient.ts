import { useEffect, type RefObject } from "react";
import { AMBIENT_ID } from "./ambient-id";

/** Change the colour of the light over the page. Pass nothing to return to the site's own teal. */
export function setAmbient(color?: string) {
  const el = document.getElementById(AMBIENT_ID);
  if (!el) return;
  if (color) el.style.setProperty("--light", color);
  else el.style.removeProperty("--light");
}

/** Light the page in `color` while the element crosses the middle of the screen. */
export function useAmbientLight(ref: RefObject<HTMLElement | null>, color: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mine = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAmbient(color);
        else if (mine) setAmbient();
        mine = entry.isIntersecting;
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, color]);
}
