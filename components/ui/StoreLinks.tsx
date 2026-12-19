"use client";

import { Play } from "lucide-react";
import type { ReactNode } from "react";
import { useLocale } from "../i18n/LocaleProvider";
import type { Project, ProjectLink } from "../data";
import { l } from "@/lib/i18n";
import { AppleIcon, GithubIcon, GooglePlayIcon } from "./BrandIcons";

const icons: Record<ProjectLink["kind"], ReactNode> = {
  play: <GooglePlayIcon className="size-4" />,
  ios: <AppleIcon className="size-4" />,
  video: <Play size={15} aria-hidden />,
  github: <GithubIcon className="size-4" />,
};

export function StoreLinks({ project }: { project: Project }) {
  const { t, locale } = useLocale();
  if (!project.links.length) return null;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {project.links.map((link) => (
        <li key={link.kind}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${l(project.title, locale)}, ${t.stores[link.kind]}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-white/60"
          >
            {icons[link.kind]}
            {t.stores[link.kind]}
          </a>
        </li>
      ))}
    </ul>
  );
}
