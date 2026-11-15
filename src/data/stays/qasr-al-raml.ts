import type { Accommodation } from "@/lib/types";

const qasrAlRaml: Accommodation = {
  slug: "qasr-al-raml",
  name: { en: "Qasr al-Raml", ar: "قصر الرمل" },
  destinationSlug: "alula",
  type: "eco-retreat",
  tagline: {
    en: "A tented camp in a sandstone canyon, lit by stars",
    ar: "مخيّم في وادٍ من الحجر الرملي، تضيئه النجوم",
  },
  description: [
    {
      en: "North of AlUla's oasis the valley splits into side canyons, each walled in sandstone that the wind has worked into towers, arches and overhangs the colour of baked bread. Qasr al-Raml — the sand palace — occupies one of them. Fifteen tents stand on timber decks against the foot of the cliff, their canvas the same tawny shade as the rock, and from the mouth of the canyon they are almost invisible until the lanterns come on at dusk.",
      ar: "شمالَ واحة العُلا يتفرّع الوادي إلى شِعاب جانبية، تحفّ كلًّا منها جدران من الحجر الرملي نحتتها الريح أبراجًا وأقواسًا ونتوءات بلون الخبز المحمَّص. وفي أحد هذه الشِّعاب يقوم «قصر الرمل»: خمس عشرة خيمة على منصّات خشبية عند قدم الجرف، قماشها بلون الصخر نفسه، حتى لا تكاد تُرى من فم الشِّعب إلى أن تُضاء الفوانيس عند الغسق.",
    },
    {
      en: "The camp was designed to leave no mark: the decks rest on the sand without foundations, power comes from a solar field hidden behind a ridge, and water is trucked in and reused on a garden of acacia and desert herbs. None of this feels like hardship. The tents have proper beds, cool air, stone basins and a shaded majlis out front; the kitchen bakes its bread in the embers, slow-cooks lamb with dried lime, and serves AlUla's own dates and citrus at every meal.",
      ar: "صُمّم المخيّم كي لا يترك أثرًا: المنصّات تستقرّ على الرمل بلا أساسات، والكهرباء تأتي من حقل شمسي متوارٍ خلف تلّة، والماء يُجلب بالصهاريج ويُعاد استعماله في ريّ حديقة من الطلح والأعشاب البرّية. ولا شيء من هذا يُشعرك بالمشقّة. في الخيام أسرّة حقيقية وهواء بارد وأحواض حجرية ومجلس ظليل عند المدخل؛ والمطبخ يخبز خبزه في الجمر، ويطهو لحم الضأن على مهل مع اللومي، ويقدّم تمر العُلا وحمضياتها مع كل وجبة.",
    },
    {
      en: "The desert sets the timetable. Mornings are for Hegra, the Nabataean tombs thirty minutes to the north, or for the mud-brick lanes of AlUla Old Town; the hot hours belong to the pool, a dark slot of water in the shade of the cliff. After dinner the lights are turned down and an astronomer points a telescope at a sky that has never met a streetlamp. The camp is open from October to April.",
      ar: "الصحراء هي التي تضع جدول اليوم. الصباح للحِجر، حيث المقابر النبطية على بُعد ثلاثين دقيقة شمالًا، أو لأزقّة البلدة القديمة المبنيّة بالطين؛ وساعات القيظ للمسبح، شقّ داكن من الماء في ظلّ الجرف. وبعد العشاء تُخفَّض الأضواء ويصوّب فلكيٌّ تلسكوبه إلى سماء لم تعرف يومًا مصباح شارع. يفتح المخيّم أبوابه من أكتوبر إلى أبريل.",
    },
  ],
  locationLabel: {
    en: "A sandstone canyon near AlUla, 30 minutes from Hegra",
    ar: "شِعب من الحجر الرملي قرب العُلا، على بُعد 30 دقيقة من الحِجر",
  },
  coords: { lat: 26.608, lng: 37.923 },
  images: [
    {
      src: "/images/stays/qasr-al-raml/01.webp",
      alt: {
        en: "Turquoise pool running between two red sandstone walls in a canyon at AlUla",
        ar: "مسبح فيروزي يمتدّ بين جدارين من الحجر الرملي الأحمر في شِعب بالعُلا",
      },
      caption: {
        en: "The pool: a slot of water in the shade of the rock.",
        ar: "المسبح: شقّ من الماء في ظلّ الصخر.",
      },
    },
    {
      src: "/images/stays/qasr-al-raml/02.webp",
      alt: {
        en: "Square plunge pool and a sunken fire-pit seat on open sand facing sandstone outcrops at AlUla",
        ar: "حوض غطس مربّع ومجلس غائر حول موقد نار على رمل مفتوح قبالة تكوينات من الحجر الرملي في العُلا",
      },
      caption: {
        en: "Water for the afternoon, fire for the night.",
        ar: "ماء للعصر، ونار للّيل.",
      },
    },
    {
      src: "/images/stays/qasr-al-raml/03.webp",
      alt: {
        en: "Row of dark tented suites on the sand at the foot of a towering sandstone cliff in AlUla",
        ar: "صفّ من الأجنحة الخيامية الداكنة على الرمل عند قدم جرف شاهق من الحجر الرملي في العُلا",
      },
      caption: {
        en: "The tents keep close to the cliff, which keeps off the wind.",
        ar: "تلتصق الخيام بالجرف، والجرف يردّ عنها الريح.",
      },
    },
  ],
  maxGuests: 34,
  amenities: ["pool", "spa", "restaurant", "breakfast", "mountain-view", "air-conditioning", "wifi", "airport-transfer"],
  rating: 4.8,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "canyon-tent",
      name: { en: "Canyon Tent", ar: "خيمة الشِّعب" },
      description: {
        en: "A canvas suite with a king bed under a peaked roof, woven Sadu cushions, an en-suite bathroom in pale stone and a deck that faces the canyon wall as it reddens in the evening.",
        ar: "جناح من القماش بسرير كينغ تحت سقف مدبَّب، ووسائد من نسيج السدو، وحمّام داخلي من الحجر الفاتح، وشرفة قبالة جدار الشِّعب وهو يحمرّ في المساء.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 46,
      pricePerNight: 540,
    },
    {
      id: "star-tent",
      name: { en: "Star Tent", ar: "خيمة النجوم" },
      description: {
        en: "At the open end of the canyon, with a roll-back roof panel over the bed, an outdoor shower behind a palm-rib screen and a fire bowl on the deck for the cold desert nights.",
        ar: "عند الطرف المفتوح من الشِّعب، بلوح في السقف يُطوى فوق السرير، ودُشّ خارجي خلف حاجز من جريد النخل، ومنقل نار على الشرفة لليالي الصحراء الباردة.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 58,
      pricePerNight: 780,
    },
    {
      id: "majlis-tent",
      name: { en: "Majlis Family Tent", ar: "خيمة المجلس العائلية" },
      description: {
        en: "Two sleeping tents joined by a carpeted majlis, with a private plunge pool sunk into the deck and a butler who brings cardamom coffee without being asked.",
        ar: "خيمتا نوم يصل بينهما مجلس مفروش بالسجاد، مع حوض غطس خاص غائر في المنصّة، ومُضيف يأتيك بالقهوة المهيَّلة من غير أن تطلب.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 110,
      pricePerNight: 1380,
    },
  ],
  featured: false,
};

export default qasrAlRaml;
