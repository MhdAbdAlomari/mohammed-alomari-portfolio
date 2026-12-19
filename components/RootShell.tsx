import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BackgroundFX } from "./BackgroundFX";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Providers } from "./Providers";
import { dictionaries, localeMeta, type Locale } from "@/lib/i18n";
import { EMAIL, FULL_NAME, FULL_NAME_AR, PROFILES, SITE_URL } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: FULL_NAME,
  alternateName: ["Abdulrahman Alomari", FULL_NAME_AR],
  jobTitle: "Flutter Developer",
  url: SITE_URL,
  image: `${SITE_URL}/images/mohammed-alomari.jpg`,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Damascus", addressCountry: "SY" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Yarmouk Private University" },
  worksFor: [
    { "@type": "Organization", name: "FASIH Education" },
    { "@type": "Organization", name: "Ashafaq Company" },
  ],
  knowsLanguage: ["ar", "en"],
  knowsAbout: ["Flutter", "Dart", "BLoC", "Riverpod", "Clean Architecture", "Firebase", "Zoom Meeting SDK", "Mobile app releases"],
  sameAs: Object.values(PROFILES),
};

/** The document around every page. Each language has its own root layout that calls this. */
export function RootShell({ locale, fonts, children }: { locale: Locale; fonts: string; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={localeMeta[locale].dir} className={`${fonts} h-full`} data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Providers locale={locale}>
          <a
            href="#main"
            className="fixed start-4 top-3 z-[60] -translate-y-20 rounded-full bg-text px-5 py-3 text-sm font-semibold text-bg focus:translate-y-0"
          >
            {dictionaries[locale].nav.skip}
          </a>
          <BackgroundFX />
          <Navbar />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
