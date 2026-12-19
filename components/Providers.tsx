"use client";

import { MotionConfig } from "framer-motion";
import type { Locale } from "@/lib/i18n";
import { LocaleProvider } from "./i18n/LocaleProvider";
import { SoundProvider } from "./audio/SoundProvider";
import { Intro } from "./Intro";

export function Providers({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LocaleProvider locale={locale}>
      <MotionConfig reducedMotion="user">
        <SoundProvider>
          <Intro />
          {children}
        </SoundProvider>
      </MotionConfig>
    </LocaleProvider>
  );
}
