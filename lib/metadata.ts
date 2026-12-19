import type { Metadata, Viewport } from "next";
import { FIGURES, getProject } from "@/components/data";
import { getAllPostMeta, getPost } from "./cms";
import { l, type Locale } from "./i18n";
import { localePath } from "./routes";
import { FULL_NAME, FULL_NAME_AR, SITE_URL } from "./site";

export const viewport: Viewport = { themeColor: "#061013", width: "device-width", initialScale: 1 };

const home = {
  en: {
    name: FULL_NAME,
    title: `${FULL_NAME}, Flutter Developer`,
    description: `Flutter developer behind Fasih, Öğrenci and Ashafaq Car Wash, all live on Google Play and the App Store. ${FIGURES.ashafaqUsers} active users on Ashafaq, about 25,000 on Fasih and Öğrenci together.`,
  },
  ar: {
    name: FULL_NAME_AR,
    title: `${FULL_NAME_AR}، مطوّر Flutter`,
    description:
      "مطوّر Flutter وراء تطبيقات فصيح وÖğrenci والشفق، وكلها على Google Play وApp Store. أكثر من 19,000 مستخدم نشط في الشفق، ونحو 25,000 في فصيح وÖğrenci معاً.",
  },
} as const;

/** Canonical address plus the same page in the other language, for search engines. */
const alternates = (locale: Locale, path: string): Metadata["alternates"] => ({
  canonical: localePath(locale, path),
  languages: { en: localePath("en", path), ar: localePath("ar", path), "x-default": localePath("en", path) },
});

function share(locale: Locale, path: string, title: string, description: string, image: string, type: "website" | "article"): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    alternates: alternates(locale, path),
    openGraph: { type, locale: locale === "ar" ? "ar_SY" : "en_US", url: localePath(locale, path), siteName: home[locale].name, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function rootMetadata(locale: Locale): Metadata {
  const { name, title, description } = home[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${name}` },
    description,
    applicationName: name,
    authors: [{ name, url: SITE_URL }],
    creator: name,
    keywords: [
      "Flutter Developer", FULL_NAME, FULL_NAME_AR, "مطور Flutter", "Remote Flutter Developer", "Syrian Flutter Developer",
      "BLoC", "Riverpod", "Clean Architecture", "Zoom Meeting SDK", "Fasih", "Öğrenci Online", "Ashafaq Car Wash", "ShamFix",
    ],
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    ...share(locale, "/", title, description, `/og/home-${locale}.jpg`, "website"),
  };
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(slug);
  if (!project) return {};
  const title = l(project.title, locale);
  const description = l(project.description, locale);
  return { title, description, keywords: project.keywords, ...share(locale, `/projects/${slug}`, title, description, `/og/${slug}.jpg`, "article") };
}

export function blogMetadata(locale: Locale): Metadata {
  const title = locale === "ar" ? "ملاحظات من العمل" : "Notes from the work";
  const description =
    locale === "ar" ? "ملاحظات قصيرة عن بناء تطبيقات Flutter وإطلاقها." : "Short notes on building and releasing Flutter apps.";
  return { title, description, ...share(locale, "/blog", title, description, `/og/home-${locale}.jpg`, "website") };
}

export function postMetadata(locale: Locale, slug: string): Metadata {
  const post = getPost(slug);
  if (!post) return {};
  const title = l(post.title, locale);
  const description = l(post.excerpt, locale);
  return { title, description, ...share(locale, `/blog/${slug}`, title, description, `/og/home-${locale}.jpg`, "article") };
}

export const postParams = () => getAllPostMeta().map((p) => ({ slug: p.slug }));
