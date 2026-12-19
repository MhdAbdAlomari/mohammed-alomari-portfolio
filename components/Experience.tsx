"use client";

import Image from "next/image";
import Link from "next/link";
import { experiences } from "./experience-data";
import { useLocale } from "./i18n/LocaleProvider";
import { Section } from "./ui/Section";
import { l } from "@/lib/i18n";

export function Experience() {
  const { t, locale, to } = useLocale();
  return (
    <Section id="experience" title={t.experience.title} subtitle={t.experience.subtitle}>
      <ol className="border-t border-white/10">
        {experiences.map((job) => (
          <li key={job.company.en} className="grid gap-x-12 gap-y-6 border-b border-white/10 py-9 lg:grid-cols-[19rem_1fr] lg:py-11">
            <div>
              {job.logos.length > 0 && (
                <div className="mb-4 flex gap-2">
                  {job.logos.map((src) => (
                    <Image key={src} src={src} alt="" width={44} height={44} className="size-11 rounded-xl" />
                  ))}
                </div>
              )}
              <h3 className="text-xl font-semibold tracking-tight">{l(job.company, locale)}</h3>
              <p className="mt-2 text-sm text-text">{l(job.period, locale)}</p>
              {job.kind && <p className="mt-1 text-sm text-muted">{l(job.kind, locale)}</p>}
              {job.location && <p className="mt-1 text-sm text-muted">{l(job.location, locale)}</p>}
            </div>

            <div className="flex flex-col gap-8">
              {job.roles.map((role) => (
                <div key={role.title.en + role.period.en}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4 className="font-display text-base font-semibold sm:text-lg">{l(role.title, locale)}</h4>
                    {job.roles.length > 1 && <p className="text-sm text-muted-soft">{l(role.period, locale)}</p>}
                  </div>
                  <ul className="mt-3 flex max-w-2xl flex-col gap-2">
                    {role.points.map((point) => (
                      <li key={point.en} className="text-pretty leading-relaxed text-muted">
                        {l(point, locale)}
                      </li>
                    ))}
                  </ul>
                  {role.project && (
                    <Link
                      href={to(`/projects/${role.project}`)}
                      className="mt-3 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
                    >
                      {t.experience.seeProject}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
