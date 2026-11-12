import type { Accommodation } from "@/lib/types";

const blackSandLodge: Accommodation = {
  slug: "black-sand-lodge",
  name: { en: "Black Sand Lodge", ar: "نُزل الرمال السوداء" },
  destinationSlug: "iceland",
  type: "design-hotel",
  tagline: {
    en: "Charred timber, turf roofs and the North Atlantic",
    ar: "خشب محروق وأسقف من العشب، والمحيط الأطلسي الشمالي",
  },
  description: [
    {
      en: "On Iceland's south coast the land runs out in a beach of crushed basalt, and the next thing south is Antarctica. Black Sand Lodge lies low in the lyme grass just west of Vík, a row of long sheds clad in charred larch and roofed in turf, built to disappear into the slope the way the old farmhouses did. From the road you might miss it. From inside, each room is a single wall of glass aimed at the Reynisdrangar sea stacks and whatever weather is on its way.",
      ar: "على الساحل الجنوبي لآيسلندا تنتهي اليابسة بشاطئ من البازلت المسحوق، وما بعده جنوبًا ليس سوى القارة القطبية. يربض «نُزل الرمال السوداء» منخفضًا بين أعشاب الكثبان غربَ فيك مباشرة: صفّ من العنابر الطويلة المكسوّة بخشب الأرزية المحروق والمسقوفة بالعشب، بُنيت لتذوب في المنحدر كما كانت تفعل بيوت المزارع القديمة. قد لا تلحظه من الطريق. أما من الداخل فكل غرفة جدار واحد من الزجاج مصوَّب نحو صخور رينيسدرانغار البحرية وما يحمله الأفق من طقس.",
    },
    {
      en: "The interiors are spare and warm: lava-stone floors heated from below, wool blankets from a mill in the north, birch plywood, one very good chair. The kitchen works with what the south coast gives — Arctic char, lamb that grazed the hills behind the house, rye bread baked slowly in geothermal ground, skyr with crowberries — and the bar has a serious shelf of Icelandic gin and a fire that is lit every day of the year.",
      ar: "الداخل متقشّف ودافئ: أرضيات من حجر الحمم تُدفَّأ من تحتها، وبطانيات صوف من مغزل في الشمال، وخشب بتولا، وكرسي واحد ممتاز. يعمل المطبخ بما يجود به الساحل الجنوبي: سمك الشار القطبي، ولحم خراف رعت التلال خلف البيت، وخبز الجاودار المخبوز على مهل في أرض حرارية، و«سكير» مع توت الغراب؛ وفي البار رفّ جادّ من الجِن الآيسلندي ونار تُوقد كل يوم من أيام السنة.",
    },
    {
      en: "Three geothermal tubs and a sauna sit in the dunes, a short cold dash from the door. Between September and March the staff will knock, if you ask them to, when the aurora appears. Reynisfjara and its basalt columns are ten minutes away, the Dyrhólaey arch twenty, and the ice of Mýrdalsjökull hangs above the whole scene. Reykjavík is two and a half hours west on the ring road.",
      ar: "ثلاثة أحواض حرارية وساونا تتوزّع بين الكثبان، على بُعد ركضة قصيرة باردة من الباب. وبين سبتمبر ومارس يطرق العاملون بابك، إن طلبت، حين يظهر الشفق القطبي. شاطئ رينيسفيارا وأعمدته البازلتية على بُعد عشر دقائق، وقوس ديرهولايه عشرين دقيقة، وجليد ميردالسيوكل معلّق فوق المشهد كله. أما ريكيافيك فعلى بُعد ساعتين ونصف غربًا على الطريق الدائري.",
    },
  ],
  locationLabel: {
    en: "Near Vík í Mýrdal, 2.5 hours from Reykjavík",
    ar: "قرب فيك إي ميردال، على بُعد ساعتين ونصف من ريكيافيك",
  },
  coords: { lat: 63.419, lng: -19.006 },
  images: [],
  maxGuests: 38,
  amenities: ["restaurant", "bar", "breakfast", "hot-tub", "spa", "fireplace", "sea-view", "mountain-view", "wifi"],
  rating: 4.8,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "moss-room",
      name: { en: "Moss Room", ar: "غرفة الطحلب" },
      description: {
        en: "Facing inland, toward green cliffs where fulmars nest and the light changes by the minute. A window seat the length of the room and blackout blinds for the summer nights.",
        ar: "تطلّ على الداخل، نحو جروف خضراء تعشّش فيها طيور الفُلمار ويتبدّل ضوؤها كل دقيقة. مقعد نافذة بطول الغرفة، وستائر معتمة لليالي الصيف البيضاء.",
      },
      sleeps: 2,
      beds: { en: "1 king bed or 2 single beds", ar: "سرير كينغ أو سريران مفردان" },
      sizeSqm: 26,
      pricePerNight: 340,
    },
    {
      id: "basalt-room",
      name: { en: "Basalt Room", ar: "غرفة البازلت" },
      description: {
        en: "Sea-facing, with floor-to-ceiling glass, a bed set square to the horizon and a deep tub from which the surf line and the sea stacks stay in view.",
        ar: "قبالة البحر، بزجاج من الأرض إلى السقف، وسرير موضوع قبالة الأفق تمامًا، وحوض عميق لا يغيب عنه خطّ الموج ولا الصخور البحرية.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 32,
      pricePerNight: 470,
    },
    {
      id: "aurora-suite",
      name: { en: "Aurora Suite", ar: "جناح الشفق" },
      description: {
        en: "The end of the last shed: a bedroom with a glazed roof panel over the bed, a sitting room with a wood stove, and a private geothermal tub on a deck sheltered from the wind.",
        ar: "في نهاية العنبر الأخير: غرفة نوم بلوح زجاجي في السقف فوق السرير، وصالون بمدفأة حطب، وحوض حراري خاص على شرفة محميّة من الريح.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 1 double sofa bed", ar: "سرير كينغ وأريكة سرير مزدوجة" },
      sizeSqm: 58,
      pricePerNight: 790,
    },
  ],
  featured: true,
};

export default blackSandLodge;
