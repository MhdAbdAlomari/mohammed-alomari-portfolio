import type { LucideIcon } from "lucide-react";
import { FlaskConical, PlugZap, Smartphone, Workflow } from "lucide-react";
import type { Localized } from "@/lib/i18n";

type LS = Localized<string>;
const t = (en: string, ar: string): LS => ({ en, ar });

// ── Experience, in the same order and with the same dates as LinkedIn ──
export type ExperienceRole = { title: LS; period: LS; points: LS[]; project?: string };
export type Experience = {
  company: LS;
  kind?: LS;
  location?: LS;
  period: LS;
  logos: string[];
  current?: boolean;
  roles: ExperienceRole[];
};

const flutterDeveloper = t("Flutter Developer", "مطوّر Flutter");
const sinceSep2026 = t("Sep 2026 – Present", "أيلول 2026 – حتى الآن");
const sinceJun2025 = t("Jun 2025 – Present", "حزيران 2025 – حتى الآن");

export const experiences: Experience[] = [
  {
    company: t("FASIH Education", "فصيح التعليمية"),
    kind: t("Full-time", "دوام كامل"),
    location: t("Syria, on-site", "سوريا، من المكتب"),
    period: sinceSep2026,
    logos: ["/images/apps/fasih.webp", "/images/apps/ogrenci.webp"],
    current: true,
    roles: [
      {
        title: t("Flutter Developer, Fasih app", "مطوّر Flutter، تطبيق فصيح"),
        period: sinceSep2026,
        project: "fasih",
        points: [
          t(
            "Migrated the native app to Flutter on Clean Architecture with Cubit, and shipped it as an update to existing users.",
            "نقلتُ التطبيق من Native إلى Flutter على Clean Architecture مع Cubit، ووصل كتحديث إلى المستخدمين الحاليين.",
          ),
          t(
            "Integrated the Zoom Meeting SDK for live classes on Android and iOS.",
            "دمجتُ Zoom Meeting SDK للحصص المباشرة على أندرويد وiOS.",
          ),
          t("Covered the app with 1,400+ unit and widget tests.", "غطّيتُ التطبيق بأكثر من 1,400 اختبار وحدة وواجهة."),
        ],
      },
      {
        title: t("Flutter Developer, Öğrenci app", "مطوّر Flutter، تطبيق Öğrenci"),
        period: sinceSep2026,
        project: "ogrenci",
        points: [
          t(
            "Develop the student and teacher app with Riverpod, in Arabic, Turkish and English.",
            "أطوّر تطبيق الطالب والمعلم باستخدام Riverpod، بالعربية والتركية والإنجليزية.",
          ),
          t(
            "Live and recorded lessons, private-lesson booking, attendance, reports and a points wallet.",
            "حصص مباشرة ومسجلة وحجز دروس خاصة وحضور وتقارير ومحفظة نقاط.",
          ),
        ],
      },
      {
        title: t("Technical Support Supervisor", "مشرف الدعم التقني"),
        period: sinceSep2026,
        points: [
          t(
            "Supervise the technical support team, organise its daily work and distribute tasks.",
            "أشرف على فريق الدعم التقني وأنظّم عمله اليومي وأوزّع المهام.",
          ),
        ],
      },
    ],
  },
  {
    company: t("Ashafaq Company", "شركة الشفق"),
    location: t("Saudi Arabia, remote", "السعودية، عن بُعد"),
    period: sinceJun2025,
    logos: ["/images/apps/ashafaq.webp"],
    current: true,
    roles: [
      {
        title: t("Flutter Developer, Ashafaq Car Wash app", "مطوّر Flutter، تطبيق الشفق"),
        period: sinceJun2025,
        project: "ashafaq-car-wash",
        points: [
          t(
            "Develop and maintain the customer app: 19,000+ active users and 20,000+ completed operations.",
            "أطوّر تطبيق العملاء وأتابعه: أكثر من 19,000 مستخدم نشط و20,000 عملية منجزة.",
          ),
          t(
            "Booking, packages, subscriptions, gifts, company accounts, and payments with MyFatoorah and Tamara.",
            "الحجز والباقات والاشتراكات والهدايا وحسابات الشركات، والدفع عبر ماي فاتورة وتمارا.",
          ),
          t(
            "Release on Google Play and the App Store, and follow up production issues.",
            "أُصدر النسخ على Google Play وApp Store وأتابع مشاكل الإنتاج.",
          ),
        ],
      },
      {
        title: t("Flutter Developer, Branch app", "مطوّر Flutter، تطبيق الفروع"),
        period: t("Jan 2026 – Mar 2026", "كانون الثاني 2026 – آذار 2026"),
        project: "ashafaq-branch",
        points: [t("The order app used by 11 branches in Riyadh.", "تطبيق الطلبات المستخدم في 11 فرعاً في الرياض.")],
      },
      {
        title: t("Flutter Developer, Worker app", "مطوّر Flutter، تطبيق العمال"),
        period: t("Jul 2025 – Aug 2025", "تموز 2025 – آب 2025"),
        project: "ashafaq-worker",
        points: [
          t(
            "Built from scratch in Arabic, English, Hindi and Bengali.",
            "بنيته من الصفر بالعربية والإنجليزية والهندية والبنغالية.",
          ),
        ],
      },
    ],
  },
  {
    company: t("Mostaql", "مستقل"),
    kind: t("Freelance", "عمل حر"),
    location: t("Remote", "عن بُعد"),
    period: t("Apr 2024 – Jun 2026", "نيسان 2024 – حزيران 2026"),
    logos: [],
    roles: [
      {
        title: flutterDeveloper,
        period: t("Apr 2024 – Jun 2026", "نيسان 2024 – حزيران 2026"),
        points: [t("Freelance Flutter work for clients on the platform.", "أعمال Flutter حرة لعملاء على المنصة.")],
      },
    ],
  },
  {
    company: t("ShamFix", "شام فيكس"),
    kind: t("Graduation project", "مشروع تخرج"),
    location: t("Syria", "سوريا"),
    period: t("Jan 2026 – May 2026", "كانون الثاني 2026 – أيار 2026"),
    logos: [],
    roles: [
      {
        title: flutterDeveloper,
        period: t("Jan 2026 – May 2026", "كانون الثاني 2026 – أيار 2026"),
        project: "shamfix",
        points: [
          t(
            "Led the team and built the customer and technician sides, with AI fault diagnosis and Stripe payments.",
            "قدتُ الفريق وبنيتُ واجهتي العميل والفني، مع تشخيص الأعطال بالذكاء الاصطناعي والدفع عبر Stripe.",
          ),
        ],
      },
    ],
  },
  {
    company: t("Wassi, food delivery", "وصّي، توصيل طعام"),
    kind: t("Client project", "مشروع لعميل"),
    location: t("Remote, team based in Germany", "عن بُعد، مع فريق في ألمانيا"),
    period: t("Aug 2025 – Feb 2026", "آب 2025 – شباط 2026"),
    logos: [],
    roles: [
      {
        title: flutterDeveloper,
        period: t("Aug 2025 – Feb 2026", "آب 2025 – شباط 2026"),
        project: "food-delivery",
        points: [
          t(
            "Built the app from Figma designs with BLoC, GoRouter, GetIt and Cloud Firestore.",
            "بنيتُ التطبيق من تصاميم Figma باستخدام BLoC وGoRouter وGetIt وCloud Firestore.",
          ),
        ],
      },
    ],
  },
  {
    company: t("Shifa, operating room scheduling", "شفاء، جدولة غرف العمليات"),
    kind: t("Client project", "مشروع لعميل"),
    period: t("Oct 2024 – Mar 2025", "تشرين الأول 2024 – آذار 2025"),
    logos: [],
    roles: [
      {
        title: flutterDeveloper,
        period: t("Oct 2024 – Mar 2025", "تشرين الأول 2024 – آذار 2025"),
        project: "shifa-or-scheduling",
        points: [
          t(
            "Built the app for three roles, admin, coordinator and surgeon, on a Laravel API.",
            "بنيتُ التطبيق لثلاثة أدوار، الإدارة والمنسّق والجرّاح، على Laravel API.",
          ),
        ],
      },
    ],
  },
];

// ── Skills ─────────────────────────────────────────────────────────────
export type SkillGroup = { title: LS; icon: LucideIcon; skills: (string | LS)[] };

export const skillGroups: SkillGroup[] = [
  {
    title: t("Flutter and structure", "Flutter والبنية"),
    icon: Smartphone,
    skills: ["Flutter", "Dart", "BLoC / Cubit", "Riverpod", "Clean Architecture", "SOLID", "MVVM", "GetIt", "GoRouter", t("Localization and RTL", "تعدد اللغات وRTL")],
  },
  {
    title: t("Integrations", "التكاملات"),
    icon: PlugZap,
    skills: ["REST APIs", "Dio", "Cloud Firestore", "FCM", "Zoom Meeting SDK", "Platform channels", "Google Maps", "Stripe", "MyFatoorah", "Tamara", "AI APIs"],
  },
  {
    title: t("Data and quality", "البيانات والجودة"),
    icon: FlaskConical,
    skills: [t("Unit tests", "اختبارات الوحدة"), t("Widget tests", "اختبارات الواجهة"), t("Integration tests", "اختبارات التكامل"), "Golden tests", "Crashlytics", "Hive", "sqflite", "Secure Storage", "Freezed"],
  },
  {
    title: t("Release and teamwork", "الإصدار والعمل ضمن فريق"),
    icon: Workflow,
    skills: ["Google Play Console", "App Store Connect", "Codemagic", "Shorebird", "GitHub Actions", "Git", t("Figma to Flutter", "من Figma إلى Flutter"), t("Support team supervision", "الإشراف على فريق الدعم")],
  },
];
