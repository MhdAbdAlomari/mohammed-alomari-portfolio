export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; dir: "ltr" | "rtl"; native: string }> = {
  en: { label: "English", dir: "ltr", native: "EN" },
  ar: { label: "العربية", dir: "rtl", native: "AR" },
};

/** A value that exists in every supported locale. */
export type Localized<T> = Record<Locale, T>;

/** Resolve a localized value for the active locale. Falls back to EN if missing. */
export function l<T>(value: Localized<T>, locale: Locale): T {
  return value[locale] ?? value.en;
}

type Titled = { title: string; body: string };
type SectionCopy = { title: string; subtitle: string };

type Dict = {
  nav: { about: string; experience: string; projects: string; skills: string; writing: string; contact: string; cta: string; menu: string; skip: string };
  hero: {
    nameLine1: string;
    nameLine2: string;
    subtitle: string;
    availability: string;
    cta: { projects: string; cv: string; contact: string };
    stage: string;
    tapPhone: string;
  };
  about: SectionCopy & { photoAlt: string; pillars: Titled[]; facts: { label: string; lines: string[] }[] };
  experience: SectionCopy & { current: string; seeProject: string };
  projects: SectionCopy & { moreTitle: string; moreSubtitle: string; viewCaseStudy: string };
  stores: { play: string; ios: string; video: string; github: string };
  skills: SectionCopy;
  blog: SectionCopy & { viewAll: string; readArticle: string; backHome: string; allArticles: string };
  contact: SectionCopy & {
    name: string;
    email: string;
    message: string;
    send: string;
    channels: { email: string; linkedin: string; github: string };
    placeholders: { name: string; email: string; message: string };
  };
  footer: { built: string };
  intro: { skip: string; tagline: string };
  audio: { mute: string; unmute: string };
  caseStudy: {
    back: string;
    overview: string;
    challenge: string;
    solution: string;
    features: string;
    architecture: string;
    stack: string;
    screenshots: string;
    screenshotsHint: string;
    internalTitle: string;
    internalBody: string;
    lessons: string;
    next: string;
    cta: { title: string; subtitle: string; button: string };
  };
};

const en: Dict = {
  nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", writing: "Writing", contact: "Contact", cta: "Let's talk", menu: "Menu", skip: "Skip to content" },
  hero: {
    nameLine1: "Mohammed Abdulrahman",
    nameLine2: "Alomari",
    subtitle:
      "Flutter developer. I build mobile apps for companies in Turkey and Saudi Arabia, release them on both stores and stay with them after launch.",
    availability: "Damascus, Syria. Open to remote work and relocation.",
    cta: { projects: "See the apps", cv: "Download CV", contact: "Contact me" },
    stage: "Live apps",
    tapPhone: "Tap the phone to look around",
  },
  about: {
    title: "I stay with an app after it ships.",
    subtitle:
      "My work doesn't end at the release. I handle the store updates, the production bugs and the support tickets that come after it. At FASIH I also supervise the technical support team, so I hear about a problem from the person who has it.",
    photoAlt: "Mohammed Abdulrahman Alomari in a navy suit",
    pillars: [
      { title: "Clean Architecture", body: "Data, domain and presentation stay apart, so a screen can change without touching the business rules." },
      { title: "State you can test", body: "BLoC and Cubit at Fasih and Ashafaq, Riverpod at Öğrenci. The rule is the same in all three: logic stays out of the widget." },
      { title: "Tests before trust", body: "Fasih and Öğrenci have more than 3,100 unit and widget tests between them, so a fix in one place doesn't quietly break another." },
      { title: "Release and support", body: "Codemagic builds, store reviews on Google Play and the App Store, and the tickets after launch." },
    ],
    facts: [
      { label: "Education", lines: ["B.Sc. in Software Engineering", "Yarmouk Private University, 2021 – 2026"] },
      { label: "Certificates", lines: ["Flutter and Dart: Developing iOS, Android, and Mobile Apps (Coursera)", "Advanced Flutter UI and State Management, Packt (Coursera)"] },
      { label: "Languages", lines: ["Arabic, native", "English, B2"] },
    ],
  },
  experience: { title: "Experience", subtitle: "Companies, client projects and freelance work since 2024.", current: "Present", seeProject: "See the project" },
  projects: {
    title: "Three apps you can install today",
    subtitle: "All three are on Google Play and the App Store. Open a store page, or read how the app was built.",
    moreTitle: "More work",
    moreSubtitle: "Two internal apps that run every day at Ashafaq, my graduation project and two client projects.",
    viewCaseStudy: "How it was built",
  },
  stores: { play: "Google Play", ios: "App Store", video: "Watch the demo", github: "Code on GitHub" },
  skills: { title: "What I work with", subtitle: "Tools used in the projects on this page. Not every project uses all of them." },
  blog: {
    title: "Notes from the work",
    subtitle: "Short notes on what I learned while building and releasing Flutter apps.",
    viewAll: "All articles",
    readArticle: "Read article",
    backHome: "Back home",
    allArticles: "All articles",
  },
  contact: {
    title: "Need a Flutter developer?",
    subtitle: "Tell me about the app and where it stands today. I'm open to remote roles, relocation and freelance work.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    channels: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    placeholders: { name: "Your name", email: "you@company.com", message: "What are you building?" },
  },
  footer: { built: "Built with Next.js and Tailwind." },
  intro: { skip: "Skip", tagline: "Flutter Developer" },
  audio: { mute: "Mute interface sounds", unmute: "Turn on interface sounds" },
  caseStudy: {
    back: "All projects",
    overview: "Overview",
    challenge: "The problem",
    solution: "What I built",
    features: "Main features",
    architecture: "How it works inside",
    stack: "Built with",
    screenshots: "Inside the app",
    screenshotsHint: "Select a screen to see it larger.",
    internalTitle: "The order, step by step",
    internalBody: "This is an internal company app, so its screens aren't public.",
    lessons: "What I learned",
    next: "Next project",
    cta: { title: "Have an app like this in mind?", subtitle: "Tell me what it should do and where you are now.", button: "Contact me" },
  },
};

const ar: Dict = {
  nav: { about: "نبذة", experience: "الخبرة", projects: "المشاريع", skills: "المهارات", writing: "المقالات", contact: "تواصل", cta: "لنتحدث", menu: "القائمة", skip: "انتقل إلى المحتوى" },
  hero: {
    nameLine1: "محمد عبدالرحمن",
    nameLine2: "العمري",
    subtitle: "مطوّر Flutter. أبني تطبيقات موبايل لشركات في تركيا والسعودية، وأطلقها على المتجرين، وأبقى معها بعد الإطلاق.",
    availability: "دمشق، سوريا. متاح للعمل عن بُعد أو الانتقال.",
    cta: { projects: "شاهد التطبيقات", cv: "تحميل السيرة الذاتية", contact: "تواصل معي" },
    stage: "التطبيقات المنشورة",
    tapPhone: "اضغط على الهاتف لتتجول داخله",
  },
  about: {
    title: "أبقى مع التطبيق بعد إطلاقه.",
    subtitle:
      "عملي لا ينتهي عند الإصدار. أتابع تحديثات المتاجر وأخطاء الإنتاج وتذاكر الدعم التي تأتي بعده. وفي فصيح أشرف أيضاً على فريق الدعم التقني، فأسمع المشكلة من صاحبها مباشرة.",
    photoAlt: "محمد عبدالرحمن العمري ببدلة كحلية",
    pillars: [
      { title: "Clean Architecture", body: "تبقى data وdomain وpresentation منفصلة، فتتغير الشاشة دون لمس قواعد العمل." },
      { title: "حالة يمكن اختبارها", body: "BLoC وCubit في فصيح والشفق، وRiverpod في Öğrenci. القاعدة واحدة في الثلاثة: المنطق يبقى خارج الواجهة." },
      { title: "اختبارات قبل الثقة", body: "في فصيح وÖğrenci معاً أكثر من 3,100 اختبار وحدة وواجهة، فلا يكسر إصلاح في مكان شيئاً في مكان آخر بصمت." },
      { title: "الإصدار والدعم", body: "بناء عبر Codemagic، ومراجعات Google Play وApp Store، والتذاكر التي تصل بعد الإطلاق." },
    ],
    facts: [
      { label: "التعليم", lines: ["بكالوريوس هندسة البرمجيات", "جامعة اليرموك الخاصة، 2021 – 2026"] },
      { label: "الشهادات", lines: ["Flutter and Dart: Developing iOS, Android, and Mobile Apps (Coursera)", "Advanced Flutter UI and State Management, Packt (Coursera)"] },
      { label: "اللغات", lines: ["العربية، اللغة الأم", "الإنجليزية، B2"] },
    ],
  },
  experience: { title: "الخبرة", subtitle: "شركات ومشاريع لعملاء وعمل حر منذ 2024.", current: "حتى الآن", seeProject: "شاهد المشروع" },
  projects: {
    title: "ثلاثة تطبيقات يمكنك تثبيتها اليوم",
    subtitle: "كلها على Google Play وApp Store. افتح صفحة المتجر، أو اقرأ كيف بُني التطبيق.",
    moreTitle: "أعمال أخرى",
    moreSubtitle: "تطبيقان داخليان يعملان يومياً في الشفق، ومشروع تخرجي، ومشروعان لعملاء.",
    viewCaseStudy: "كيف بُني",
  },
  stores: { play: "Google Play", ios: "App Store", video: "شاهد العرض", github: "الكود على GitHub" },
  skills: { title: "ما أعمل به", subtitle: "أدوات استخدمتها في مشاريع هذه الصفحة. لا يستخدم كل مشروع جميعها." },
  blog: {
    title: "ملاحظات من العمل",
    subtitle: "ملاحظات قصيرة عمّا تعلمته من بناء تطبيقات Flutter وإطلاقها.",
    viewAll: "كل المقالات",
    readArticle: "اقرأ المقال",
    backHome: "العودة إلى الرئيسية",
    allArticles: "كل المقالات",
  },
  contact: {
    title: "تحتاج إلى مطوّر Flutter؟",
    subtitle: "أخبرني عن التطبيق وأين وصل اليوم. متاح للعمل عن بُعد أو الانتقال أو العمل الحر.",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    send: "إرسال الرسالة",
    channels: { email: "البريد الإلكتروني", linkedin: "LinkedIn", github: "GitHub" },
    placeholders: { name: "اسمك", email: "you@company.com", message: "ماذا تبني؟" },
  },
  footer: { built: "بُني باستخدام Next.js وTailwind." },
  intro: { skip: "تخطّي", tagline: "مطوّر Flutter" },
  audio: { mute: "كتم أصوات الواجهة", unmute: "تشغيل أصوات الواجهة" },
  caseStudy: {
    back: "كل المشاريع",
    overview: "نظرة عامة",
    challenge: "المشكلة",
    solution: "ما الذي بنيته",
    features: "أهم الميزات",
    architecture: "كيف يعمل من الداخل",
    stack: "التقنيات",
    screenshots: "من داخل التطبيق",
    screenshotsHint: "اختر شاشة لعرضها بحجم أكبر.",
    internalTitle: "الطلب خطوة بخطوة",
    internalBody: "هذا تطبيق داخلي للشركة، لذلك شاشاته غير منشورة.",
    lessons: "ما الذي تعلمته",
    next: "المشروع التالي",
    cta: { title: "عندك فكرة تطبيق مشابه؟", subtitle: "أخبرني ماذا يجب أن يفعل وأين وصلت الآن.", button: "تواصل معي" },
  },
};

export const dictionaries: Record<Locale, Dict> = { en, ar };
export type Dictionary = Dict;
