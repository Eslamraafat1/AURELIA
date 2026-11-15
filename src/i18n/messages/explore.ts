import { arPlural, enPlural, type Bundle } from "../config";

const en = {
  eyebrow: "The atlas — interactive",
  title: "Turn the world. Stop where it pulls you.",
  lead: "Twenty-one places we would send a friend. Spin the globe, narrow it by the way you like to travel, and open any marker for a closer look.",
  globeHint: "Drag to rotate · select a marker",
  stageLabel: "Interactive world atlas",

  filters: {
    open: "Filters",
    title: "Refine the atlas",
    intro: "Combine as many as you like. Within a group any choice may match; across groups all must.",
    active: (n: number) => (n === 0 ? "No filters applied" : enPlural(n, "filter applied", "filters applied")),
    openWithCount: (n: number) => (n === 0 ? "Open filters" : `Open filters, ${n} applied`),
    continent: "Continent",
    climate: "Climate",
    style: "Travel style",
    budget: "Budget tier",
    adventure: "Adventure level",
    interests: "Interests",
    quickInterests: "Filter by interest",
    show: (n: number) => (n === 0 ? "No destinations match" : `Show ${enPlural(n, "destination", "destinations")}`),
    remove: (label: string) => `Remove filter: ${label}`,
  },

  count: (n: number, total: number) => (n === total ? `All ${total} destinations` : `${n} of ${total} destinations`),
  emptyTitle: "Nowhere matches — yet",
  emptyBody: "That combination is rarer than any place on our atlas. Loosen one filter and the markers return.",

  list: {
    heading: "On the globe",
    featured: "Editors' selection",
    more: "Further afield",
    select: (name: string) => `Show ${name} on the globe`,
  },

  preview: {
    region: "Destination preview",
    hintEyebrow: "No place selected",
    hintTitle: "Pick a marker to open its dossier.",
    hintBody: "Each one holds a photograph, the season to go, and an honest idea of what a day there costs.",
    bestSeasons: "Best seasons",
    price: "Estimated daily cost",
    previous: "Previous destination",
    next: "Next destination",
    close: "Close preview",
    position: (i: number, total: number) => `${i} / ${total}`,
    announce: (name: string, country: string) => `Now showing ${name}, ${country}.`,
    stats: {
      destinations: "Destinations",
      continents: "Continents",
      featured: "Editors' picks",
    },
  },

  results: {
    eyebrow: "The index",
    title: "Every place, in plain sight",
    lead: "The same selection as the globe, as a list you can read at your own pace.",
    onGlobe: "Show on globe",
    onGlobeFor: (name: string) => `Show ${name} on the globe`,
    dailyCost: "Daily estimate",
  },
};

const ar: typeof en = {
  eyebrow: "الأطلس — تفاعلي",
  title: "أدِر العالم، وتوقّف حيث يشدّك.",
  lead: "إحدى وعشرون وجهة نرشّحها لصديق عزيز. أدِر الكرة الأرضية، وضيّق الاختيار بحسب طريقتك في السفر، ثم افتح أي علامة لتتعرّف إلى المكان عن قرب.",
  globeHint: "اسحب للتدوير · اختر علامة",
  stageLabel: "أطلس العالم التفاعلي",

  filters: {
    open: "التصفية",
    title: "حدّد ملامح رحلتك",
    intro: "اجمع ما شئت من الخيارات. داخل المجموعة الواحدة يكفي تطابق أحدها، وبين المجموعات يلزم تطابقها جميعًا.",
    active: (n) =>
      n === 0 ? "لا عوامل تصفية مفعّلة" : arPlural(n, { one: "عامل تصفية واحد مفعّل", two: "عاملا تصفية مفعّلان", few: "عوامل تصفية مفعّلة", many: "عامل تصفية مفعّلًا" }),
    openWithCount: (n) => (n === 0 ? "افتح عوامل التصفية" : `افتح عوامل التصفية، المفعّل منها ${n}`),
    continent: "القارة",
    climate: "المناخ",
    style: "أسلوب السفر",
    budget: "فئة الميزانية",
    adventure: "مستوى المغامرة",
    interests: "الاهتمامات",
    quickInterests: "صفِّ بحسب الاهتمام",
    show: (n) =>
      n === 0 ? "لا وجهات مطابقة" : `اعرض ${arPlural(n, { one: "وجهة واحدة", two: "وجهتين", few: "وجهات", many: "وجهة" })}`,
    remove: (label) => `أزل عامل التصفية: ${label}`,
  },

  count: (n, total) => (n === total ? `جميع الوجهات (${total})` : `${n} من ${total} وجهة`),
  emptyTitle: "لا مكان يطابق اختيارك — حتى الآن",
  emptyBody: "هذه التوليفة أندر من أي مكان على أطلسنا. خفّف أحد عوامل التصفية وستعود العلامات إلى الظهور.",

  list: {
    heading: "على الكرة الأرضية",
    featured: "اختيارات المحرّرين",
    more: "إلى أبعد من ذلك",
    select: (name) => `اعرض ${name} على الكرة الأرضية`,
  },

  preview: {
    region: "معاينة الوجهة",
    hintEyebrow: "لم تختر مكانًا بعد",
    hintTitle: "اختر علامة لتفتح ملفّ المكان.",
    hintBody: "في كل ملفّ صورة، وأنسب المواسم للزيارة، وتقدير صريح لتكلفة اليوم الواحد هناك.",
    bestSeasons: "أفضل المواسم",
    price: "التكلفة اليومية التقديرية",
    previous: "الوجهة السابقة",
    next: "الوجهة التالية",
    close: "أغلق المعاينة",
    position: (i, total) => `${i} / ${total}`,
    announce: (name, country) => `تُعرض الآن: ${name}، ${country}.`,
    stats: {
      destinations: "الوجهات",
      continents: "القارات",
      featured: "اختيارات المحرّرين",
    },
  },

  results: {
    eyebrow: "الفهرس",
    title: "كل الأماكن أمام عينيك",
    lead: "الاختيار نفسه الذي تراه على الكرة الأرضية، في قائمة تقرؤها على مهل.",
    onGlobe: "اعرض على الكرة",
    onGlobeFor: (name) => `اعرض ${name} على الكرة الأرضية`,
    dailyCost: "التقدير اليومي",
  },
};

export const exploreMessages: Bundle<typeof en> = { en, ar };
