import type { Accommodation } from "@/lib/types";

const mnembaReefHouse: Accommodation = {
  slug: "mnemba-reef-house",
  name: { en: "Mnemba Reef House", ar: "بيت شِعاب منيمبا" },
  destinationSlug: "zanzibar",
  type: "beach-resort",
  tagline: {
    en: "Thatch, coral stone and a lagoon that comes and goes",
    ar: "سعف وحجر مرجاني، وبحيرة ساحلية تجيء وتروح",
  },
  description: [
    {
      en: "Matemwe, on Zanzibar's north-east coast, keeps two different seas. At high tide the lagoon is knee-deep turquoise right up to the palms; six hours later it has withdrawn half a kilometre to the reef, and women from the village walk out across the flats to tend their seaweed lines. Mnemba Reef House sits on a low coral bluff above all this, fourteen bandas of whitewashed coral rag under steep makuti thatch, each turned a few degrees so that it sees the water and not its neighbour.",
      ar: "ماتيمْوي، على الساحل الشمالي الشرقي لزنجبار، تملك بحرين مختلفين. عند المدّ تمتدّ البحيرة الساحلية فيروزيةً بعمق الركبة حتى جذوع النخيل؛ وبعد ست ساعات تنحسر نصف كيلومتر إلى الشِّعاب، فتخرج نساء القرية مشيًا فوق القاع المكشوف ليتعهّدن حبال الطحالب البحرية. فوق ذلك كله، على جرف مرجاني منخفض، يقوم «بيت شِعاب منيمبا»: أربعة عشر «باندا» من الحجر المرجاني المطليّ بالأبيض تحت أسقف شاهقة من سعف «الماكوتي»، كل واحد منها منحرف بضع درجات كي يرى الماء لا جاره.",
    },
    {
      en: "Mnemba Atoll lies three kilometres offshore, a ring of reef and one sandy islet, and it is the reason divers come. The house dhow goes out most mornings: green turtles, a wall of fusiliers, and often bottlenose dolphins escorting the boat home. Those who stay ashore have the pool, a spa hut in the casuarinas, and a long lunch of grilled kingfish, coconut-and-cardamom pilau and green mango salad under the big thatch.",
      ar: "على بُعد ثلاثة كيلومترات من الشاطئ تقع جزيرة منيمبا المرجانية، حلقة من الشِّعاب وجُزيرة رملية واحدة، ومن أجلها يأتي الغوّاصون. يخرج «داو» البيت في أغلب الصباحات: سلاحف خضراء، وجدار من أسماك الفوسيلير، وكثيرًا ما ترافق الدلافين القارب في طريق العودة. أما مَن يبقى على البرّ فله المسبح، وكوخ السبا بين أشجار الكازوارينا، وغداء طويل تحت السقف الكبير: سمك كنعد مشويّ، وبيلاو بجوز الهند والهيل، وسلطة المانجو الأخضر.",
    },
    {
      en: "Evenings are lantern-lit and unhurried. The bar pours a tamarind-and-ginger cooler that tastes of the spice farms inland, the Milky Way comes out properly, and the only traffic is ngalawa outriggers setting off to fish by lamp. Stone Town is an hour and a quarter by road, far enough that nobody suggests going twice.",
      ar: "الأمسيات على ضوء الفوانيس وبلا استعجال. يقدّم البار شرابًا باردًا من التمر الهندي والزنجبيل فيه طعم مزارع التوابل في الداخل، ودرب التبّانة يسطع كما ينبغي له، ولا حركة مرور سوى قوارب «نغالاوا» الشراعية الخارجة للصيد على ضوء المصابيح. المدينة الحجرية على بُعد ساعة وربع بالسيارة، وهي مسافة كافية كي لا يقترح أحد الذهاب مرتين.",
    },
  ],
  locationLabel: {
    en: "Matemwe, facing Mnemba Atoll — 75 minutes from Stone Town",
    ar: "ماتيمْوي، قبالة جزيرة منيمبا — على بُعد 75 دقيقة من المدينة الحجرية",
  },
  coords: { lat: -5.87, lng: 39.353 },
  images: [
    {
      src: "/images/stays/mnemba-reef-house/01.webp",
      alt: {
        en: "Curve of white sand and pale turquoise lagoon at Matemwe, Zanzibar, backed by coconut palms",
        ar: "قوس من الرمل الأبيض وبحيرة ساحلية فيروزية فاتحة في ماتيمْوي بزنجبار، ومن خلفها نخيل جوز الهند",
      },
      caption: {
        en: "High tide at Matemwe, the lagoon up to the palms.",
        ar: "المدّ في ماتيمْوي، والبحيرة بالغةٌ جذوع النخيل.",
      },
    },
    {
      src: "/images/stays/mnemba-reef-house/02.webp",
      alt: {
        en: "Long blue swimming pool lined with coconut palms and shaded cabanas at a Zanzibar beach resort",
        ar: "مسبح أزرق طويل يحفّه نخيل جوز الهند وأكشاك ظليلة في منتجع شاطئي بزنجبار",
      },
      caption: {
        en: "For the hours when the sea has gone out to the reef.",
        ar: "للساعات التي ينحسر فيها البحر إلى الشِّعاب.",
      },
    },
    {
      src: "/images/stays/mnemba-reef-house/03.webp",
      alt: {
        en: "Wide white beach at Matemwe with fishing boats anchored in the shallows, seen from a garden terrace",
        ar: "شاطئ أبيض فسيح في ماتيمْوي ترسو قوارب الصيد في ضحاضحه، كما يُرى من شرفة حديقة",
      },
      caption: {
        en: "The village fleet, waiting for the evening tide.",
        ar: "أسطول القرية، في انتظار مدّ المساء.",
      },
    },
  ],
  maxGuests: 32,
  amenities: ["beach-access", "pool", "sea-view", "spa", "restaurant", "bar", "breakfast", "airport-transfer", "wifi"],
  rating: 4.8,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "makuti-banda",
      name: { en: "Makuti Banda", ar: "باندا الماكوتي" },
      description: {
        en: "A round, thatched cottage in the garden with a carved Zanzibari bed, a netted four-poster and a veranda hung with a hammock. Cooled by the trade wind and a ceiling fan.",
        ar: "كوخ مستدير مسقوف بالسعف في الحديقة، بسرير زنجباري منقوش ذي أربعة أعمدة وناموسية، وشرفة تتدلّى فيها أرجوحة شبكية. تبرّده الرياح التجارية ومروحة السقف.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 40,
      pricePerNight: 420,
    },
    {
      id: "lagoon-suite",
      name: { en: "Lagoon Suite", ar: "جناح البحيرة" },
      description: {
        en: "On the edge of the bluff, with a private plunge pool, an outdoor bath walled in coral stone, and steps that lead straight down to the sand at any state of the tide.",
        ar: "على حافة الجرف، بحوض غطس خاص، ومغطس خارجي مسوَّر بالحجر المرجاني، ودرجات تنزل إلى الرمل مباشرة أيًّا كانت حال المدّ.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 daybed", ar: "سرير كينغ وأريكة سرير" },
      sizeSqm: 68,
      pricePerNight: 640,
    },
    {
      id: "reef-house",
      name: { en: "The Reef House", ar: "بيت الشِّعاب" },
      description: {
        en: "A two-bedroom house set apart at the northern end, with its own pool, a rooftop sleep-out under the stars and a cook who will grill the morning's catch on the terrace.",
        ar: "بيت بغرفتَي نوم منعزل عند الطرف الشمالي، له مسبحه الخاص، وسطح للنوم تحت النجوم، وطاهٍ يشوي صيد الصباح على الشرفة.",
      },
      sleeps: 5,
      beds: { en: "2 king beds, 1 single bed", ar: "سريران كينغ وسرير مفرد" },
      sizeSqm: 150,
      pricePerNight: 1180,
    },
  ],
  featured: true,
};

export default mnembaReefHouse;
