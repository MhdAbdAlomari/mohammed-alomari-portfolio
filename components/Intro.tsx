"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocale } from "./i18n/LocaleProvider";

const STORAGE_KEY = "intro-seen";
const SHOW_MS = 1300;

/** A short opening, once per visit. */
export function Intro() {
  const [show, setShow] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.sessionStorage.getItem(STORAGE_KEY)) return;
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    const open = window.requestAnimationFrame(() => setShow(true));
    const close = window.setTimeout(() => setShow(false), SHOW_MS);
    return () => {
      window.cancelAnimationFrame(open);
      window.clearTimeout(close);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-bg px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            {t.hero.nameLine1} {t.hero.nameLine2}
          </motion.p>
          <p className="text-muted">{t.intro.tagline}</p>
          <button
            type="button"
            onClick={() => setShow(false)}
            className="absolute bottom-8 end-8 min-h-11 rounded-full border border-white/20 px-5 text-sm text-muted hover:text-text"
          >
            {t.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
