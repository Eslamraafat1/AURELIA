import type { Accommodation } from "@/lib/types";

const tamazirtEcoLodge: Accommodation = {
  slug: "tamazirt-eco-lodge",
  name: { en: "Tamazirt Eco Lodge", ar: "نُزل تمازيرت البيئي" },
  destinationSlug: "siwa-oasis",
  type: "eco-retreat",
  tagline: {
    en: "Salt-and-clay walls, palm shade and lantern light",
    ar: "جدران من الملح والطين، وظلّ نخيل، وضوء فوانيس",
  },
  description: [
    {
      en: "Siwa builds with what the oasis provides. Kershef — blocks of rock salt from the lake shores, bound with clay — sets hard as stone, glitters faintly in the sun and keeps a room cool when it is forty degrees outside. Tamazirt, whose name is an Amazigh word for homeland, is made of it entirely: ten rooms with rounded corners and palm-trunk ceilings, gathered around a spring-fed pool on the edge of the palm groves, with the ruined mud fortress of Shali on the skyline.",
      ar: "تبني سيوة بما تجود به الواحة. «الكرشيف»، كتل من ملح البحيرات الصخري يشدّها الطين، يتصلّب كالحجر، ويلمع لمعانًا خافتًا في الشمس، ويُبقي الغرفة باردة والحرارة في الخارج أربعون درجة. و«تمازيرت»، واسمه كلمة أمازيغية تعني الوطن، مبنيّ منه كله: عشر غرف مستديرة الزوايا بأسقف من جذوع النخل، تتحلّق حول مسبح يغذّيه نبع عند طرف بساتين النخيل، وقلعة شالي الطينية المتهدّمة ترتسم على الأفق.",
    },
    {
      en: "There is electricity for hot water and little else. After dark the lodge is lit by oil lanterns and beeswax candles set in niches in the walls, and dinner is eaten on cushions around a brazier: lamb cooked for hours in a pit under the sand, molokhia, olives from the garden, and dates stuffed with almonds. There is no television and the telephone signal is unreliable. Guests usually stop reaching for their phones on the second day.",
      ar: "الكهرباء هنا للماء الساخن وقليلٍ غيره. بعد الغروب يُضاء النُّزل بفوانيس الزيت وشموع العسل الموضوعة في مشاكي الجدران، ويؤكل العشاء على الوسائد حول كانون: لحم ضأن يُطهى ساعات في حفرة تحت الرمل على طريقة «أبو مردم»، وملوخية، وزيتون من البستان، وتمر محشوّ باللوز. لا تلفاز، وإشارة الهاتف لا يُعوَّل عليها. وفي اليوم الثاني يكفّ الضيوف عادةً عن مدّ أيديهم إلى هواتفهم.",
    },
    {
      en: "The oasis fills the days without effort. Float in the salt lakes east of town, where the water is so dense you cannot sink; swim in Cleopatra's Spring in the heat of the afternoon; climb Gebel Dakrour or watch the sun go down over the lake from Fatnas. Beyond the last palms the Great Sand Sea begins. Siwa is a long road from anywhere — about eight hours from Cairo by way of Marsa Matruh — and that distance is the point.",
      ar: "تملأ الواحة الأيام بلا عناء. اطفُ في بحيرات الملح شرقَ البلدة، حيث الماء من الكثافة بحيث لا تغوص؛ واسبح في عين كليوباترا في حرّ العصر؛ واصعد جبل الدكرور، أو راقب الشمس تغيب فوق البحيرة من جزيرة فطناس. وبعد آخر نخلة يبدأ بحر الرمال الأعظم. الطريق إلى سيوة طويل من أي مكان، نحو ثماني ساعات من القاهرة عبر مرسى مطروح، وفي هذا البُعد بالذات تكمن الغاية.",
    },
  ],
  locationLabel: {
    en: "Edge of the palm groves, 10 minutes from Shali fortress",
    ar: "عند طرف بساتين النخيل، على بُعد 10 دقائق من قلعة شالي",
  },
  coords: { lat: 29.203, lng: 25.519 },
  images: [
    {
      src: "/images/stays/tamazirt-eco-lodge/01.webp",
      alt: {
        en: "Kershef lodge of salt and clay with buttressed walls and palm-beam ends beneath a pale desert cliff in Siwa",
        ar: "نُزل من الكرشيف، ملحٍ وطين، بجدران مدعَّمة وأطراف عوارض نخل بارزة تحت جرف صحراوي شاحب في سيوة",
      },
      caption: {
        en: "Kershef takes the colour of whatever stands behind it.",
        ar: "يأخذ الكرشيف لون ما يقف خلفه.",
      },
    },
    {
      src: "/images/stays/tamazirt-eco-lodge/02.webp",
      alt: {
        en: "Mud-brick buildings and young date palms on the sand beside one of Siwa's salt lakes in late light",
        ar: "مبانٍ من الطوب الطيني ونخيل فتيّ على الرمل بجوار إحدى بحيرات سيوة المالحة في ضوء آخر النهار",
      },
      caption: {
        en: "Late afternoon, when the lake turns to metal.",
        ar: "آخر العصر، حين تصير البحيرة معدنًا.",
      },
    },
    {
      src: "/images/stays/tamazirt-eco-lodge/03.webp",
      alt: {
        en: "Siwa's palm groves and low houses seen from a rocky hill, with flat-topped mesas on the desert horizon",
        ar: "بساتين نخيل سيوة وبيوتها الواطئة كما تُرى من تلّ صخري، وهضاب مسطَّحة القمم عند أفق الصحراء",
      },
      caption: {
        en: "The oasis: palms to the last well, then sand.",
        ar: "الواحة: نخيل حتى آخر بئر، ثم الرمل.",
      },
    },
  ],
  maxGuests: 22,
  amenities: ["pool", "garden", "restaurant", "breakfast", "yoga", "spa", "fireplace"],
  rating: 4.6,
  ratingLabel: {
    en: "Excellent — AURELIA editors' score",
    ar: "ممتاز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "palm-room",
      name: { en: "Palm Room", ar: "غرفة النخيل" },
      description: {
        en: "A ground-floor room opening onto the date garden, with a bed built from kershef, hand-embroidered Siwan cushions and shutters of olive wood.",
        ar: "غرفة أرضية تنفتح على بستان النخيل، بسرير مبنيّ من الكرشيف، ووسائد سيوية مطرَّزة باليد، ومصاريع من خشب الزيتون.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed or 2 single beds", ar: "سرير كوين أو سريران مفردان" },
      sizeSqm: 24,
      pricePerNight: 180,
    },
    {
      id: "salt-room",
      name: { en: "Salt Room", ar: "غرفة الملح" },
      description: {
        en: "Upstairs, with windows glazed in thin slabs of translucent rock salt that glow amber at sunset, and a roof terrace for sleeping out in the warm months.",
        ar: "في الطابق العلوي، بنوافذ من ألواح رقيقة من الملح الصخري الشفّاف تتوهّج بلون العنبر عند الغروب، وسطح للنوم في الهواء الطلق في الأشهر الدافئة.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 32,
      pricePerNight: 250,
    },
    {
      id: "dakrour-house",
      name: { en: "Dakrour House", ar: "بيت الدكرور" },
      description: {
        en: "A small kershef house of its own beyond the pool: two bedrooms, a sitting room with a fire niche, and a walled courtyard with a private spring-water basin under a fig tree.",
        ar: "بيت صغير مستقل من الكرشيف خلف المسبح: غرفتا نوم، وصالون بكوّة للنار، وفناء مسوَّر فيه حوض خاص من ماء النبع تحت شجرة تين.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 70,
      pricePerNight: 420,
    },
  ],
  featured: false,
};

export default tamazirtEcoLodge;
