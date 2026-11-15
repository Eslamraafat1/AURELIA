import { arPlural, enPlural, type Bundle } from "../config";

const en = {
  meta: {
    title: "Collections",
    description:
      "Nine curated collections from AURELIA: editorial edits of destinations, stays and experiences gathered around a single idea, from Mediterranean summers to desert silence.",
  },
  eyebrow: "Curated collections",
  title: "Nine ways to leave.",
  lead: "A collection is an argument for a kind of journey. Each one gathers places, houses and hours around a single idea, with an essay to explain why they belong together.",
  volume: (n: number) => `${enPlural(n, "collection", "collections")} · edited by AURELIA`,
  featured: "The opening collection",
  sequenceTitle: "The edit",
  indexEyebrow: "Full index",
  indexTitle: "All collections, at a glance",
  indexHint: "Hover or focus a title to preview it.",
  contains: (destinations: number, stays: number, experiences: number) =>
    `${enPlural(destinations, "destination", "destinations")} · ${enPlural(stays, "stay", "stays")} · ${enPlural(experiences, "experience", "experiences")}`,
  number: (n: string, total: string) => `Collection ${n} of ${total}`,
  empty: "Collections are being edited. Please check back shortly.",
  detail: {
    allCollections: "All collections",
    essay: "The essay",
    essayBy: "Words by the AURELIA editors",
    destinations: "The places",
    destinationsTitle: "Where this collection takes you",
    stays: "The houses",
    staysTitle: "Where to sleep",
    experiences: "The hours",
    experiencesTitle: "What to do there",
    stop: (n: string, total: string) => `Stop ${n} / ${total}`,
    ctaEyebrow: "Make it yours",
    ctaTitle: "Plan a journey through these places.",
    ctaBody: "Start with the first stop, or send every destination in this collection to the planner and shape the route, dates and budget from there.",
    planFirst: "Start at the first stop",
    addAll: (n: number) => `Add all ${n} to planner`,
    addedAll: (n: number) => `${enPlural(n, "destination", "destinations")} added to your planner`,
    related: "Related collections",
    relatedTitle: "Keep reading",
  },
};

const arDest = (n: number) => arPlural(n, { zero: "لا وجهات", one: "وجهة واحدة", two: "وجهتان", few: "وجهات", many: "وجهة" });
const arStays = (n: number) => arPlural(n, { zero: "لا إقامات", one: "إقامة واحدة", two: "إقامتان", few: "إقامات", many: "إقامة" });
const arExp = (n: number) => arPlural(n, { zero: "لا تجارب", one: "تجربة واحدة", two: "تجربتان", few: "تجارب", many: "تجربة" });

const ar: typeof en = {
  meta: {
    title: "المجموعات",
    description:
      "تسع مجموعات مختارة من AURELIA: وجهات وإقامات وتجارب تلتقي حول فكرة واحدة، من صيف المتوسط إلى صمت الصحراء، ومع كل مجموعة مقالة تروي حكايتها.",
  },
  eyebrow: "مجموعات مختارة",
  title: "تسع طرائق للرحيل.",
  lead: "المجموعة دعوةٌ إلى نوع بعينه من السفر. كل واحدة تجمع أماكن وبيوتًا وساعات حول فكرة واحدة، ومعها مقالة تشرح لماذا يليق بعضها ببعض.",
  volume: (n) => `${arPlural(n, { one: "مجموعة واحدة", two: "مجموعتان", few: "مجموعات", many: "مجموعة" })} · من تحرير AURELIA`,
  featured: "مجموعة الافتتاح",
  sequenceTitle: "المختارات",
  indexEyebrow: "الفهرس الكامل",
  indexTitle: "كل المجموعات في نظرة واحدة",
  indexHint: "مرّر المؤشر على العنوان أو انتقل إليه لمعاينته.",
  contains: (destinations, stays, experiences) => `${arDest(destinations)} · ${arStays(stays)} · ${arExp(experiences)}`,
  number: (n, total) => `المجموعة ${n} من ${total}`,
  empty: "المجموعات قيد التحرير. عُد إلينا بعد قليل.",
  detail: {
    allCollections: "كل المجموعات",
    essay: "المقالة",
    essayBy: "بقلم محرّري AURELIA",
    destinations: "الأماكن",
    destinationsTitle: "إلى أين تأخذك هذه المجموعة",
    stays: "البيوت",
    staysTitle: "أين تبيت",
    experiences: "الساعات",
    experiencesTitle: "ماذا تفعل هناك",
    stop: (n, total) => `المحطة ${n} / ${total}`,
    ctaEyebrow: "اجعلها رحلتك",
    ctaTitle: "خطّط لرحلة تمرّ بهذه الأماكن.",
    ctaBody: "ابدأ بالمحطة الأولى، أو أرسل وجهات المجموعة كلها إلى المخطِّط ثم رتّب المسار والتواريخ والميزانية كما تشاء.",
    planFirst: "ابدأ من المحطة الأولى",
    addAll: (n) => (n === 2 ? "أضف الوجهتين إلى المخطِّط" : `أضف الوجهات الـ${n} للمخطِّط`),
    addedAll: (n) =>
      `أُضيفت ${arPlural(n, { one: "وجهة واحدة", two: "وجهتان", few: "وجهات", many: "وجهة" })} إلى مخطِّط رحلتك`,
    related: "مجموعات ذات صلة",
    relatedTitle: "واصل القراءة",
  },
};

export const collectionsMessages: Bundle<typeof en> = { en, ar };
