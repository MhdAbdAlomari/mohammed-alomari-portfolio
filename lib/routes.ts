import type { Locale } from "./i18n";

/** English lives at the root and Arabic under /ar. `path` starts with "/" and may carry a hash. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  if (path === "/") return "/ar";
  return path.startsWith("/#") ? `/ar${path.slice(1)}` : `/ar${path}`;
}

/** The same page in the other language. */
export function otherLocalePath(locale: Locale, pathname: string): string {
  return locale === "en" ? localePath("ar", pathname) : pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
}
