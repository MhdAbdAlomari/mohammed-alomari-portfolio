"use client";

import { useLocale } from "../i18n/LocaleProvider";
import type { Project } from "../data";
import { l } from "@/lib/i18n";

/** The stages an order passes through. Stands in for screenshots of internal apps. */
export function OrderFlow({ project }: { project: Project }) {
  const { locale } = useLocale();
  if (!project.flow) return null;
  return (
    <ol className="grid" style={{ gridTemplateColumns: `repeat(${project.flow.length}, minmax(0, 1fr))` }}>
      {project.flow.map((step, i) => {
        const last = i === project.flow!.length - 1;
        return (
          <li key={l(step, "en")} className="relative flex flex-col items-center gap-3 text-center">
            {!last && <span aria-hidden className="absolute start-1/2 top-[9px] h-0.5 w-full" style={{ background: project.glow }} />}
            <span
              aria-hidden
              className="relative size-5 rounded-full border-2"
              style={{ borderColor: project.glow, background: last ? project.glow : "var(--color-card)" }}
            />
            <span className="px-1 text-xs font-medium leading-snug text-text sm:text-sm">{l(step, locale)}</span>
          </li>
        );
      })}
    </ol>
  );
}
