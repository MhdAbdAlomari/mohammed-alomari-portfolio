"use client";

import { Mail, Send } from "lucide-react";
import { useLocale } from "./i18n/LocaleProvider";
import { Section } from "./ui/Section";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { EMAIL, PROFILES } from "@/lib/site";

const field =
  "w-full rounded-xl border border-white/15 bg-bg/70 px-4 py-3 text-base text-text outline-none transition-colors placeholder:text-muted-soft focus:border-accent";

export function Contact() {
  const { t } = useLocale();
  const channels = [
    { icon: <Mail size={20} aria-hidden />, label: t.contact.channels.email, value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: <LinkedinIcon className="size-5" />, label: t.contact.channels.linkedin, value: "in/mhdalomari", href: PROFILES.linkedin },
    { icon: <GithubIcon className="size-5" />, label: t.contact.channels.github, value: "MhdAbdAlomari", href: PROFILES.github },
  ];

  return (
    <Section id="contact" title={t.contact.title} subtitle={t.contact.subtitle}>
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[19rem_1fr]">
        <ul className="flex flex-col">
          {channels.map((c) => {
            const external = c.href.startsWith("http");
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="group flex min-h-16 items-center gap-4 py-2"
                >
                  <span className="text-accent">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-soft">{c.label}</span>
                    <bdi dir="ltr" className="block truncate font-medium underline-offset-4 group-hover:underline">
                      {c.value}
                    </bdi>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <form action={`https://formsubmit.co/${EMAIL}`} method="POST" className="grid gap-5 rounded-3xl bg-card p-6 sm:p-8">
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label={t.contact.name}>
              <input id="name" name="name" required autoComplete="name" placeholder={t.contact.placeholders.name} className={field} />
            </Field>
            <Field id="email" label={t.contact.email}>
              <input id="email" name="email" type="email" required autoComplete="email" placeholder={t.contact.placeholders.email} className={field} />
            </Field>
          </div>
          <Field id="message" label={t.contact.message}>
            <textarea id="message" name="message" rows={5} required placeholder={t.contact.placeholders.message} className={`${field} resize-y`} />
          </Field>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2 justify-self-start rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
          >
            {t.contact.send}
            <Send size={16} className="rtl:-scale-x-100" aria-hidden />
          </button>
        </form>
      </div>
    </Section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
