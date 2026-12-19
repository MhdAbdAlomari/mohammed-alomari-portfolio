"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { Screenshot } from "@/components/data";
import { container, fadeUp, viewportOnce } from "@/components/motion";
import { useUiSound } from "@/components/audio/SoundProvider";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { l } from "@/lib/i18n";
import { PhoneFrame } from "./PhoneFrame";
import { Lightbox } from "./Lightbox";
import { clsx } from "./clsx";

/** Columns on wide screens, chosen so the last row is never a single phone. */
const columns: Record<number, string> = { 3: "lg:grid-cols-3", 5: "sm:grid-cols-3 lg:grid-cols-5", 6: "sm:grid-cols-3", 7: "sm:grid-cols-3 lg:grid-cols-4" };

export function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const { play } = useUiSound();
  const { locale } = useLocale();

  if (!screenshots.length) return null;

  return (
    <>
      <motion.div
        variants={container(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className={clsx("grid grid-cols-2 gap-x-5 gap-y-10", columns[screenshots.length] ?? "lg:grid-cols-4")}
      >
        {screenshots.map((s, i) => {
          const title = l(s.title, locale);
          return (
            <motion.button
              key={s.src}
              type="button"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={() => {
                play("click");
                setIndex(i);
              }}
              onMouseEnter={() => play("hover")}
              aria-label={title}
              className="flex flex-col items-center rounded-3xl text-center"
            >
              <PhoneFrame src={s.src} alt={l(s.alt, locale)} sizes="210px" className="w-full max-w-[210px]" />
              <div className="mt-4">
                <div className="font-medium">{title}</div>
                <div className="mt-1 text-sm text-muted">{l(s.caption, locale)}</div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      <Lightbox
        images={screenshots}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}
