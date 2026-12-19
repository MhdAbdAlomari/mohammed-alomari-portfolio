"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import { useUiSound } from "@/components/audio/SoundProvider";
import { localeMeta } from "@/lib/i18n";
import { otherLocalePath } from "@/lib/routes";
import { useLocale } from "./LocaleProvider";

export function LanguageSwitcher() {
  const { locale } = useLocale();
  const { play } = useUiSound();
  const pathname = usePathname();
  const next = locale === "en" ? "ar" : "en";

  return (
    // A plain link: the two languages have separate documents, so this is a full page load.
    <a
      href={otherLocalePath(locale, pathname)}
      hrefLang={next}
      lang={next}
      onClick={() => play("toggle")}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <Languages size={15} aria-hidden />
      {localeMeta[next].label}
    </a>
  );
}
