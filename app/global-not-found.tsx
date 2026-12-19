import "./globals.css";
import type { Metadata } from "next";
import { fonts } from "@/lib/fonts/en";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fonts} h-full`}>
      <body className="flex min-h-full flex-col items-center justify-center gap-8 px-6 text-center">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">This page doesn&apos;t exist.</h1>
          <p className="mt-3 text-muted">The address may have changed. The projects are still on the home page.</p>
        </div>
        <div lang="ar" dir="rtl">
          <p className="font-display text-2xl font-semibold">هذه الصفحة غير موجودة.</p>
          <p className="mt-2 text-muted">ربما تغيّر العنوان. المشاريع ما زالت في الصفحة الرئيسية.</p>
        </div>
        <div className="flex gap-3">
          {/* Plain links: this page sits outside both language layouts. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">Home</a>
          <a href="/ar" lang="ar" className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold">الرئيسية</a>
        </div>
      </body>
    </html>
  );
}
