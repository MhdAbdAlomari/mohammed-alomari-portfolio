"use client";

import { useLocale } from "./i18n/LocaleProvider";

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-muted-soft">
        <p>
          © {new Date().getFullYear()} {t.hero.nameLine1} {t.hero.nameLine2}
        </p>
        <p>{t.footer.built}</p>
      </div>
    </footer>
  );
}
