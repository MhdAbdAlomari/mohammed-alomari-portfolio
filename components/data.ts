import type { LucideIcon } from "lucide-react";
import { Building2, HardHat, Smartphone, Stethoscope, UtensilsCrossed, Wrench } from "lucide-react";
import type { Localized } from "@/lib/i18n";

type LS = Localized<string>;

export type Screenshot = { src: string; alt: LS; title: LS; caption: LS };
export type Metric = { label: LS; value: string };
export type Block = { title: LS; body: LS };

export type CaseStudy = {
  overview: LS;
  problem: LS;
  solution: LS;
  keyFeatures: Block[];
  architecture: Block[];
  results: Metric[];
  lessonsLearned: LS[];
  screenshots: Screenshot[];
};

export type ProjectLink = { kind: "play" | "ios" | "video" | "github"; href: string };

export type Project = {
  slug: string;
  title: LS;
  tagline: LS;
  description: LS;
  stack: string[];
  metrics: Metric[];
  icon: LucideIcon;
  /** Store icon, when the app has one. */
  logo?: string;
  /** The app's own colour. It lights the hero stage and the project row. */
  glow: string;
  /** On both stores: shown as a full-width row and on the hero stage. */
  live?: boolean;
  year: LS;
  role: LS;
  cover?: Screenshot;
  secondCover?: Screenshot;
  /** Order stages, shown for internal apps whose screens are not public. */
  flow?: LS[];
  keywords: string[];
  links: ProjectLink[];
  caseStudy: CaseStudy;
};

const t = (en: string, ar: string): LS => ({ en, ar });
const block = (title: LS, body: LS): Block => ({ title, body });
const metric = (value: string, label: LS): Metric => ({ value, label });
const shot = (src: string, title: LS, caption: LS, app: string): Screenshot => ({
  src: `/images/projects/${src}`,
  title,
  caption,
  alt: t(`${app}: ${title.en}`, `${app}: ${title.ar}`),
});

// ── Figures ────────────────────────────────────────────────────────────
// One place per number, so the hero, the projects and the share card never disagree.
// Ashafaq: the LinkedIn profile, December 2026.
// Fasih and Öğrenci: the two platforms together, never one of them alone.
// Tests: counted in the code of each app, December 2026.
export const FIGURES = {
  ashafaqUsers: "19,000+",
  ashafaqOperations: "20,000+",
  ashafaqBranches: "11",
  ashafaqTests: "900+",
  educationUsers: "~25,000",
  fasihDownloads: "10K+",
  fasihTests: "1,400+",
  ogrenciTests: "1,700+",
  productionApps: "5",
} as const;

export const heroStats: Metric[] = [
  metric(FIGURES.ashafaqUsers, t("active users on Ashafaq", "مستخدم نشط في الشفق")),
  metric(FIGURES.ashafaqOperations, t("completed operations on Ashafaq", "عملية منجزة في الشفق")),
  metric(FIGURES.educationUsers, t("users on Fasih and Öğrenci together", "مستخدم في فصيح وÖğrenci معاً")),
  metric(FIGURES.productionApps, t("apps in production", "تطبيقات في الإنتاج")),
];

// ── Screens ────────────────────────────────────────────────────────────
const ashafaq = {
  home: shot("ashafaq/2026-home.webp", t("Home", "الرئيسية"), t("Choose a mobile wash or a branch visit.", "اختيار بين غسيل متنقل أو زيارة فرع."), "Ashafaq"),
  address: shot("ashafaq/2026-address.webp", t("Booking", "الحجز"), t("The five-step booking, at the address step.", "الحجز بخمس خطوات، عند خطوة العنوان."), "Ashafaq"),
  branches: shot("ashafaq/2026-branches.webp", t("Branches", "الفروع"), t("Picking one of the Riyadh branches.", "اختيار أحد فروع الرياض."), "Ashafaq"),
  subscriptions: shot("ashafaq/2026-subscriptions.webp", t("Subscriptions", "الاشتراكات"), t("Each package shows the washes left in it.", "كل باقة تعرض عدد الغسلات المتبقية."), "Ashafaq"),
  wallet: shot("ashafaq/2026-wallet.webp", t("Wallet", "المحفظة"), t("Balance, gifts and refunds in one place.", "الرصيد والهدايا والمبالغ المستردة في مكان واحد."), "Ashafaq"),
};
const fasih = {
  home: shot("fasih/home.webp", t("Home", "الرئيسية"), t("Today's classes and the next one to join.", "حصص اليوم والحصة القادمة."), "Fasih"),
  schedule: shot("fasih/schedule.webp", t("Schedule", "الجدول"), t("The week, day by day.", "الأسبوع يوماً بيوم."), "Fasih"),
  privateLessons: shot("fasih/private-lessons.webp", t("Private lessons", "الدروس الخاصة"), t("Requests with their price in points and their status.", "الطلبات مع سعرها بالنقاط وحالتها."), "Fasih"),
  subscriptions: shot("fasih/subscriptions.webp", t("Subscriptions", "الاشتراكات"), t("Active courses and how long they last.", "الدورات النشطة ومدة كل منها."), "Fasih"),
};
const ogrenci = {
  recorded: shot("ogrenci/recorded-lessons.webp", t("Recorded lessons", "الدروس المسجلة"), t("Pick up a recording where you stopped.", "متابعة التسجيل من حيث توقفت."), "Öğrenci"),
  progress: shot("ogrenci/progress.webp", t("Progress", "التقدّم"), t("Attendance and lessons still to finish.", "نسبة الحضور والدروس التي لم تكتمل."), "Öğrenci"),
  recordings: shot("ogrenci/recordings.webp", t("Course recordings", "تسجيلات الدورة"), t("Recordings grouped by course and subject.", "التسجيلات مرتبة حسب الدورة والمادة."), "Öğrenci"),
  privateLessons: shot("ogrenci/private-lessons.webp", t("Private lessons", "الدروس الخاصة"), t("A booking waiting for the teacher to accept.", "حجز ينتظر موافقة المعلم."), "Öğrenci"),
};
const shamfix = {
  splash: shot("shamfix/ShamFix_splash.jpg", t("Splash", "شاشة البداية"), t("App launch screen.", "شاشة فتح التطبيق."), "ShamFix"),
  home: shot("shamfix/ShamFix_home.jpg", t("Customer home", "رئيسية العميل"), t("Services and current requests.", "الخدمات والطلبات الحالية."), "ShamFix"),
  map: shot("shamfix/ShamFix_map.jpg", t("Service address", "عنوان الخدمة"), t("Choosing the address on the map.", "اختيار العنوان على الخريطة."), "ShamFix"),
  addons: shot("shamfix/ShamFix_user_accept_addons.jpg", t("Extra costs", "تكاليف إضافية"), t("The customer approves extra work before paying.", "يوافق العميل على العمل الإضافي قبل الدفع."), "ShamFix"),
  pay: shot("shamfix/ShamFix_pay_dept.jpg", t("Settling a balance", "تسوية الرصيد"), t("Paying an outstanding balance.", "دفع المبلغ المستحق."), "ShamFix"),
  providerHome: shot("shamfix/ShamFix_provider_home.jpg", t("Technician home", "رئيسية الفني"), t("New and active jobs.", "الطلبات الجديدة والجارية."), "ShamFix"),
  ledger: shot("shamfix/ShamFix_provider_debt.jpg", t("Technician wallet", "محفظة الفني"), t("Earnings and commission owed.", "الأرباح والعمولة المستحقة."), "ShamFix"),
};
const wassi = {
  home: shot("food-delivery/wassi_home1.png", t("Home", "الرئيسية"), t("Restaurants and meals.", "المطاعم والوجبات."), "Wassi"),
  restaurant: shot("food-delivery/wassi_restaurant_home_page1.png", t("Restaurant", "المطعم"), t("Menu and restaurant details.", "قائمة المطعم وتفاصيله."), "Wassi"),
  meal: shot("food-delivery/wassi_addons_to_meal1.png", t("Meal options", "خيارات الوجبة"), t("Extras added to a meal.", "إضافات على الوجبة."), "Wassi"),
  orders: shot("food-delivery/wassi_restaurant_orders1.png", t("Orders", "الطلبات"), t("Orders and their status.", "الطلبات وحالتها."), "Wassi"),
  complete: shot("food-delivery/wassi_complete_order1.png", t("Checkout", "إتمام الطلب"), t("The last step before the order is sent.", "الخطوة الأخيرة قبل إرسال الطلب."), "Wassi"),
};
const shifa = {
  splash: shot("Shifa_image/Splash.jpg", t("Splash", "شاشة البداية"), t("App launch screen.", "شاشة فتح التطبيق."), "Shifa"),
  admin: shot("Shifa_image/management.jpg", t("Admin", "الإدارة"), t("Rooms, staff, patients and operation types.", "الغرف والطاقم والمرضى وأنواع العمليات."), "Shifa"),
  schedule: shot("Shifa_image/Doctor_appointment_operations.jpg", t("Schedule", "الجدول"), t("The day's operations with the status of each case.", "عمليات اليوم مع حالة كل منها."), "Shifa"),
  details: shot("Shifa_image/Doctor_appointment_operations_Details.jpg", t("Operation details", "تفاصيل العملية"), t("Procedure, room, planned and actual times.", "الإجراء والغرفة والوقت المخطط والفعلي."), "Shifa"),
  add: shot("Shifa_image/add_new_operation.jpg", t("New operation", "عملية جديدة"), t("Patient, surgeon and operation type.", "المريض والجرّاح ونوع العملية."), "Shifa"),
  delays: shot("Shifa_image/delays_operation_screen.jpg", t("Delays", "التأخيرات"), t("Room changes suggested after a delay.", "اقتراحات تبديل الغرف بعد التأخير."), "Shifa"),
};

// ── Labels used more than once ─────────────────────────────────────────
const users = t("Active users", "مستخدم نشط");
const operations = t("Completed operations", "عملية منجزة");
const branches = t("Branches in Riyadh", "فرعاً في الرياض");
const tests = t("Automated tests", "اختبار آلي");
const languages = t("Languages", "لغات");
const twoLanguages = t("Languages", "لغتان");
const orderStages = t("Order stages", "مراحل للطلب");
const requestStatuses = t("Request statuses", "حالات للطلب");
const monthsOfWork = t("Months of work", "أشهر من العمل");
const oneCodebase = t("Codebase for iOS and Android", "مشروع واحد لـ iOS وأندرويد");
const educationUsers = t("Users, Fasih and Öğrenci together", "مستخدم في فصيح وÖğrenci معاً");
const playDownloads = t("Google Play downloads", "تنزيل على Google Play");
const flutterDeveloper = t("Flutter Developer", "مطوّر Flutter");

/** In display order: live apps first, then the rest. */
export const projects: Project[] = [
  // ── Fasih ────────────────────────────────────────────────────────────
  {
    slug: "fasih",
    title: t("Fasih", "فصيح"),
    tagline: t("Education platform, Turkey", "منصة تعليمية في تركيا"),
    description: t(
      "Live classes, recordings, private lessons and exam preparation for school students. I moved the native app to Flutter and shipped it as an update to the app people already had.",
      "حصص مباشرة وتسجيلات ودروس خاصة وتحضير للامتحانات لطلاب المدارس. نقلتُ التطبيق من Native إلى Flutter، ووصل إلى المستخدمين كتحديث عادي للتطبيق الموجود عندهم.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "GetIt", "Dio", "Freezed", "Zoom Meeting SDK", "FCM", "Crashlytics", "Codemagic"],
    metrics: [
      metric(FIGURES.fasihDownloads, playDownloads),
      metric(FIGURES.fasihTests, tests),
      metric("3", t("Roles: student, teacher, parent", "أدوار: طالب ومعلم وولي أمر")),
    ],
    icon: Smartphone,
    logo: "/images/apps/fasih.webp",
    glow: "#12B88F",
    live: true,
    year: t("Sep 2026 – Present", "أيلول 2026 – حتى الآن"),
    role: flutterDeveloper,
    cover: fasih.home,
    secondCover: fasih.schedule,
    keywords: ["Fasih app", "native to Flutter migration", "Zoom Meeting SDK Flutter", "education app Flutter", "BLoC Clean Architecture"],
    links: [
      { kind: "play", href: "https://play.google.com/store/apps/details?id=com.app.fasihschool" },
      { kind: "ios", href: "https://apps.apple.com/us/app/id1570617987" },
    ],
    caseStudy: {
      overview: t(
        "Fasih is an education platform based in Turkey. Students join live classes, watch recordings, book private lessons and prepare for exams such as YKS and LGS. The store app was native and dated from 2021. It now runs on one Flutter codebase for Android and iOS, with separate screens for students, teachers and parents.",
        "فصيح منصة تعليمية مقرّها تركيا. يحضر الطلاب فيها حصصاً مباشرة، ويشاهدون التسجيلات، ويحجزون دروساً خاصة، ويتحضّرون لامتحانات مثل YKS وLGS. كان تطبيق المتجر Native منذ 2021، وصار اليوم مشروع Flutter واحداً لأندرويد وiOS، بواجهات منفصلة للطالب والمعلم وولي الأمر.",
      ),
      problem: t(
        "The new app had to arrive as a normal update on phones that already had the old one, while classes were running. Nobody should lose their session or miss a lesson because of a rewrite. Live classes were the hard part: the Zoom Meeting SDK is native code, and the app around it is not.",
        "كان على التطبيق الجديد أن يصل كتحديث عادي إلى أجهزة عليها التطبيق القديم، والحصص مستمرة. لا يجوز أن يفقد أحد جلسته أو تفوته حصة بسبب إعادة الكتابة. والجزء الأصعب كان الحصص المباشرة: Zoom Meeting SDK مكتوب بكود Native، والتطبيق من حوله ليس كذلك.",
      ),
      solution: t(
        "I rebuilt the app feature by feature on Clean Architecture with Cubit and GetIt. On Android, the first launch after the update picks up the session the native app had stored, so signed-in students stay signed in. Live classes run inside the app through a Zoom bridge on each platform.",
        "أعدتُ بناء التطبيق ميزةً ميزة على Clean Architecture مع Cubit وGetIt. على أندرويد، يقرأ التشغيل الأول بعد التحديث الجلسة التي خزّنها التطبيق القديم، فيبقى الطالب مسجّلاً دخوله. وتعمل الحصص المباشرة داخل التطبيق عبر جسر Zoom على كل منصة.",
      ),
      keyFeatures: [
        block(t("Live classes inside the app", "حصص مباشرة داخل التطبيق"), t("A student joins from the schedule, and the Zoom meeting opens in the app itself.", "ينضم الطالب من الجدول، ويُفتح اجتماع Zoom داخل التطبيق نفسه.")),
        block(t("Recordings and private lessons", "التسجيلات والدروس الخاصة"), t("Recorded lessons for revision, and private lessons booked with points by subject, teacher and time.", "دروس مسجلة للمراجعة، ودروس خاصة تُحجز بالنقاط حسب المادة والمعلم والوقت.")),
        block(t("Three roles", "ثلاثة أدوار"), t("Students, teachers and parents sign in to the same app, and each gets their own screens.", "الطالب والمعلم وولي الأمر يدخلون من التطبيق نفسه، ولكل منهم شاشاته.")),
        block(t("Three languages", "ثلاث لغات"), t("Arabic, Turkish and English, with right-to-left layout for Arabic.", "العربية والتركية والإنجليزية، مع اتجاه من اليمين إلى اليسار للعربية.")),
      ],
      architecture: [
        block(t("A thin native side", "طبقة Native خفيفة"), t("Native code only starts the Zoom meeting and reports what the SDK says. The signature request, the retries and the screen states stay in Dart, where they can be tested.", "كود Native يبدأ اجتماع Zoom فقط وينقل ما يقوله الـ SDK. أما طلب التوقيع وإعادة المحاولة وحالات الشاشة فتبقى في Dart حيث يمكن اختبارها.")),
        block(t("One Cubit per flow", "Cubit لكل مسار"), t("Every feature is split into data, domain and presentation, and each flow has its own Cubit with explicit states.", "كل ميزة مقسّمة إلى data وdomain وpresentation، ولكل مسار Cubit خاص بحالات واضحة.")),
        block(t("Network rules in one place", "قواعد الشبكة في مكان واحد"), t("Dio interceptors handle headers, errors and expired sessions, so no feature repeats that code.", "تتولى Dio interceptors الترويسات والأخطاء والجلسات المنتهية، فلا تكررها أي ميزة.")),
        block(t("Tests and crash reports", "اختبارات وتقارير أعطال"), t("The app has 1,400+ unit and widget tests, and Crashlytics reports what happens on real devices.", "في التطبيق أكثر من 1,400 اختبار وحدة وواجهة، وCrashlytics يبلّغ عمّا يحدث على الأجهزة الحقيقية.")),
      ],
      results: [
        metric(FIGURES.educationUsers, educationUsers),
        metric(FIGURES.fasihDownloads, playDownloads),
        metric(FIGURES.fasihTests, tests),
        metric("3", languages),
      ],
      lessonsLearned: [
        t("A rewrite that ships as an update is judged by what people don't notice: same account, same language, same classes.", "إعادة الكتابة التي تصل كتحديث تُقاس بما لا يلاحظه المستخدم: الحساب نفسه واللغة نفسها والحصص نفسها."),
        t("Keep the native side of a bridge small. Every decision left in Dart is one you can test.", "اجعل الجزء الـ Native من الجسر صغيراً. كل قرار يبقى في Dart هو قرار تستطيع اختباره."),
      ],
      screenshots: [fasih.home, fasih.schedule, fasih.privateLessons, fasih.subscriptions],
    },
  },

  // ── Ashafaq, customer app ────────────────────────────────────────────
  {
    slug: "ashafaq-car-wash",
    title: t("Ashafaq Car Wash", "الشفق لغسيل السيارات"),
    tagline: t("Car wash company, Saudi Arabia", "شركة غسيل سيارات في السعودية"),
    description: t(
      "The customer app of a car wash company in Riyadh. People book a mobile wash or a branch visit, subscribe to packages, send a wash as a gift and pay from their phone.",
      "تطبيق العملاء لشركة غسيل سيارات في الرياض. يحجز العميل غسيلاً متنقلاً أو زيارة لفرع، ويشترك في باقة، ويهدي غسلة لشخص آخر، ويدفع من هاتفه.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "GetIt", "GoRouter", "Dio", "Firestore", "FCM", "Google Maps", "MyFatoorah", "Tamara", "sqflite", "Shorebird", "Codemagic"],
    metrics: [metric(FIGURES.ashafaqUsers, users), metric(FIGURES.ashafaqOperations, operations), metric(FIGURES.ashafaqBranches, branches)],
    icon: Smartphone,
    logo: "/images/apps/ashafaq.webp",
    glow: "#E0A21B",
    live: true,
    year: t("Jun 2025 – Present", "حزيران 2025 – حتى الآن"),
    role: flutterDeveloper,
    cover: ashafaq.home,
    secondCover: ashafaq.subscriptions,
    keywords: ["Ashafaq Car Wash", "Saudi Arabia Flutter app", "booking app Flutter", "MyFatoorah Flutter", "Tamara Flutter"],
    links: [
      { kind: "play", href: "https://play.google.com/store/apps/details?id=com.ashafaq.wash" },
      { kind: "ios", href: "https://apps.apple.com/sa/app/id6748883105" },
    ],
    caseStudy: {
      overview: t(
        "Ashafaq is a hand car wash company with 11 branches in Riyadh and a mobile service that comes to the customer. I have worked on its apps since June 2025: the customer app, the worker app and the branch app. I still ship the customer app's releases and fix what comes back from production.",
        "الشفق شركة غسيل سيارات يدوي لها 11 فرعاً في الرياض وخدمة متنقلة تصل إلى العميل. أعمل على تطبيقاتها منذ حزيران 2025: تطبيق العميل وتطبيق العامل وتطبيق الفروع. وما زلت أُصدر نسخ تطبيق العميل وأصلح ما يظهر في الإنتاج.",
      ),
      problem: t(
        "A wash can happen at a branch or at the customer's door. It can be a single booking, part of a package, a company order or a gift. Each path has its own prices, times and payment rules, and the customer should still see one simple booking.",
        "قد يكون الغسيل في فرع أو عند باب العميل. وقد يكون حجزاً واحداً أو جزءاً من باقة أو طلب شركة أو هدية. لكل مسار أسعاره ومواعيده وقواعد دفعه، ومع ذلك يجب أن يرى العميل حجزاً واحداً بسيطاً.",
      ),
      solution: t(
        "One five-step booking covers both services, from the address or branch to the final summary. Packages, custom plans, company accounts, family members, coupons and the wallet are all part of the same app. Push notifications tell the customer when the order moves.",
        "حجز واحد من خمس خطوات يغطي الخدمتين، من العنوان أو الفرع حتى الملخص الأخير. والباقات والخطط المخصصة وحسابات الشركات وأفراد العائلة والكوبونات والمحفظة كلها في التطبيق نفسه. وتخبر الإشعارات العميل عندما تتغير حالة طلبه.",
      ),
      keyFeatures: [
        block(t("Booking", "الحجز"), t("A mobile wash at a saved address or a visit to a branch, with the free time slots for that day.", "غسيل متنقل في عنوان محفوظ أو زيارة فرع، مع المواعيد المتاحة في ذلك اليوم.")),
        block(t("Packages and plans", "الباقات والخطط"), t("Ready packages, plans the customer builds, and subscriptions that count the washes left.", "باقات جاهزة، وخطط يبنيها العميل، واشتراكات تعدّ الغسلات المتبقية.")),
        block(t("Company accounts", "حسابات الشركات"), t("Bulk orders, members, company codes, reports and a company wallet.", "طلبات مجمّعة وأعضاء وأكواد شركات وتقارير ومحفظة للشركة.")),
        block(t("Payments", "الدفع"), t("The in-app wallet, MyFatoorah and Tamara, with refunds shown in the wallet.", "المحفظة داخل التطبيق وماي فاتورة وتمارا، مع عرض المبالغ المستردة في المحفظة.")),
        block(t("Gifts and family", "الهدايا والعائلة"), t("Send a wash to someone else, or share an account with family members.", "إهداء غسلة لشخص آخر، أو مشاركة الحساب مع أفراد العائلة.")),
        block(t("Arabic and English", "العربية والإنجليزية"), t("Both languages, with right-to-left layout for Arabic.", "اللغتان معاً، مع اتجاه من اليمين إلى اليسار للعربية.")),
      ],
      architecture: [
        block(t("Features in three layers", "ميزات بثلاث طبقات"), t("Each feature has its own data, domain and presentation. GetIt puts them together, and screens talk to repositories, not to the network.", "لكل ميزة data وdomain وpresentation خاصة بها. يجمعها GetIt، وتتعامل الشاشات مع الـ repositories لا مع الشبكة.")),
        block(t("One list of order states", "قائمة واحدة لحالات الطلب"), t("Pending, confirmed, accepted, on the way, processing, done, and the failure cases live in one enum, so every screen reads an order the same way.", "قيد الانتظار ومؤكد ومقبول وفي الطريق وقيد التنفيذ ومنتهٍ وحالات الفشل كلها في enum واحد، فتقرأ كل الشاشات الطلب بالطريقة نفسها.")),
        block(t("Settings from Firestore", "إعدادات من Firestore"), t("Firestore holds app settings such as the oldest supported version, so an old build can be asked to update without a new release.", "يحفظ Firestore إعدادات مثل أقدم نسخة مدعومة، فيمكن مطالبة نسخة قديمة بالتحديث دون إصدار جديد.")),
        block(t("Two ways to release", "طريقتان للإصدار"), t("Codemagic builds the iOS store version. Shorebird can deliver an urgent Dart fix without a new store release.", "يبني Codemagic نسخة iOS للمتجر. ويستطيع Shorebird إيصال إصلاح Dart عاجل دون إصدار جديد على المتجر.")),
      ],
      results: [
        metric(FIGURES.ashafaqUsers, users),
        metric(FIGURES.ashafaqOperations, operations),
        metric(FIGURES.ashafaqBranches, branches),
        metric(FIGURES.ashafaqTests, tests),
      ],
      lessonsLearned: [
        t("Explicit states paid for themselves the first time we had to trace a payment problem in production.", "الحالات الصريحة أثبتت قيمتها أول مرة احتجنا فيها إلى تتبّع مشكلة دفع في الإنتاج."),
        t("Three apps on one backend only stay manageable with a strict repository boundary. Without it, work on one app quietly breaks another.", "ثلاثة تطبيقات على خلفية واحدة لا يمكن إدارتها إلا بحدود صارمة عند الـ repository. بدونها يكسر العمل على تطبيق تطبيقاً آخر بصمت."),
      ],
      screenshots: [ashafaq.home, ashafaq.address, ashafaq.branches, ashafaq.subscriptions, ashafaq.wallet],
    },
  },

  // ── Öğrenci ──────────────────────────────────────────────────────────
  {
    slug: "ogrenci",
    title: t("Öğrenci", "Öğrenci"),
    tagline: t("Education platform, Turkey", "منصة تعليمية في تركيا"),
    description: t(
      "The student app of Öğrenci Online: the schedule, live classes, recordings, private lessons and a points wallet in one place, with a teacher side in the same app.",
      "تطبيق الطلاب لدى Öğrenci Online: الجدول والحصص المباشرة والتسجيلات والدروس الخاصة ومحفظة النقاط في مكان واحد، مع واجهة للمعلم في التطبيق نفسه.",
    ),
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "Zoom Meeting SDK", "FCM", "Secure Storage", "Codemagic"],
    metrics: [
      metric(FIGURES.ogrenciTests, tests),
      metric("3", t("Languages: Arabic, Turkish, English", "لغات: العربية والتركية والإنجليزية")),
      metric("2", t("Roles: student and teacher", "دوران: طالب ومعلم")),
    ],
    icon: Smartphone,
    logo: "/images/apps/ogrenci.webp",
    glow: "#9A5BDB",
    live: true,
    year: t("Sep 2026 – Present", "أيلول 2026 – حتى الآن"),
    role: flutterDeveloper,
    cover: ogrenci.recorded,
    secondCover: ogrenci.progress,
    keywords: ["Öğrenci Online", "student app Flutter", "Riverpod app", "live classes app", "recorded lessons app"],
    links: [
      { kind: "play", href: "https://play.google.com/store/apps/details?id=com.orangi.student" },
      { kind: "ios", href: "https://apps.apple.com/tr/app/id6807410298" },
    ],
    caseStudy: {
      overview: t(
        "Öğrenci Online is an education institution in Turkey, associated with the Fasih organisation. Its app tells a student what class is on now, what is left to watch, and when the next private lesson is. Teachers use the same app with their own screens.",
        "Öğrenci Online مؤسسة تعليمية في تركيا مرتبطة بمؤسسة فصيح. يخبر تطبيقها الطالب أي حصة تُعقد الآن، وماذا بقي للمشاهدة، ومتى الدرس الخاص القادم. ويستخدم المعلمون التطبيق نفسه بشاشاتهم الخاصة.",
      ),
      problem: t(
        "A student's day is split between live classes, recordings to finish and private lessons to book. The app has to answer one question before anything else: what do I have now?",
        "يتوزع يوم الطالب بين حصص مباشرة وتسجيلات عليه إكمالها ودروس خاصة يريد حجزها. على التطبيق أن يجيب عن سؤال واحد قبل أي شيء: ماذا عندي الآن؟",
      ),
      solution: t(
        "The home screen opens on today's class, and one tap joins it. Recordings remember where the student stopped. Private lessons are booked from a calendar of the teacher's open times, and every points movement is listed in the wallet.",
        "تُفتح الشاشة الرئيسية على حصة اليوم، وضغطة واحدة تكفي للانضمام. وتتذكر التسجيلات أين توقف الطالب. وتُحجز الدروس الخاصة من تقويم بأوقات المعلم المتاحة، وكل حركة نقاط مسجلة في المحفظة.",
      ),
      keyFeatures: [
        block(t("Join a live class", "الانضمام إلى الحصة"), t("From the home screen or the schedule, in one tap.", "من الشاشة الرئيسية أو الجدول، بضغطة واحدة.")),
        block(t("Recordings that resume", "تسجيلات تُستأنف"), t("The app saves the position in each recording and shows how much is left.", "يحفظ التطبيق موضع التوقف في كل تسجيل ويعرض كم بقي منه.")),
        block(t("Private lessons", "الدروس الخاصة"), t("Choose the subject, the teacher and an open time, then follow the request until the teacher accepts.", "اختيار المادة والمعلم ووقت متاح، ثم متابعة الطلب حتى يوافق المعلم.")),
        block(t("Attendance and reports", "الحضور والتقارير"), t("Attendance by subject, progress in each recording and monthly reports.", "الحضور حسب المادة، والتقدّم في كل تسجيل، وتقارير شهرية.")),
      ],
      architecture: [
        block(t("Riverpod by feature", "Riverpod لكل ميزة"), t("State lives in providers next to the feature that needs it, with data, domain and presentation kept apart.", "الحالة في providers بجانب الميزة التي تحتاجها، مع فصل data وdomain وpresentation.")),
        block(t("Always a way into the class", "طريق دائم إلى الحصة"), t("One piece of code decides how to join: inside the app with the Zoom SDK when it can, and through the class link when it cannot.", "جزء واحد من الكود يقرر طريقة الانضمام: داخل التطبيق عبر Zoom SDK إن أمكن، وعبر رابط الحصة إن لم يمكن.")),
        block(t("A demo mode", "وضع تجريبي"), t("The app can run on built-in sample data, so it can be shown without a real student's account.", "يمكن تشغيل التطبيق على بيانات تجريبية مدمجة، فيُعرض دون حساب طالب حقيقي.")),
        block(t("Right-to-left from the start", "اتجاه عربي من البداية"), t("Arabic, Turkish and English share the same screens, built for both directions.", "العربية والتركية والإنجليزية تتشارك الشاشات نفسها، وهي مبنية للاتجاهين.")),
      ],
      results: [
        metric(FIGURES.educationUsers, educationUsers),
        metric(FIGURES.ogrenciTests, tests),
        metric("3", languages),
        metric("2", t("Stores: Google Play and App Store", "متجران: Google Play وApp Store")),
      ],
      lessonsLearned: [
        t("A join button can't have a dead end. If the first way in fails, the app should already know the second.", "زر الانضمام لا يحتمل طريقاً مسدوداً. إذا فشل الطريق الأول فعلى التطبيق أن يعرف الثاني مسبقاً."),
        t("Coming from BLoC, Riverpod changed the syntax and not the rule: logic stays out of the widget.", "بعد BLoC، غيّر Riverpod الصياغة ولم يغيّر القاعدة: المنطق يبقى خارج الواجهة."),
      ],
      screenshots: [ogrenci.recorded, ogrenci.progress, ogrenci.recordings, ogrenci.privateLessons],
    },
  },

  // ── Ashafaq, branch app ──────────────────────────────────────────────
  {
    slug: "ashafaq-branch",
    title: t("Ashafaq Branch App", "تطبيق فروع الشفق"),
    tagline: t("Internal app, 11 branches in Riyadh", "تطبيق داخلي، 11 فرعاً في الرياض"),
    description: t(
      "The app the branch teams use to accept orders and move them through to done, including bulk orders from companies.",
      "التطبيق الذي تستخدمه فرق الفروع لقبول الطلبات ومتابعتها حتى الانتهاء، بما فيها طلبات الشركات المجمّعة.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "GoRouter", "Dio", "FCM", "Google Maps", "sqflite"],
    metrics: [metric(FIGURES.ashafaqBranches, branches), metric("4", languages), metric("5", orderStages)],
    icon: Building2,
    logo: "/images/apps/ashafaq.webp",
    glow: "#2E6BD6",
    year: t("Jan 2026 – Mar 2026", "كانون الثاني 2026 – آذار 2026"),
    role: flutterDeveloper,
    flow: [t("Confirmed", "مؤكد"), t("Accepted", "مقبول"), t("On the way", "في الطريق"), t("Processing", "قيد التنفيذ"), t("Done", "منتهٍ")],
    keywords: ["branch management app", "Flutter operations app", "Ashafaq Branch", "multi-language Flutter app"],
    links: [],
    caseStudy: {
      overview: t(
        "Ashafaq runs 11 branches in Riyadh. This app is the working tool of the people in them: it shows the orders waiting, lets the team accept one, and follows it step by step until the car is done.",
        "تشغّل الشفق 11 فرعاً في الرياض. هذا التطبيق أداة العمل اليومية للعاملين فيها: يعرض الطلبات المنتظرة، ويتيح قبول الطلب، ثم يتابعه خطوة خطوة حتى تنتهي السيارة.",
      ),
      problem: t(
        "Orders come from the customer app while the team is busy with cars. They need to see what is new, what is in progress and what comes next, without calling anyone, and in the language they read best.",
        "تصل الطلبات من تطبيق العميل والفريق مشغول بالسيارات. يحتاج إلى معرفة الجديد والجاري والتالي دون أن يتصل بأحد، وباللغة التي يقرأها أفضل.",
      ),
      solution: t(
        "Each order shows only the next valid action. New orders arrive by push notification, and the list also refreshes by itself, so a missed notification doesn't become a missed order. Bulk orders from a company appear as one group.",
        "يعرض كل طلب الخطوة التالية الصحيحة فقط. تصل الطلبات الجديدة بإشعار، وتتحدث القائمة من تلقاء نفسها أيضاً، فلا يتحول إشعار فائت إلى طلب فائت. وتظهر طلبات الشركة المجمّعة كمجموعة واحدة.",
      ),
      keyFeatures: [
        block(t("Order details", "تفاصيل الطلب"), t("Package, add-ons, car, plate and location on one screen.", "الباقة والإضافات والسيارة واللوحة والموقع في شاشة واحدة.")),
        block(t("Company orders", "طلبات الشركات"), t("Bulk orders from one company are grouped and updated together.", "طلبات الشركة الواحدة مجمّعة وتُحدَّث معاً.")),
        block(t("Notifications", "الإشعارات"), t("Push notifications for new orders, with an inbox inside the app.", "إشعارات بالطلبات الجديدة، مع صندوق لها داخل التطبيق.")),
        block(t("Four languages", "أربع لغات"), t("Arabic, English, Hindi and Bengali.", "العربية والإنجليزية والهندية والبنغالية.")),
      ],
      architecture: [
        block(t("The server owns the states", "الخادم يملك الحالات"), t("The app reads each state from the API and knows only which step may follow, so a new state on the server doesn't break older versions.", "يقرأ التطبيق كل حالة من الـ API ويعرف فقط الخطوة التي قد تليها، فلا تكسر حالة جديدة على الخادم النسخ القديمة.")),
        block(t("Required updates", "تحديثات إلزامية"), t("Firestore stores the oldest version allowed, and a device left on an older build is asked to update.", "يحفظ Firestore أقدم نسخة مسموحة، والجهاز الذي بقي على نسخة أقدم يُطلب منه التحديث.")),
      ],
      results: [
        metric(FIGURES.ashafaqBranches, branches),
        metric("4", languages),
        metric("5", orderStages),
        metric("3", monthsOfWork),
      ],
      lessonsLearned: [
        t("A work tool should feel like one screen. Every extra tap repeats with every order.", "أداة العمل يجب أن تبدو كشاشة واحدة. كل ضغطة زائدة تتكرر مع كل طلب."),
        t("Push is a hint, not a guarantee. Anything important needs a second way to arrive.", "الإشعار تنبيه وليس ضماناً. كل ما هو مهم يحتاج إلى طريق ثانٍ للوصول."),
      ],
      screenshots: [],
    },
  },

  // ── Ashafaq, worker app ──────────────────────────────────────────────
  {
    slug: "ashafaq-worker",
    title: t("Ashafaq Worker App", "تطبيق عمال الشفق"),
    tagline: t("Internal app, Saudi Arabia", "تطبيق داخلي في السعودية"),
    description: t(
      "Built from scratch for the workers who wash the cars. It takes a job from pending to completed in five steps, in the four languages the team speaks.",
      "بُني من الصفر للعمال الذين يغسلون السيارات. ينقل الطلب من الانتظار إلى الاكتمال بخمس خطوات، وبأربع لغات يتكلمها الفريق.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "REST APIs", "FCM"],
    metrics: [metric("4", languages), metric("5", orderStages), metric("2", t("Months to build", "شهران للبناء"))],
    icon: HardHat,
    logo: "/images/apps/ashafaq.webp",
    glow: "#2AA6B8",
    year: t("Jul 2025 – Aug 2025", "تموز 2025 – آب 2025"),
    role: flutterDeveloper,
    flow: [t("Pending", "قيد الانتظار"), t("Accepted", "مقبول"), t("Arrived", "وصل"), t("In progress", "قيد التنفيذ"), t("Completed", "مكتمل")],
    keywords: ["field worker app", "Arabic English Hindi Bengali Flutter", "Ashafaq Worker", "Flutter operations app"],
    links: [],
    caseStudy: {
      overview: t(
        "The worker app is the field side of Ashafaq. A worker receives a job, goes to the car, washes it and closes the job from the phone. I built it from scratch in the summer of 2025.",
        "تطبيق العامل هو الجانب الميداني من الشفق. يستلم العامل الطلب ويصل إلى السيارة ويغسلها ويغلق الطلب من هاتفه. بنيته من الصفر في صيف 2025.",
      ),
      problem: t(
        "The team speaks Arabic, English, Hindi and Bengali. An app in one language would leave part of it guessing, and a guess here means a car washed late or at the wrong address.",
        "يتكلم الفريق العربية والإنجليزية والهندية والبنغالية. تطبيق بلغة واحدة يترك جزءاً منه يخمّن، والتخمين هنا يعني سيارة تأخرت أو عنواناً خاطئاً.",
      ),
      solution: t(
        "The whole job fits five clear stages: pending, accepted, arrived, in progress, completed. Each stage has its own screen state, so the worker always knows what comes next. A notification opens the job it talks about.",
        "العمل كله في خمس مراحل واضحة: قيد الانتظار، مقبول، وصل، قيد التنفيذ، مكتمل. لكل مرحلة واجهتها، فيعرف العامل دائماً ما الخطوة التالية. والإشعار يفتح الطلب الذي يتحدث عنه.",
      ),
      keyFeatures: [
        block(t("Five stages", "خمس مراحل"), t("The job is always in exactly one stage, and only the next step can be taken.", "الطلب دائماً في مرحلة واحدة، ولا يمكن إلا الانتقال إلى الخطوة التالية.")),
        block(t("Four languages", "أربع لغات"), t("Arabic, English, Hindi and Bengali, with right-to-left layout for Arabic.", "العربية والإنجليزية والهندية والبنغالية، مع اتجاه من اليمين إلى اليسار للعربية.")),
        block(t("Job notifications", "إشعارات الطلبات"), t("A new job arrives by push and opens directly.", "يصل الطلب الجديد بإشعار ويُفتح مباشرة.")),
        block(t("Directions", "الاتجاهات"), t("The customer's location opens in the phone's maps app.", "يُفتح موقع العميل في تطبيق الخرائط على الهاتف.")),
      ],
      architecture: [
        block(t("States, not flags", "حالات لا أعلام"), t("The order lifecycle is a list of explicit states in a Bloc. There are no booleans that can contradict each other.", "دورة الطلب قائمة حالات صريحة داخل Bloc. لا توجد قيم منطقية يمكن أن تتناقض.")),
        block(t("Translations by feature", "ترجمات حسب الميزة"), t("Texts are split by feature, so adding a language stays a small change.", "النصوص مقسّمة حسب الميزة، فتبقى إضافة لغة تعديلاً صغيراً.")),
      ],
      results: [metric("4", languages), metric("5", orderStages), metric("2", t("Months to build", "شهران للبناء"))],
      lessonsLearned: [
        t("Four languages change the layout, not only the text. Line height and text length have to be planned from the first screen.", "أربع لغات تغيّر التصميم وليس النص فقط. ارتفاع السطر وطول النص يُخطَّط لهما من الشاشة الأولى."),
        t("In a field app, the notification is the front door. It should open the job, not the home page.", "في التطبيق الميداني، الإشعار هو الباب الأمامي. يجب أن يفتح الطلب لا الصفحة الرئيسية."),
      ],
      screenshots: [],
    },
  },

  // ── ShamFix ──────────────────────────────────────────────────────────
  {
    slug: "shamfix",
    title: t("ShamFix", "شام فيكس"),
    tagline: t("Home maintenance, graduation project", "صيانة منزلية، مشروع تخرج"),
    description: t(
      "Connects customers with maintenance technicians, with its own screens for each side. The customer photographs or describes the fault, and AI suggests the right service.",
      "يربط العملاء بفنيي الصيانة، ولكل طرف شاشاته. يصوّر العميل العطل أو يصفه، فيقترح الذكاء الاصطناعي الخدمة المناسبة.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "Laravel API", "Stripe", "FCM", "AI APIs"],
    metrics: [metric("2", t("Sides: customer and technician", "طرفان: عميل وفني")), metric("8", requestStatuses), metric("2", twoLanguages)],
    icon: Wrench,
    glow: "#2F9E58",
    year: t("Jan 2026 – May 2026", "كانون الثاني 2026 – أيار 2026"),
    role: t("Flutter Developer and team lead", "مطوّر Flutter وقائد الفريق"),
    cover: shamfix.home,
    keywords: ["ShamFix", "maintenance app Flutter", "AI fault diagnosis", "Stripe Flutter", "Laravel API Flutter"],
    links: [{ kind: "video", href: "https://youtu.be/n836lOuQZqg" }],
    caseStudy: {
      overview: t(
        "ShamFix was my graduation project in software engineering. The idea was mine, I led the team and I built everything in Flutter, for the customer and for the technician. A teammate built the Laravel API and the admin dashboard.",
        "شام فيكس مشروع تخرجي في هندسة البرمجيات. كانت الفكرة فكرتي، وقدتُ الفريق، وبنيتُ كل ما هو Flutter، للعميل وللفني. وبنى زميلي واجهات Laravel ولوحة التحكم.",
      ),
      problem: t(
        "Most people find a technician by asking around. They can't say what the fault is, they don't know the price in advance, and the technician arrives without the right information.",
        "يجد معظم الناس الفني بالسؤال. لا يعرفون تسمية العطل، ولا يعرفون السعر مسبقاً، ويصل الفني دون المعلومات التي يحتاجها.",
      ),
      solution: t(
        "The customer sends a photo or a short description, and the app suggests the service and fills in the request. The technician sends a price, the customer approves it, and any extra cost needs a second approval before payment.",
        "يرسل العميل صورة أو وصفاً قصيراً، فيقترح التطبيق الخدمة ويعبّئ الطلب. يرسل الفني سعراً، فيوافق العميل عليه، وأي تكلفة إضافية تحتاج إلى موافقة ثانية قبل الدفع.",
      ),
      keyFeatures: [
        block(t("Diagnosis from a photo or text", "تشخيص من صورة أو نص"), t("Photos go to an image model and text to a language model. Both return the service category.", "تذهب الصور إلى نموذج صور والنصوص إلى نموذج لغوي، وكلاهما يعيد نوع الخدمة.")),
        block(t("Prices the customer approves", "أسعار يوافق عليها العميل"), t("No work starts before the estimate is accepted, and extra costs are approved separately.", "لا يبدأ العمل قبل قبول التقدير، والتكاليف الإضافية تُقبل على حدة.")),
        block(t("Stripe and cash", "Stripe ونقداً"), t("Technicians have a wallet with commission, balance and withdrawal requests.", "للفني محفظة فيها العمولة والرصيد وطلبات السحب.")),
        block(t("Requests by distance", "طلبات حسب المسافة"), t("A technician sets a work address and a maximum distance, and sees the requests inside it.", "يحدد الفني عنوان عمله وأقصى مسافة، فيرى الطلبات ضمنها.")),
      ],
      architecture: [
        block(t("Eight request statuses", "ثماني حالات للطلب"), t("Pending, estimated, confirmed, processing, awaiting final approval and completed, plus rejected and cancelled.", "قيد الانتظار، مُسعَّر، مؤكد، قيد التنفيذ، بانتظار الموافقة النهائية، مكتمل، إضافة إلى مرفوض وملغى.")),
        block(t("AI behind the API", "الذكاء الاصطناعي خلف الـ API"), t("The mobile side only talks to Laravel, which calls the AI services. Changing a model needs no app update.", "لا يتواصل الموبايل إلا مع Laravel، وهو من يستدعي خدمات الذكاء الاصطناعي. تغيير النموذج لا يحتاج إلى تحديث التطبيق.")),
      ],
      results: [
        metric("2", t("Sides: customer and technician", "طرفان: عميل وفني")),
        metric("8", requestStatuses),
        metric("98.8%", t("Validation accuracy of the team's image model, 4 categories", "دقة نموذج الصور لدى الفريق عند التحقق، 4 فئات")),
        metric("2", twoLanguages),
      ],
      lessonsLearned: [
        t("Diagnosis works best as a suggestion the customer can change. It narrows the choice and doesn't make it.", "التشخيص ينجح أكثر كاقتراح يستطيع العميل تغييره. يضيّق الخيار ولا يتخذه بدلاً منه."),
        t("Naming every status before writing code made it easy for the mobile and backend sides to agree.", "تسمية كل حالة قبل كتابة الكود سهّلت الاتفاق بين جهة الموبايل وجهة الخلفية."),
      ],
      screenshots: [shamfix.splash, shamfix.home, shamfix.map, shamfix.addons, shamfix.pay, shamfix.providerHome, shamfix.ledger],
    },
  },

  // ── Wassi ────────────────────────────────────────────────────────────
  {
    slug: "food-delivery",
    title: t("Wassi", "وصّي"),
    tagline: t("Food delivery for Syria, client project", "توصيل طعام في سوريا، مشروع لعميل"),
    description: t(
      "A food delivery app planned for every province in Syria, built from Figma designs with a Syrian team based in Germany.",
      "تطبيق توصيل طعام مخطط لكل المحافظات السورية، بُني من تصاميم Figma مع فريق سوري مقيم في ألمانيا.",
    ),
    stack: ["Flutter", "Dart", "BLoC / Cubit", "Clean Architecture", "GoRouter", "GetIt", "Cloud Firestore", "Firebase Auth", "sqflite"],
    metrics: [metric("3", t("Sides: customer, restaurant, admin", "جهات: العميل والمطعم والإدارة")), metric("7", monthsOfWork), metric("1", oneCodebase)],
    icon: UtensilsCrossed,
    glow: "#D23B3B",
    year: t("Aug 2025 – Feb 2026", "آب 2025 – شباط 2026"),
    role: t("Flutter Developer, remote team", "مطوّر Flutter ضمن فريق عن بُعد"),
    cover: wassi.home,
    keywords: ["Wassi", "food delivery Flutter", "Cloud Firestore Flutter", "remote Flutter team"],
    links: [],
    caseStudy: {
      overview: t(
        "Wassi is a food delivery app for the Syrian market. I worked on it remotely for seven months with a Syrian team based in Germany, turning the Figma designs into a working Flutter app.",
        "وصّي تطبيق توصيل طعام للسوق السورية. عملتُ عليه عن بُعد سبعة أشهر مع فريق سوري مقيم في ألمانيا، وحوّلتُ تصاميم Figma إلى تطبيق Flutter يعمل.",
      ),
      problem: t(
        "One app had to serve three sides: the customer who orders, the restaurant that manages its menu and hours, and the admin who adds restaurants. The team worked remotely and needed to move without blocking each other.",
        "كان على تطبيق واحد أن يخدم ثلاث جهات: العميل الذي يطلب، والمطعم الذي يدير قائمته ومواعيده، والإدارة التي تضيف المطاعم. وكان الفريق يعمل عن بُعد ويحتاج إلى أن يتقدم كل فرد دون أن يعطّل غيره.",
      ),
      solution: t(
        "Each part of the app is its own feature with its own data, domain and presentation, and the role decides which screens open. Firestore holds restaurants, meals, carts and orders. Addresses are picked on a map and kept on the device too.",
        "كل جزء من التطبيق ميزة مستقلة لها data وdomain وpresentation، والدور يحدد الشاشات التي تُفتح. يحفظ Firestore المطاعم والوجبات والسلال والطلبات. ويُختار العنوان على الخريطة ويُحفظ على الجهاز أيضاً.",
      ),
      keyFeatures: [
        block(t("Ordering", "الطلب"), t("Restaurants, meals with extras, favourites, a cart and the list of orders.", "المطاعم والوجبات مع الإضافات والمفضلة والسلة وقائمة الطلبات.")),
        block(t("Restaurant side", "جهة المطعم"), t("Meals, opening hours, delivery distance and incoming orders.", "الوجبات وأوقات العمل ومسافة التوصيل والطلبات الواردة.")),
        block(t("Admin side", "جهة الإدارة"), t("Adding restaurants and editing their details from the same app.", "إضافة المطاعم وتعديل بياناتها من التطبيق نفسه.")),
        block(t("Addresses on a map", "عناوين على الخريطة"), t("Customers and restaurants both pin their location.", "يحدد العميل والمطعم موقعهما على الخريطة.")),
      ],
      architecture: [
        block(t("Interfaces around Firebase", "واجهات حول Firebase"), t("Auth, database and file storage sit behind interfaces, so features don't depend on Firebase directly.", "المصادقة وقاعدة البيانات وتخزين الملفات خلف واجهات، فلا تعتمد الميزات على Firebase مباشرة.")),
        block(t("Features as units of work", "الميزة كوحدة عمل"), t("One developer can finish a feature from screen to data without touching another's files.", "يستطيع مطوّر واحد إنهاء ميزة من الشاشة إلى البيانات دون لمس ملفات غيره.")),
      ],
      results: [metric("3", t("Sides in one app", "جهات في تطبيق واحد")), metric("7", monthsOfWork), metric("1", oneCodebase)],
      lessonsLearned: [
        t("Small, clear module boundaries are what make remote work possible. They keep code review local.", "حدود الوحدات الصغيرة والواضحة هي ما يجعل العمل عن بُعد ممكناً. تُبقي مراجعة الكود محصورة."),
      ],
      screenshots: [wassi.home, wassi.restaurant, wassi.meal, wassi.orders, wassi.complete],
    },
  },

  // ── Shifa ────────────────────────────────────────────────────────────
  {
    slug: "shifa-or-scheduling",
    title: t("Shifa", "شفاء"),
    tagline: t("Operating room scheduling, client project", "جدولة غرف العمليات، مشروع لعميل"),
    description: t(
      "A mobile app for planning a hospital's operating rooms, with separate screens for the admin, the coordinator and the surgeon.",
      "تطبيق موبايل لتنظيم غرف العمليات في مستشفى، بشاشات منفصلة للإدارة والمنسّق والجرّاح.",
    ),
    stack: ["Flutter", "Dart", "BLoC", "MVVM", "GoRouter", "Dio", "Laravel API", "Sanctum"],
    metrics: [metric("3", t("Roles", "أدوار")), metric("2", twoLanguages), metric("6", monthsOfWork)],
    icon: Stethoscope,
    glow: "#1E8E7E",
    year: t("Oct 2024 – Mar 2025", "تشرين الأول 2024 – آذار 2025"),
    role: flutterDeveloper,
    cover: shifa.schedule,
    keywords: ["Shifa app", "operating room scheduling", "healthcare Flutter app", "BLoC MVVM Flutter", "Laravel Sanctum Flutter"],
    links: [{ kind: "github", href: "https://github.com/MhdAbdAlomari/shifa-app" }],
    caseStudy: {
      overview: t(
        "Shifa schedules a hospital's operating rooms. I built the Flutter app as a client project. It works with a Laravel API that assigns rooms and surgeons and plans again when an operation runs late.",
        "شفاء نظام لجدولة غرف العمليات في مستشفى. بنيتُ تطبيق Flutter كمشروع لعميل، وهو يعمل مع Laravel API يوزع الغرف والجرّاحين ويعيد التخطيط عندما تتأخر عملية.",
      ),
      problem: t(
        "A room, a surgeon and a time have to match with no double booking, and one late operation moves every case after it. The admin, the coordinator and the surgeon each need a different view of that same schedule.",
        "يجب أن تتوافق الغرفة والجرّاح والوقت دون أي تعارض، وتأخر عملية واحدة يزيح كل ما بعدها. ويحتاج كل من الإدارة والمنسّق والجرّاح إلى رؤية مختلفة للجدول نفسه.",
      ),
      solution: t(
        "One app with three sets of screens. Each role sees only what it can act on. A coordinator or surgeon can report a delay with a reason and a new end time, then review the room changes the system suggests.",
        "تطبيق واحد بثلاث مجموعات من الشاشات، ويرى كل دور ما يستطيع التصرف به فقط. يستطيع المنسّق أو الجرّاح الإبلاغ عن تأخير مع السبب ووقت الانتهاء الجديد، ثم مراجعة تبديلات الغرف التي يقترحها النظام.",
      ),
      keyFeatures: [
        block(t("Screens by role", "شاشات حسب الدور"), t("Admin, coordinator and surgeon have their own navigation and permissions.", "للإدارة والمنسّق والجرّاح تنقّل وصلاحيات خاصة بكل منهم.")),
        block(t("Delay requests", "طلبات التأخير"), t("A delay is sent with a reason, and the app shows whether it was approved or needs review.", "يُرسل التأخير مع سببه، ويعرض التطبيق هل قُبل أم يحتاج إلى مراجعة.")),
        block(t("Schedule", "الجدول"), t("The day's operations with room, surgeon, and planned and actual times.", "عمليات اليوم مع الغرفة والجرّاح والوقت المخطط والفعلي.")),
        block(t("Arabic and English", "العربية والإنجليزية"), t("Both languages, with the layout mirrored for Arabic.", "اللغتان معاً، مع عكس التصميم للعربية.")),
      ],
      architecture: [
        block(t("BLoC in an MVVM structure", "BLoC ببنية MVVM"), t("Scheduling, operation details and delays each have their own Bloc.", "للجدولة وتفاصيل العملية والتأخيرات Bloc خاص بكل منها.")),
        block(t("Repositories over REST", "Repositories فوق REST"), t("Screens and Blocs never touch HTTP. The repository does, with a Sanctum token.", "لا تلمس الشاشات ولا الـ Blocs بروتوكول HTTP. يتولى ذلك الـ repository باستخدام رمز Sanctum.")),
      ],
      results: [metric("3", t("Roles in one app", "أدوار في تطبيق واحد")), metric("2", twoLanguages), metric("6", monthsOfWork)],
      lessonsLearned: [
        t("Permissions belong in the router and the Bloc. Once they spread through the widgets as conditions, nobody can check them.", "مكان الصلاحيات هو الموجّه والـ Bloc. إذا انتشرت كشروط داخل الواجهات فلن يستطيع أحد التحقق منها."),
        t("Right-to-left problems only show when you use the whole app in Arabic, from start to end.", "مشاكل الاتجاه العربي لا تظهر إلا عندما تستخدم التطبيق كاملاً بالعربية من أوله إلى آخره."),
      ],
      screenshots: [shifa.splash, shifa.admin, shifa.schedule, shifa.details, shifa.add, shifa.delays],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
