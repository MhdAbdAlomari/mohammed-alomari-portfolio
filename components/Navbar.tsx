"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clsx } from "./ui/clsx";
import { useLocale } from "./i18n/LocaleProvider";
import { LanguageSwitcher } from "./i18n/LanguageSwitcher";
import { MuteToggle } from "./audio/MuteToggle";
import { useUiSound } from "./audio/SoundProvider";

export function Navbar() {
  const { t, to } = useLocale();
  const { play } = useUiSound();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: to("/#projects"), label: t.nav.projects },
    { href: to("/#experience"), label: t.nav.experience },
    { href: to("/#about"), label: t.nav.about },
    { href: to("/#skills"), label: t.nav.skills },
    { href: to("/blog"), label: t.nav.writing },
  ];

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b px-5 transition-colors duration-300 sm:px-8 lg:px-10",
        scrolled || open ? "border-white/10 bg-bg/85 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3">
        <Link href={to("/")} className="font-display text-lg font-semibold tracking-tight">
          {t.hero.nameLine2}
        </Link>

        <ul className="hidden items-center md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => play("click")}
                className="inline-flex min-h-11 items-center px-3.5 text-sm font-medium text-text/90 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <MuteToggle />
          <Link
            href={to("/#contact")}
            onClick={() => play("click")}
            className="hidden min-h-10 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-strong md:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="mx-auto flex max-w-6xl flex-col pb-5 md:hidden">
          {[...links, { href: to("/#contact"), label: t.nav.contact }].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => {
                  play("click");
                  setOpen(false);
                }}
                className="flex min-h-12 items-center border-t border-white/10 font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
