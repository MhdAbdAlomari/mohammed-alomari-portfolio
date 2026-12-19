"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PostList } from "@/components/Blog";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { PostMeta } from "@/lib/cms";

export function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const { t, to } = useLocale();
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pt-28 lg:px-10">
      <Link href={to("/")} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-text">
        <ArrowLeft size={16} className="rtl:rotate-180" aria-hidden />
        {t.blog.backHome}
      </Link>
      <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{t.blog.title}</h1>
      <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{t.blog.subtitle}</p>
      <div className="mt-12">
        <PostList posts={posts} />
      </div>
    </div>
  );
}
