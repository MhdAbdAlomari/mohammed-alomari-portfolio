"use client";

import { skillGroups } from "./experience-data";
import { useLocale } from "./i18n/LocaleProvider";
import { Section } from "./ui/Section";
import { l } from "@/lib/i18n";

export function Skills() {
  const { t, locale } = useLocale();
  return (
    <Section id="skills" title={t.skills.title} subtitle={t.skills.subtitle}>
      <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.title.en}>
              <dt className="flex items-center gap-2.5 font-display text-lg font-semibold">
                <Icon size={19} className="text-accent" aria-hidden />
                {l(group.title, locale)}
              </dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const name = typeof skill === "string" ? skill : l(skill, locale);
                    return (
                      <li key={name} className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-sm text-muted">
                        <bdi>{name}</bdi>
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
