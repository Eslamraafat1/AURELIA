import { arPlural, enPlural, type Bundle } from "../config";

const enDuration = (hours: number): string => {
  const whole = Math.floor(hours);
  const mins = Math.round((hours - whole) * 60);
  if (mins === 0) return enPlural(whole, "hour", "hours");
  if (whole === 0) return `${mins} minutes`;
  return `${whole} h ${mins} min`;
};

const arHours = (n: number) => arPlural(n, { one: "ساعة واحدة", two: "ساعتان", few: "ساعات", many: "ساعة" });

const arDuration = (hours: number): string => {
  const whole = Math.floor(hours);
  const mins = Math.round((hours - whole) * 60);
  if (mins === 0) return arHours(whole);
  if (whole === 0) return `${mins} دقيقة`;
  if (mins === 30) return whole === 1 ? "ساعة ونصف" : whole === 2 ? "ساعتان ونصف" : `${arHours(whole)} ونصف`;
  return `${arHours(whole)} و${mins} دقيقة`;
};

const en = {
  meta: {
    title: "Experiences",
    description:
      "Balloon dawns, tea rooms, glacier walks and long tables: curated experiences across AURELIA's destinations, each with a timed itinerary and a demo price estimate.",
  },
  eyebrow: "Experiences",
  title: "Hours you will remember by name.",
  lead: "A journey is mostly made of a few hours. These are the ones we would build a day around: small groups, good guides, and enough time to notice where you are.",
  featured: "Featured experience",
  indexLabel: "The index",
  filtersTitle: "Find your hour",
  searchLabel: "Search experiences",
  searchPlaceholder: "Search by name, place or mood…",
  categoriesLabel: "Filter by category",
  allCategories: "All",
  destinationLabel: "Destination",
  anyDestination: "Any destination",
  durationLabel: "Duration",
  durations: {
    any: "Any length",
    short: "Up to 3 hours",
    half: "Half day (3–6 hours)",
    full: "Full day or longer",
  },
  maxPrice: "Maximum price per person",
  anyPrice: "Any price",
  upToPrice: (price: string) => `Up to ${price}`,
  sortLabel: "Sort by",
  sorts: {
    featured: "Editors' order",
    priceAsc: "Price: low to high",
    priceDesc: "Price: high to low",
    durationAsc: "Shortest first",
    durationDesc: "Longest first",
    name: "Name",
  },
  found: (n: number) => (n === 0 ? "No experiences match" : `${enPlural(n, "experience", "experiences")} found`),
  clearFilters: "Clear filters",
  emptyTitle: "No experience fits that brief — yet.",
  emptyBody: "Loosen a filter, raise the price ceiling, or search for a place instead of a mood.",
  duration: enDuration,
  detail: {
    about: "The experience",
    highlights: "Highlights",
    schedule: "How the hours unfold",
    scheduleNote: "Timings are indicative and flex with season, light and weather.",
    included: "What's included",
    meetingPoint: "Meeting point",
    facts: "At a glance",
    category: "Category",
    estimateTitle: "Price estimate",
    guests: "Guests",
    guestsHint: (max: number) => `Up to ${max} per group`,
    dateLabel: "Activity date",
    chooseDate: "Choose a date",
    changeDate: "Change",
    dateRequired: "Choose a date to continue to the demo checkout.",
    line: (unit: string, guests: number) => `${unit} × ${enPlural(guests, "guest", "guests")}`,
    reserveNote: "Demo only. No payment is taken and nothing is actually reserved.",
    seeEstimate: "See estimate",
    related: "More hours like this",
    relatedEyebrow: "Keep exploring",
    destinationEyebrow: "Where it happens",
    allExperiences: "All experiences",
    gallery: "Photographs",
  },
  journey: {
    title: "Add to a journey",
    intro: "Choose one of your journeys and we'll place this experience on the day that suits it best.",
    yourJourneys: "Your journeys",
    visits: (destination: string) => `Visits ${destination}`,
    notVisits: (destination: string) => `Doesn't visit ${destination} — it will go on the lightest day`,
    already: "Already in this journey",
    noJourneys: "You have no journeys in progress yet.",
    startNew: "Start a new journey",
    startNewHint: "Start a new journey with this: the planner opens with the experience and its destination already queued.",
    added: (journey: string, day: number) => `Added to “${journey}” — day ${day}`,
    openItinerary: "Open itinerary",
    failed: "That journey has no days to add to yet.",
    queued: "Queued for your new journey",
    or: "Or",
  },
};

const ar: typeof en = {
  meta: {
    title: "التجارب",
    description:
      "شروق من سلّة منطاد، وغرف شاي، ومسير على الأنهار الجليدية، وموائد طويلة: تجارب مختارة في وجهات AURELIA، لكلٍّ منها برنامج بالساعات وتقدير سعر تجريبي.",
  },
  eyebrow: "التجارب",
  title: "ساعاتٌ ستتذكّرها بأسمائها.",
  lead: "الرحلة في معظمها بضع ساعات. وهذه هي الساعات التي نبني حولها يومًا كاملًا: مجموعات صغيرة، ومرشدون يعرفون المكان، ووقتٌ يكفي لتنتبه أين أنت.",
  featured: "تجربة مختارة",
  indexLabel: "الفهرس",
  filtersTitle: "اعثر على ساعتك",
  searchLabel: "ابحث في التجارب",
  searchPlaceholder: "ابحث باسم التجربة أو المكان أو المزاج…",
  categoriesLabel: "التصفية حسب الفئة",
  allCategories: "الكل",
  destinationLabel: "الوجهة",
  anyDestination: "أيّ وجهة",
  durationLabel: "المدة",
  durations: {
    any: "أيّ مدة",
    short: "حتى 3 ساعات",
    half: "نصف يوم (3–6 ساعات)",
    full: "يوم كامل أو أكثر",
  },
  maxPrice: "أقصى سعر للشخص",
  anyPrice: "أيّ سعر",
  upToPrice: (price) => `حتى ${price}`,
  sortLabel: "ترتيب حسب",
  sorts: {
    featured: "ترتيب المحرّرين",
    priceAsc: "السعر: من الأقل إلى الأعلى",
    priceDesc: "السعر: من الأعلى إلى الأقل",
    durationAsc: "الأقصر أولًا",
    durationDesc: "الأطول أولًا",
    name: "الاسم",
  },
  found: (n) =>
    n === 0
      ? "لا تجارب مطابقة"
      : `عُثر على ${arPlural(n, { one: "تجربة واحدة", two: "تجربتين", few: "تجارب", many: "تجربة" })}`,
  clearFilters: "مسح عوامل التصفية",
  emptyTitle: "لا تجربة تطابق هذا الوصف — بعد.",
  emptyBody: "خفّف أحد عوامل التصفية، أو ارفع سقف السعر، أو ابحث باسم مكان بدلًا من مزاج.",
  duration: arDuration,
  detail: {
    about: "عن التجربة",
    highlights: "أبرز ما فيها",
    schedule: "كيف تمضي الساعات",
    scheduleNote: "المواعيد تقريبية وتتبدّل بحسب الموسم والضوء والطقس.",
    included: "ما تشمله التجربة",
    meetingPoint: "نقطة اللقاء",
    facts: "في لمحة",
    category: "الفئة",
    estimateTitle: "تقدير السعر",
    guests: "الضيوف",
    guestsHint: (max) => `حتى ${max} في المجموعة`,
    dateLabel: "تاريخ التجربة",
    chooseDate: "اختر تاريخًا",
    changeDate: "تغيير",
    dateRequired: "اختر تاريخًا للمتابعة إلى صفحة الحجز التجريبية.",
    line: (unit, guests) => `${unit} × ${arPlural(guests, { one: "ضيف واحد", two: "ضيفان", few: "ضيوف", many: "ضيفًا" })}`,
    reserveNote: "عرض تجريبي فقط. لا تُحصَّل أي مبالغ ولا يُحجَز شيء فعليًا.",
    seeEstimate: "اعرض التقدير",
    related: "ساعات أخرى تشبهها",
    relatedEyebrow: "واصل الاستكشاف",
    destinationEyebrow: "أين تجري",
    allExperiences: "كل التجارب",
    gallery: "صور",
  },
  journey: {
    title: "أضف إلى رحلة",
    intro: "اختر إحدى رحلاتك وسنضع هذه التجربة في اليوم الأنسب لها.",
    yourJourneys: "رحلاتك",
    visits: (destination) => `تمرّ بـ${destination}`,
    notVisits: (destination) => `لا تمرّ بـ${destination} — ستُضاف إلى أخفّ الأيام برنامجًا`,
    already: "موجودة في هذه الرحلة",
    noJourneys: "ليست لديك رحلات قيد التخطيط بعد.",
    startNew: "ابدأ رحلة جديدة",
    startNewHint: "ابدأ رحلة جديدة بهذه التجربة: يُفتح المخطِّط وقد أُضيفت إليه التجربة ووجهتها.",
    added: (journey, day) => `أُضيفت إلى «${journey}» — اليوم ${day}`,
    openItinerary: "افتح البرنامج",
    failed: "هذه الرحلة بلا أيام يمكن الإضافة إليها بعد.",
    queued: "أُضيفت إلى رحلتك الجديدة",
    or: "أو",
  },
};

export const experiencesMessages: Bundle<typeof en> = { en, ar };
