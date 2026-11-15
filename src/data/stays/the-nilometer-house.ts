import type { Accommodation } from "@/lib/types";

const theNilometerHouse: Accommodation = {
  slug: "the-nilometer-house",
  name: { en: "The Nilometer House", ar: "بيت المقياس" },
  destinationSlug: "cairo",
  type: "design-hotel",
  tagline: {
    en: "A 1930s river house on Roda Island, redrawn for now",
    ar: "بيت نيلي من ثلاثينيات القرن الماضي في جزيرة الروضة، بروح اليوم",
  },
  description: [
    {
      en: "Roda is the island Cairo tends to overlook: a long, leafy strip in the Nile with the Manial Palace at one end and, at its southern tip, the Nilometer — the Abbasid column that measured the river's flood for a thousand years. The Nilometer House stands on the corniche between the two, a 1930s apartment building with rounded balconies and a terrazzo stair, stripped back and refitted by a young Cairene studio as a hotel of twenty-four rooms.",
      ar: "الروضة هي الجزيرة التي تغفل عنها القاهرة: شريط طويل وارف في النيل، في أحد طرفيه قصر المنيل، وعند رأسه الجنوبي مقياس النيل، العمود العبّاسي الذي ظلّ يقيس فيضان النهر ألف عام. وبين الاثنين، على الكورنيش، يقوم «بيت المقياس»: عمارة سكنية من الثلاثينيات بشرفات مستديرة ودرج من التيرازو، جرّدها مكتب تصميم قاهري شاب من زوائدها وأعاد تجهيزها فندقًا من أربع وعشرين غرفة.",
    },
    {
      en: "The design keeps Cairo in the room without turning it into a souvenir. Screens of turned wood filter the afternoon sun the way mashrabiya always has; the brass lamps were hammered in workshops behind al-Azhar; the bedspreads are appliqué from the Street of the Tentmakers. Everything else is calm — lime plaster, pale oak, black-and-white floors — and the windows are double-glazed, a detail anyone who has slept in this city will appreciate.",
      ar: "يُبقي التصميم على القاهرة داخل الغرفة من غير أن يحوّلها إلى تذكار. حواجز من الخشب المخروط تصفّي شمس العصر كما فعلت المشربية دائمًا؛ والمصابيح النحاسية طُرقت في ورش خلف الأزهر؛ وأغطية الأسرّة من شغل الخيامية. وما عدا ذلك هادئ كله: جصّ جيري، وبلّوط فاتح، وأرضيات بالأبيض والأسود. أما النوافذ فمزدوجة الزجاج، وهي تفصيلة يقدّرها كل مَن نام ليلة في هذه المدينة.",
    },
    {
      en: "The roof has a narrow pool, a bar that opens at five and a view upriver over feluccas and rowing crews; when the winter air is clear, the Giza pyramids show as two small triangles on the western horizon. Downstairs, the restaurant cooks the food Cairenes actually eat at home — molokhia, stuffed pigeon, a proper Alexandrian liver sandwich at midnight. Old Cairo's Coptic quarter is a ten-minute drive, the Egyptian Museum in Tahrir fifteen when the traffic is kind.",
      ar: "على السطح مسبح ضيّق، وبار يفتح في الخامسة، وإطلالة على النهر جنوبًا حيث الفلايك وفِرق التجديف؛ وحين يصفو هواء الشتاء تلوح أهرامات الجيزة مثلثين صغيرين عند الأفق الغربي. وفي الأسفل مطعم يطهو ما يأكله القاهريون في بيوتهم حقًا: ملوخية، وحمام محشي، وساندويتش كبدة إسكندراني كما يجب عند منتصف الليل. حيّ مصر القديمة القبطي على بُعد عشر دقائق بالسيارة، والمتحف المصري بالتحرير ربع ساعة إن ترفّق الزحام.",
    },
  ],
  locationLabel: {
    en: "Manial, Roda Island — 15 minutes from Tahrir Square",
    ar: "المنيل، جزيرة الروضة — على بُعد 15 دقيقة من ميدان التحرير",
  },
  coords: { lat: 30.015, lng: 31.227 },
  images: [
    {
      src: "/images/stays/the-nilometer-house/01.webp",
      alt: {
        en: "Sun low over the Nile in central Cairo, with moored river boats in the foreground and the Cairo Tower on the skyline",
        ar: "الشمس منخفضة فوق النيل في وسط القاهرة، وفي المقدمة مراكب نهرية راسية وبرج القاهرة عند الأفق",
      },
      caption: {
        en: "Five o'clock on the river, when Cairo finally exhales.",
        ar: "الخامسة مساءً على النهر، حين تتنفّس القاهرة أخيرًا.",
      },
    },
    {
      src: "/images/stays/the-nilometer-house/02.webp",
      alt: {
        en: "Wall of turned-wood mashrabiya screens and coloured glass windows glowing inside a historic Cairo house",
        ar: "جدار من مشربيات الخشب المخروط ونوافذ الزجاج الملوَّن يتوهّج داخل بيت قاهري تاريخي",
      },
      caption: {
        en: "Mashrabiya, Cairo's oldest answer to the afternoon sun.",
        ar: "المشربية، أقدم جواب قاهري على شمس العصر.",
      },
    },
    {
      src: "/images/stays/the-nilometer-house/03.webp",
      alt: {
        en: "Ornate room in the Manial Palace on Roda Island with tiled walls, gilded calligraphy and a carved lattice window",
        ar: "قاعة مزخرفة في قصر المنيل بجزيرة الروضة بجدران من القاشاني وخطّ عربي مذهَّب ونافذة من الخشب المشبَّك",
      },
      caption: {
        en: "The neighbour: Prince Mohamed Ali's palace, ten minutes up the island.",
        ar: "الجار: قصر الأمير محمد علي، على بُعد عشر دقائق شمالًا في الجزيرة.",
      },
    },
  ],
  maxGuests: 50,
  amenities: ["pool", "restaurant", "bar", "breakfast", "wifi", "air-conditioning", "airport-transfer"],
  rating: 4.5,
  ratingLabel: {
    en: "Excellent — AURELIA editors' score",
    ar: "ممتاز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "manial-room",
      name: { en: "Manial Room", ar: "غرفة المنيل" },
      description: {
        en: "Facing the quiet garden side, with a turned-wood screen at the window, a terrazzo bathroom and a reading chair under a brass lamp.",
        ar: "تطلّ على جهة الحديقة الهادئة، بحاجز من الخشب المخروط عند النافذة، وحمّام من التيرازو، وكرسي للقراءة تحت مصباح نحاسي.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 26,
      pricePerNight: 190,
    },
    {
      id: "nile-corner-room",
      name: { en: "Nile Corner Room", ar: "غرفة الزاوية النيلية" },
      description: {
        en: "The rounded corners of the building, with one of the original curved balconies over the corniche. Morning light comes off the water and onto the ceiling.",
        ar: "في الزوايا المستديرة للمبنى، بإحدى الشرفات المنحنية الأصلية فوق الكورنيش. ضوء الصباح ينعكس عن الماء ويرتسم على السقف.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 34,
      pricePerNight: 280,
    },
    {
      id: "miqyas-suite",
      name: { en: "Miqyas Suite", ar: "جناح المقياس" },
      description: {
        en: "Half of the top floor: a bedroom, a salon lined with books on Cairo, a freestanding bath by the window and a terrace long enough to follow a felucca from bridge to bridge.",
        ar: "نصف الطابق الأخير: غرفة نوم، وصالون تصطفّ على جدرانه كتب عن القاهرة، وحوض استحمام قائم بذاته عند النافذة، وشرفة تطول حتى تتابع منها فلوكة من جسر إلى جسر.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 sofa bed", ar: "سرير كينغ وأريكة سرير" },
      sizeSqm: 62,
      pricePerNight: 460,
    },
  ],
  featured: false,
};

export default theNilometerHouse;
