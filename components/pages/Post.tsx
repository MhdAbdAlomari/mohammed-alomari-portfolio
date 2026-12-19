"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { PostMeta } from "@/lib/cms";
import { l } from "@/lib/i18n";

export function Post({ meta, children }: { meta: PostMeta; children: React.ReactNode }) {
  const { t, locale, to } = useLocale();
  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
      <Link href={to("/blog")} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-text">
        <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden />
        {t.blog.allArticles}
      </Link>
      <header className="mt-6">
        <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{l(meta.title, locale)}</h1>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{l(meta.excerpt, locale)}</p>
        <p className="mt-5 flex gap-5 text-sm text-muted-soft">
          <time dateTime={meta.date}>
            {new Date(meta.date).toLocaleDateString(locale === "ar" ? "ar-SY-u-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
          </time>
          <span>{l(meta.readingTime, locale)}</span>
        </p>
      </header>
      <div className="mt-12">{children}</div>
    </article>
  );
}
