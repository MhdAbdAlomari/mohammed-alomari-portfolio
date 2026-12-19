"use client";

import Link from "next/link";
import type { PostMeta } from "@/lib/cms";
import { useLocale } from "./i18n/LocaleProvider";
import { Section } from "./ui/Section";
import { l } from "@/lib/i18n";

export function Blog({ posts }: { posts: PostMeta[] }) {
  const { t } = useLocale();
  return (
    <Section id="blog" title={t.blog.title} subtitle={t.blog.subtitle}>
      <PostList posts={posts} />
    </Section>
  );
}

export function PostList({ posts }: { posts: PostMeta[] }) {
  const { locale, to } = useLocale();
  return (
    <ul className="border-t border-white/10">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-white/10">
          <Link href={to(`/blog/${post.slug}`)} className="group grid gap-x-12 gap-y-2 py-7 lg:grid-cols-[19rem_1fr]">
            <p className="text-sm leading-7 text-muted-soft">{l(post.readingTime, locale)}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline">{l(post.title, locale)}</h3>
              <p className="mt-2 max-w-2xl text-pretty leading-relaxed text-muted">{l(post.excerpt, locale)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
