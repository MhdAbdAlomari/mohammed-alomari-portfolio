"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { getProject, projects, type Block as BlockData } from "./data";
import { useLocale } from "./i18n/LocaleProvider";
import { buttonBase } from "./ui/Button";
import { clsx } from "./ui/clsx";
import { Figure } from "./ui/Figure";
import { OrderFlow } from "./ui/OrderFlow";
import { PhoneFrame } from "./ui/PhoneFrame";
import { ScreenshotGallery } from "./ui/ScreenshotGallery";
import { StoreLinks } from "./ui/StoreLinks";
import { Tag } from "./ui/Tag";
import { l } from "@/lib/i18n";

const wrap = "mx-auto w-full max-w-6xl";
const heading = "text-balance text-2xl font-semibold tracking-tight sm:text-3xl";

export function CaseStudyLayout({ slug }: { slug: string }) {
  const project = getProject(slug);
  const { t, locale, to } = useLocale();
  if (!project) return null;

  const cs = project.caseStudy;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="relative isolate flex flex-col gap-20 overflow-x-clip px-5 pb-24 pt-24 sm:gap-24 sm:px-8 sm:pt-28 lg:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] opacity-50"
        style={{ background: `radial-gradient(70% 80% at 72% 0%, ${project.glow}, transparent 72%)` }}
      />

      <header className={wrap}>
        <Link href={to("/#projects")} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-text">
          <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden />
          {t.caseStudy.back}
        </Link>

        <div className={clsx("mt-6 grid items-center gap-12", project.cover && "lg:grid-cols-[1.35fr_1fr]")}>
          <div>
            {project.logo && (
              <ViewTransition name={`icon-${slug}`} share="morph">
                <Image src={project.logo} alt="" width={72} height={72} className="mb-6 size-[72px] rounded-[20px]" />
              </ViewTransition>
            )}
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {l(project.title, locale)}
            </h1>
            <p className="mt-3 text-muted">{l(project.tagline, locale)}</p>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{l(project.description, locale)}</p>
            <p className="mt-6 text-sm text-muted">{l(project.role, locale)}</p>
            <p className="mt-1 text-sm text-muted">{l(project.year, locale)}</p>
            {project.links.length > 0 && (
              <div className="mt-8">
                <StoreLinks project={project} />
              </div>
            )}
          </div>
          {project.cover && (
            <div className="flex justify-center">
              <ViewTransition name={`screen-${slug}`} share="morph">
                <PhoneFrame src={project.cover.src} alt={l(project.cover.alt, locale)} eager className="w-[230px] sm:w-[260px]" />
              </ViewTransition>
            </div>
          )}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8 lg:grid-cols-4">
          {cs.results.map((r) => (
            <Figure key={r.label.en} metric={r} locale={locale} size="lg" />
          ))}
        </dl>
      </header>

      <div className={clsx(wrap, "grid gap-x-14 gap-y-12 lg:grid-cols-2")}>
        <Text title={t.caseStudy.overview} body={l(cs.overview, locale)} wide />
        <Text title={t.caseStudy.challenge} body={l(cs.problem, locale)} />
        <Text title={t.caseStudy.solution} body={l(cs.solution, locale)} />
      </div>

      <section className={wrap}>
        {cs.screenshots.length > 0 ? (
          <>
            <h2 className={heading}>{t.caseStudy.screenshots}</h2>
            <p className="mt-3 text-muted">{t.caseStudy.screenshotsHint}</p>
            <div className="mt-10">
              <ScreenshotGallery screenshots={cs.screenshots} />
            </div>
          </>
        ) : (
          <>
            <h2 className={heading}>{t.caseStudy.internalTitle}</h2>
            <p className="mt-3 text-muted">{t.caseStudy.internalBody}</p>
            <div className="mt-8 rounded-3xl bg-card px-4 py-10 sm:px-8">
              <OrderFlow project={project} />
            </div>
          </>
        )}
      </section>

      <Blocks title={t.caseStudy.features} items={cs.keyFeatures} />
      <Blocks title={t.caseStudy.architecture} items={cs.architecture}>
        <h3 className="mt-12 text-lg font-semibold">{t.caseStudy.stack}</h3>
        <div className="mt-4 flex flex-wrap gap-2" dir="ltr">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </Blocks>

      <section className={wrap}>
        <h2 className={heading}>{t.caseStudy.lessons}</h2>
        <ul className="mt-8 flex max-w-3xl flex-col gap-6">
          {cs.lessonsLearned.map((lesson) => (
            <li key={lesson.en} className="border-s-2 ps-5 text-pretty text-lg leading-relaxed" style={{ borderColor: project.glow }}>
              {l(lesson, locale)}
            </li>
          ))}
        </ul>
      </section>

      <footer className={clsx(wrap, "flex flex-col gap-8 border-t border-white/10 pt-12 sm:flex-row sm:items-end sm:justify-between")}>
        <div>
          <h2 className={heading}>{t.caseStudy.cta.title}</h2>
          <p className="mt-3 text-muted">{t.caseStudy.cta.subtitle}</p>
          <Link href={to("/#contact")} className={clsx(buttonBase, "mt-6 bg-primary text-white hover:bg-primary-strong")}>
            {t.caseStudy.cta.button}
          </Link>
        </div>
        <Link href={to(`/projects/${next.slug}`)} className="group sm:text-end">
          <span className="block text-sm text-muted-soft">{t.caseStudy.next}</span>
          <span className="mt-1 block font-display text-xl font-semibold underline-offset-4 group-hover:underline">{l(next.title, locale)}</span>
        </Link>
      </footer>
    </article>
  );
}

function Text({ title, body, wide = false }: { title: string; body: string; wide?: boolean }) {
  return (
    <section className={wide ? "max-w-3xl lg:col-span-2" : undefined}>
      <h2 className={heading}>{title}</h2>
      <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg sm:leading-relaxed">{body}</p>
    </section>
  );
}

function Blocks({ title, items, children }: { title: string; items: BlockData[]; children?: React.ReactNode }) {
  const { locale } = useLocale();
  return (
    <section className={wrap}>
      <h2 className={heading}>{title}</h2>
      <div className="mt-8 grid gap-x-14 gap-y-9 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title.en}>
            <h3 className="text-lg font-semibold tracking-tight">{l(item.title, locale)}</h3>
            <p className="mt-2 text-pretty leading-relaxed text-muted">{l(item.body, locale)}</p>
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}
