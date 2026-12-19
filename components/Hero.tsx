"use client";

import { ArrowDown, Download, MapPin } from "lucide-react";
import { AppStage } from "./AppStage";
import { heroStats } from "./data";
import { useLocale } from "./i18n/LocaleProvider";
import { useUiSound } from "./audio/SoundProvider";
import { Button } from "./ui/Button";
import { Figure } from "./ui/Figure";
import { CV_PATH } from "@/lib/site";

export function Hero() {
  const { t, locale } = useLocale();
  const { play } = useUiSound();
  const click = () => play("click");

  return (
    <section id="top" className="relative isolate overflow-x-clip px-5 pt-24 sm:px-8 sm:pt-28 lg:px-10">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-x-10 gap-y-14 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <h1 className="text-[2.35rem] font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            {t.hero.nameLine1}
            <br />
            {t.hero.nameLine2}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">{t.hero.subtitle}</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <MapPin size={16} className="shrink-0 text-accent" aria-hidden />
            {t.hero.availability}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" onClick={click}>
              {t.hero.cta.projects}
              <ArrowDown size={16} aria-hidden />
            </Button>
            <Button href={CV_PATH} variant="secondary" download onClick={click}>
              <Download size={16} aria-hidden />
              {t.hero.cta.cv}
            </Button>
            <Button href="#contact" variant="ghost" onClick={click} className="max-sm:hidden">
              {t.hero.cta.contact}
            </Button>
          </div>
        </div>

        <AppStage />
      </div>

      <dl className="mx-auto mt-14 grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-9 border-t border-white/10 pt-9 lg:mt-16 lg:grid-cols-4">
        {heroStats.map((stat) => (
          <Figure key={stat.label.en} metric={stat} locale={locale} size="lg" />
        ))}
      </dl>
    </section>
  );
}
