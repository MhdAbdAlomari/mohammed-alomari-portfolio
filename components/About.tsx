"use client";

import Image from "next/image";
import { useLocale } from "./i18n/LocaleProvider";
import { Section } from "./ui/Section";

export function About() {
  const { t } = useLocale();
  return (
    <Section id="about" title={t.about.title}>
      <div className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
        <div className="flex flex-col gap-8 sm:flex-row lg:flex-col">
          <Image
            src="/images/mohammed-alomari.jpg"
            alt={t.about.photoAlt}
            width={640}
            height={640}
            sizes="(min-width: 1024px) 304px, (min-width: 640px) 260px, 90vw"
            className="aspect-square w-full rounded-3xl object-cover sm:w-64 lg:w-full"
          />
          <dl className="flex flex-col gap-5">
            {t.about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold text-accent">{fact.label}</dt>
                {fact.lines.map((line) => (
                  <dd key={line} className="mt-1 text-sm leading-relaxed text-muted">
                    <bdi>{line}</bdi>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{t.about.subtitle}</p>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {t.about.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-lg font-semibold tracking-tight">{pillar.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
