import type { MetadataRoute } from "next";
import { projects } from "@/components/data";
import { getAllPostMeta } from "@/lib/cms";
import { locales } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

/** Every page, once per language, each entry pointing at its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1, date: now },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: p.live ? 0.9 : 0.7, date: now })),
    { path: "/blog", priority: 0.5, date: now },
    ...getAllPostMeta().map((p) => ({ path: `/blog/${p.slug}`, priority: 0.4, date: new Date(p.date) })),
  ];
  return pages.flatMap(({ path, priority, date }) =>
    locales.map((locale) => ({
      url: SITE_URL + localePath(locale, path),
      lastModified: date,
      priority,
      alternates: { languages: { en: SITE_URL + localePath("en", path), ar: SITE_URL + localePath("ar", path) } },
    })),
  );
}
