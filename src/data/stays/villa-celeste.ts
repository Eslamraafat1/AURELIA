import type { Accommodation } from "@/lib/types";

const villaCeleste: Accommodation = {
  slug: "villa-celeste",
  name: { en: "Villa Celeste", ar: "فيلا تشيليستي" },
  destinationSlug: "amalfi-coast",
  type: "private-villa",
  tagline: {
    en: "A whitewashed house above the sea, facing the sunset",
    ar: "بيت أبيض معلّق فوق البحر، وجهُه إلى الغروب",
  },
  description: [
    {
      en: "Praiano is the village the coast road forgets to stop in, which is exactly its appeal. Villa Celeste sits on its western flank, ninety-one steps below the road, a 1920s fisherman's house grown over three terraces: one for the lemon pergola, one for the pool, one for the long table where dinner happens. From all of them the view is the same and never the same — Positano stacked on its cliff to the right, the Li Galli islets straight ahead, and Capri appearing only when the haze lifts.",
      ar: "برايانو هي القرية التي ينسى طريق الساحل أن يتوقف عندها، وفي ذلك بالذات سرّ جاذبيتها. على سفحها الغربي، وعلى بُعد إحدى وتسعين درجة نزولًا من الطريق، تقوم فيلا تشيليستي: بيت صيّاد من عشرينيات القرن الماضي تمدّد على ثلاث مصاطب؛ واحدة لعريشة الليمون، وأخرى للمسبح، وثالثة للمائدة الطويلة التي يُقام عليها العشاء. والمشهد من جميعها واحد ولا يتكرر: بوزيتانو متراصّة على جرفها يمينًا، وجُزر لي غالّي قبالتك، وكابري لا تظهر إلا حين ينقشع الضباب.",
    },
    {
      en: "Inside, the floors are hand-painted Vietri majolica in faded blues, the ceilings are vaulted and limewashed, and the shutters stay open because there is nobody to overlook you. The kitchen is yours, but most guests hand it to Assunta, the house cook, who shops in the morning at Marina di Praia and decides the menu from what the boats brought in — scialatielli with clams, grilled pezzogna, a lemon delizia that she will not give the recipe for.",
      ar: "في الداخل أرضيات من خزف فييتري المرسوم باليد بدرجات زرقاء باهتة، وأسقف معقودة مطليّة بالجير، ومصاريع تبقى مفتوحة لأن لا أحد يطلّ عليك. المطبخ لك، غير أن أغلب الضيوف يسلّمونه إلى أسّونتا، طاهية البيت، التي تتسوّق صباحًا من مارينا دي برايا وتقرّر قائمة الطعام بحسب ما جاءت به القوارب: معكرونة «شالاتييلّي» بالمحار، وسمك «بيتزونيا» مشويّ، وحلوى «ديليتسيا» بالليمون ترفض أن تبوح بسرّها.",
    },
    {
      en: "Praiano faces west, so the evening light arrives late and stays long; the tiled dome of San Gennaro turns gold a few minutes before the sea does. The Path of the Gods begins up a stairway behind the village, the beach at Gavitella is 400 steps down, and a boat can collect you from the jetty there. The villa is taken whole or by the suite, and never by more than eight people.",
      ar: "تتّجه برايانو نحو الغرب، فيصل ضوء المساء متأخرًا ويطيل المكوث؛ وقبّة كنيسة سان جينّارو المكسوّة بالخزف تتذهّب قبل البحر بدقائق. «درب الآلهة» يبدأ من سلّم حجري خلف القرية، وشاطئ غافيتيلّا على بُعد 400 درجة نزولًا، ومن رصيفه الصغير يمكن لقارب أن يقلّك. تُحجز الفيلا كاملة أو جناحًا جناحًا، ولا تستقبل أكثر من ثمانية ضيوف.",
    },
  ],
  locationLabel: {
    en: "Praiano, 15 minutes by road from Positano",
    ar: "برايانو، على بُعد 15 دقيقة بالسيارة من بوزيتانو",
  },
  coords: { lat: 40.612, lng: 14.525 },
  images: [
    {
      src: "/images/stays/villa-celeste/01.webp",
      alt: {
        en: "Infinity pool edged by a lawn, with the Li Galli islets on a hazy sea beyond",
        ar: "مسبح لامتناهٍ تحفّه مرجة خضراء، ومن ورائه جُزر لي غالّي في بحر يغشاه الضباب",
      },
      caption: {
        en: "The pool terrace, with the Li Galli islets straight ahead.",
        ar: "مصطبة المسبح، وجُزر لي غالّي قبالتها مباشرة.",
      },
    },
    {
      src: "/images/stays/villa-celeste/02.webp",
      alt: {
        en: "The church of San Gennaro in Praiano with its majolica-tiled dome and bell tower above the sea",
        ar: "كنيسة سان جينّارو في برايانو بقبّتها المكسوّة بالمايوليكا وبرج أجراسها فوق البحر",
      },
      caption: {
        en: "San Gennaro's tiled dome, five minutes' walk from the gate.",
        ar: "قبّة سان جينّارو الخزفية، على بُعد خمس دقائق سيرًا من البوابة.",
      },
    },
    {
      src: "/images/stays/villa-celeste/03.webp",
      alt: {
        en: "White houses of Praiano stepping down a steep green headland to the Tyrrhenian Sea",
        ar: "بيوت برايانو البيضاء تنحدر على رأس أخضر شديد الانحدار نحو البحر التيراني",
      },
      caption: {
        en: "Praiano, terraced between the mountain and the water.",
        ar: "برايانو، مدرَّجة بين الجبل والماء.",
      },
    },
  ],
  maxGuests: 8,
  amenities: ["pool", "sea-view", "private-chef", "kitchen", "garden", "breakfast", "wifi", "air-conditioning", "airport-transfer"],
  rating: 4.9,
  ratingLabel: {
    en: "Exceptional — AURELIA editors' score",
    ar: "استثنائي — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "lemon-garden-room",
      name: { en: "Lemon Garden Room", ar: "غرفة حديقة الليمون" },
      description: {
        en: "On the lowest terrace, with French doors opening straight under the pergola. Cool in August, scented with blossom in May, and the closest room to the pool.",
        ar: "في المصطبة السفلى، بأبواب زجاجية تنفتح مباشرة تحت العريشة. باردة في أغسطس، معطّرة بزهر الليمون في مايو، وهي الأقرب إلى المسبح.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 32,
      pricePerNight: 720,
    },
    {
      id: "maiolica-suite",
      name: { en: "Maiolica Suite", ar: "جناح المايوليكا" },
      description: {
        en: "The original bedroom of the house, with its 1920s tiled floor intact, a vaulted ceiling and a private balcony just wide enough for two chairs and a bottle of Furore white.",
        ar: "غرفة النوم الأصلية للبيت، بأرضيتها الخزفية التي لم تُمسّ منذ العشرينيات، وسقف معقود، وشرفة خاصة تتّسع بالكاد لكرسيّين وزجاجة من نبيذ فورورِه الأبيض.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 44,
      pricePerNight: 940,
    },
    {
      id: "celeste-suite",
      name: { en: "Celeste Suite", ar: "جناح تشيليستي" },
      description: {
        en: "The whole top floor: a bedroom, a second twin room under the eaves, a sitting room with a writing desk, and a roof terrace with an outdoor shower and nothing above it but swifts.",
        ar: "الطابق العلوي بأكمله: غرفة نوم رئيسية، وغرفة ثانية بسريرين تحت السقف المائل، وصالون بمكتب للكتابة، وسطح فيه دُشّ في الهواء الطلق ولا شيء فوقه سوى طيور السنونو.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 78,
      pricePerNight: 1650,
    },
  ],
  featured: true,
};

export default villaCeleste;
