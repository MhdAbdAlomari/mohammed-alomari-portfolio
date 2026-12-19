"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, ViewTransition, type CSSProperties } from "react";
import { projects, type Project } from "./data";
import { useLocale } from "./i18n/LocaleProvider";
import { Figure } from "./ui/Figure";
import { OrderFlow } from "./ui/OrderFlow";
import { PhoneFrame } from "./ui/PhoneFrame";
import { Section, SectionHeading } from "./ui/Section";
import { StoreLinks } from "./ui/StoreLinks";
import { buttonBase } from "./ui/Button";
import { clsx } from "./ui/clsx";
import { useAmbientLight } from "@/lib/ambient";
import { l } from "@/lib/i18n";

const live = projects.filter((p) => p.live);
const internal = projects.filter((p) => !p.live && p.flow);
const others = projects.filter((p) => !p.live && !p.flow);

/** The project's own colour, rising from behind its phones. */
const litBy = (project: Project, at = "78% 100%"): CSSProperties => ({
  background: `radial-gradient(75% 110% at ${at}, color-mix(in oklab, ${project.glow} 46%, transparent), transparent 72%), var(--color-card)`,
});

export function Projects() {
  const { t } = useLocale();
  return (
    <Section id="projects" title={t.projects.title} subtitle={t.projects.subtitle}>
      <div className="flex flex-col gap-6">
        {live.map((project, i) => (
          <LiveProject key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      </div>

      <SectionHeading title={t.projects.moreTitle} subtitle={t.projects.moreSubtitle} className="mt-20 sm:mt-24" />
      <div className="grid gap-5 md:grid-cols-2">
        {internal.map((project) => (
          <InternalProject key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {others.map((project) => (
          <OtherProject key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}

function LiveProject({ project, flip }: { project: Project; flip: boolean }) {
  const { t, locale, to } = useLocale();
  const ref = useRef<HTMLElement>(null);
  useAmbientLight(ref, project.glow);
  // The light sits behind the phones, and the phones change sides with the reading direction.
  const phonesOnRight = flip === (locale === "ar");
  return (
    <article ref={ref} className="overflow-hidden rounded-[2rem]" style={litBy(project, phonesOnRight ? "78% 100%" : "22% 100%")}>
      <div className="grid items-stretch gap-x-6 lg:grid-cols-2">
        <div className={clsx("flex flex-col items-start p-7 sm:p-10 lg:py-14", flip && "lg:order-2")}>
          <div className="flex items-center gap-4">
            <ViewTransition name={`icon-${project.slug}`} share="morph">
              <Image src={project.logo!} alt="" width={56} height={56} className="size-14 rounded-2xl" />
            </ViewTransition>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{l(project.title, locale)}</h3>
              <p className="mt-1 text-sm text-muted">{l(project.tagline, locale)}</p>
            </div>
          </div>
          <p className="mt-6 max-w-lg text-pretty leading-relaxed text-muted sm:text-lg sm:leading-relaxed">{l(project.description, locale)}</p>
          <dl className="mt-8 grid w-full max-w-lg grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <Figure key={m.label.en} metric={m} locale={locale} />
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center gap-2.5">
            <Link href={to(`/projects/${project.slug}`)} className={clsx(buttonBase, "bg-text text-bg hover:bg-white")}>
              {t.projects.viewCaseStudy}
            </Link>
            <StoreLinks project={project} />
          </div>
        </div>

        <div className={clsx("relative h-[340px] sm:h-[420px] lg:h-auto lg:min-h-[520px]", flip && "lg:order-1")} aria-hidden>
          <div className="rise absolute left-1/2 top-14 -translate-x-[6%] rotate-[7deg] lg:top-28" style={{ "--rise-from": "190px" } as CSSProperties}>
            <PhoneFrame src={project.secondCover!.src} alt="" sizes="232px" className="w-[186px] sm:w-[232px]" />
          </div>
          <div className="rise absolute left-1/2 top-0 -translate-x-[84%] rotate-[-4deg] lg:top-12">
            <ViewTransition name={`screen-${project.slug}`} share="morph">
              <PhoneFrame src={project.cover!.src} alt="" sizes="256px" className="w-[204px] sm:w-[256px]" />
            </ViewTransition>
          </div>
        </div>
      </div>
    </article>
  );
}

const cardLink = "group flex h-full flex-col overflow-hidden rounded-3xl outline-offset-4";

function InternalProject({ project }: { project: Project }) {
  const { to } = useLocale();
  return (
    <Link href={to(`/projects/${project.slug}`)} className={cardLink} style={litBy(project, "50% 0%")}>
      <div className="px-5 pb-2 pt-10 sm:px-7">
        <OrderFlow project={project} />
      </div>
      <CardText project={project} />
    </Link>
  );
}

function OtherProject({ project }: { project: Project }) {
  const { locale, to } = useLocale();
  return (
    <Link href={to(`/projects/${project.slug}`)} className={cardLink} style={litBy(project, "50% 0%")}>
      <div className="flex h-64 justify-center overflow-hidden pt-9">
        <div className="h-fit transition-transform duration-500 ease-out group-hover:-translate-y-3">
          <ViewTransition name={`screen-${project.slug}`} share="morph">
            <PhoneFrame src={project.cover!.src} alt={l(project.cover!.alt, locale)} sizes="190px" className="w-[190px]" />
          </ViewTransition>
        </div>
      </div>
      <CardText project={project} />
    </Link>
  );
}

function CardText({ project }: { project: Project }) {
  const { locale } = useLocale();
  return (
    <div className="relative flex flex-1 flex-col bg-card/85 p-6 sm:p-7">
      <h3 className="text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline">{l(project.title, locale)}</h3>
      <p className="mt-1 text-sm text-muted-soft">{l(project.tagline, locale)}</p>
      <p className="mt-4 text-pretty text-[0.95rem] leading-relaxed text-muted">{l(project.description, locale)}</p>
      <p className="mt-auto pt-5 text-sm text-muted-soft">{l(project.year, locale)}</p>
    </div>
  );
}
