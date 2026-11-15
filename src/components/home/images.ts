import type { Feeling, GeoPoint, ImageAsset } from "@/lib/types";

/** Photography owned by the home page (Wikimedia Commons; credits in src/data/credits/home__*.json). */

export const HERO_IMAGE: ImageAsset = {
  src: "/images/home/hero.webp",
  alt: {
    en: "Aerial view of Navagio Bay on Zakynthos: white limestone cliffs around a small beach with a rusted shipwreck, and sailing boats anchored on turquoise water",
    ar: "مشهد جوي لخليج نافاجيو في زاكينثوس: جروف كلسية بيضاء تحيط بشاطئ صغير عليه حطام سفينة صدئة، وقوارب شراعية راسية فوق ماء فيروزي",
  },
};

/** Navagio (Shipwreck) Bay, north-west coast of Zakynthos, Greece. */
export const HERO_COORDS: GeoPoint = { lat: 37.859, lng: 20.625 };

export const FEELING_ORDER: Feeling[] = ["stillness", "adventure", "culture", "sun", "nature"];

export const FEELING_IMAGES: Record<Feeling, ImageAsset> = {
  stillness: {
    src: "/images/home/feeling-stillness.webp",
    alt: {
      en: "A single covered boat crossing Lake Bled in blue morning mist, with the island church behind it",
      ar: "قارب مسقوف وحيد يعبر بحيرة بليد في ضباب الصباح الأزرق، وخلفه كنيسة الجزيرة",
    },
  },
  adventure: {
    src: "/images/home/feeling-adventure.webp",
    alt: {
      en: "Two roped climbers on a narrow rock ridge of the Monte Rosa massif at dawn, under red clouds",
      ar: "متسلّقان مربوطان بحبل على حافة صخرية ضيقة في كتلة مونتي روزا عند الفجر، تحت غيوم حمراء",
    },
  },
  culture: {
    src: "/images/home/feeling-culture.webp",
    alt: {
      en: "Stained-glass light falling in colour across the carpets and carved columns of the Nasir al-Mulk Mosque in Shiraz",
      ar: "ضوء الزجاج المعشّق يسقط ملوّنًا على السجاد والأعمدة المنحوتة في مسجد نصير الملك في شيراز",
    },
  },
  sun: {
    src: "/images/home/feeling-sun.webp",
    alt: {
      en: "A catamaran anchored in the clear turquoise water of Cala Macarella, Menorca, framed by pine branches",
      ar: "قارب راسٍ في مياه كالا ماكاريلا الفيروزية الصافية في منورقة، تؤطّره أغصان الصنوبر",
    },
  },
  nature: {
    src: "/images/home/feeling-nature.webp",
    alt: {
      en: "Waterfalls pouring through thick forest into an emerald lake at Plitvice Lakes, Croatia",
      ar: "شلالات تنسكب من بين غابة كثيفة في بحيرة زمردية في بحيرات بليتفيتش بكرواتيا",
    },
  },
};

export const PHILOSOPHY_IMAGE: ImageAsset = {
  src: "/images/home/philosophy.webp",
  alt: {
    en: "Long evening shadows of three camels and their riders stretched across the orange dunes of Erg Chebbi, Morocco",
    ar: "ظلال مسائية طويلة لثلاثة جمال وراكبيها تمتدّ على كثبان عرق الشبي البرتقالية في المغرب",
  },
  caption: {
    en: "Erg Chebbi, Morocco. The caravan is out of frame; its shadow is the photograph.",
    ar: "عرق الشبي، المغرب. القافلة خارج الإطار، وظلّها هو الصورة.",
  },
};

export const CTA_IMAGE: ImageAsset = {
  src: "/images/home/cta.webp",
  alt: {
    en: "Karst peaks rising out of a sea of low cloud at sunrise above Vang Vieng, Laos",
    ar: "قمم كارستية تبرز من بحر من الغيوم المنخفضة عند شروق الشمس فوق فانغ فيينغ في لاوس",
  },
};

/** Shared class for horizontal snap rails that bleed to the viewport edge on small screens. */
export const RAIL =
  "no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)]";
