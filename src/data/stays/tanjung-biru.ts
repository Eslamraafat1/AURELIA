import type { Accommodation } from "@/lib/types";

const tanjungBiru: Accommodation = {
  slug: "tanjung-biru",
  name: { en: "Tanjung Biru", ar: "تانجونغ بيرو" },
  destinationSlug: "bali",
  type: "beach-resort",
  tagline: {
    en: "Barefoot on Jimbaran Bay, facing the sunset",
    ar: "حافي القدمين على خليج جيمباران، قبالة الغروب",
  },
  description: [
    {
      en: "Jimbaran Bay curves for four kilometres along the neck of land that joins the Bukit peninsula to the rest of Bali, and it faces due west. Tanjung Biru — the blue cape — holds the quiet southern end of it, where the sand is the colour of pale brown sugar and the fishermen still drag their painted jukung outriggers up the beach at first light. The resort is low and deliberately modest from the sea: thatched roofs, coconut palms, a line of white parasols and nothing taller than the trees.",
      ar: "ينحني خليج جيمباران أربعة كيلومترات على طول البرزخ الذي يصل شبه جزيرة بوكيت ببقية بالي، ووجهُه إلى الغرب تمامًا. و«تانجونغ بيرو»، أي الرأس الأزرق، يستأثر بطرفه الجنوبي الهادئ، حيث الرمل بلون السكّر الأسمر الفاتح، وحيث ما زال الصيادون يسحبون قوارب «الجوكونغ» الملوّنة إلى الشاطئ مع أول الضوء. والمنتجع منخفض، متواضع عن قصد حين يُرى من البحر: أسقف من القش، ونخيل جوز الهند، وصفّ من المظلات البيضاء، ولا شيء أعلى من الشجر.",
    },
    {
      en: "Behind that line are thirty-two rooms and villas set in a garden of frangipani and lotus ponds, a forty-metre pool that runs parallel to the shore, and a spa whose treatment rooms are open to the sea breeze. The architecture borrows honestly from the Balinese compound — carved paras stone gateways, walled courtyards, pavilions rather than corridors — and the staff, most of them from the village behind, greet you by name by the second morning.",
      ar: "خلف ذلك الصفّ اثنتان وثلاثون غرفة وفيلا وسط حديقة من الياسمين الهندي وبِرَك اللوتس، ومسبح بطول أربعين مترًا يمتدّ بمحاذاة الشاطئ، وسبا غُرفه مفتوحة على نسيم البحر. تستعير العمارة بأمانة من البيت الباليّ التقليدي: بوابات من حجر «باراس» المنحوت، وأفنية مسوَّرة، وأجنحة متفرقة بدل الممرّات؛ والعاملون، وأغلبهم من القرية المجاورة، ينادونك باسمك منذ الصباح الثاني.",
    },
    {
      en: "The day's event is the sunset, and the bay does it well: the sky goes from brass to rose, planes blink in toward the airport across the water, and smoke rises from the seafood grills up the beach, where snapper and prawns are cooked over coconut husks. Eat there once. The other nights, the resort's own kitchen serves the same catch at a table set in the sand. Uluwatu temple is thirty-five minutes south; the airport is fifteen.",
      ar: "حدثُ اليوم هو الغروب، والخليج يُتقنه: تنتقل السماء من النحاسي إلى الوردي، وتومض الطائرات الهابطة نحو المطار في الجهة الأخرى من الماء، ويتصاعد الدخان من مشاوي السمك على امتداد الشاطئ، حيث يُشوى الهامور الأحمر والروبيان على قشور جوز الهند. جرّبها مرة. وفي بقية الليالي يقدّم مطبخ المنتجع الصيد نفسه إلى مائدة منصوبة على الرمل. معبد أولواتو على بُعد خمس وثلاثين دقيقة جنوبًا، والمطار ربع ساعة.",
    },
  ],
  locationLabel: {
    en: "Jimbaran Bay, 15 minutes from Ngurah Rai Airport",
    ar: "خليج جيمباران، على بُعد 15 دقيقة من مطار نغوراه راي",
  },
  coords: { lat: -8.79, lng: 115.16 },
  images: [
    {
      src: "/images/stays/tanjung-biru/01.webp",
      alt: {
        en: "Curving resort pool beneath tall coconut palms on Bali's south coast, with parasols and the sea beyond",
        ar: "مسبح منتجع متعرّج تحت نخيل جوز هند باسق على ساحل بالي الجنوبي، مع مظلات والبحر من ورائه",
      },
      caption: {
        en: "Palms, water and the sea a few steps past the last sunbed.",
        ar: "نخيل وماء، والبحر على بُعد خطوات من آخر سرير استلقاء.",
      },
    },
    {
      src: "/images/stays/tanjung-biru/02.webp",
      alt: {
        en: "Sun setting over the Indian Ocean beyond an infinity pool, with frangipani branches in silhouette",
        ar: "الشمس تغرب فوق المحيط الهندي خلف مسبح لامتناهٍ، وأغصان الياسمين الهندي ظلال سوداء",
      },
      caption: {
        en: "The day's main event, seen from the water.",
        ar: "حدثُ اليوم الأهمّ، كما يُرى من الماء.",
      },
    },
    {
      src: "/images/stays/tanjung-biru/03.webp",
      alt: {
        en: "Thatched pavilion beside a blue lagoon pool edged with tropical planting at a Bali beach resort",
        ar: "جناح مسقوف بالقش بجانب مسبح أزرق تحفّه نباتات استوائية في منتجع شاطئي في بالي",
      },
      caption: {
        en: "Pavilions rather than corridors, gardens rather than lobbies.",
        ar: "أجنحة متفرقة بدل الممرّات، وحدائق بدل الأبهاء.",
      },
    },
  ],
  maxGuests: 70,
  amenities: ["beach-access", "pool", "sea-view", "spa", "restaurant", "bar", "breakfast", "yoga", "air-conditioning"],
  rating: 4.6,
  ratingLabel: {
    en: "Excellent — AURELIA editors' score",
    ar: "ممتاز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "garden-lanai",
      name: { en: "Garden Lanai Room", ar: "غرفة الحديقة" },
      description: {
        en: "Ground-floor rooms set back among the frangipani, each with a covered lanai, a daybed and a stone bathroom with a rain shower open to the sky.",
        ar: "غرف أرضية متوارية بين أشجار الياسمين الهندي، لكل منها شرفة مسقوفة وأريكة استلقاء وحمّام حجري بدُشّ مطري مفتوح على السماء.",
      },
      sleeps: 2,
      beds: { en: "1 king bed or 2 single beds", ar: "سرير كينغ أو سريران مفردان" },
      sizeSqm: 46,
      pricePerNight: 310,
    },
    {
      id: "ocean-suite",
      name: { en: "Ocean Suite", ar: "جناح المحيط" },
      description: {
        en: "Upper-floor suites under high thatch, with a separate sitting room and a deep balcony aimed squarely at the sunset. The surf is audible with the doors closed.",
        ar: "أجنحة في الطابق العلوي تحت سقف مرتفع من القش، بصالون مستقل وشرفة عميقة مصوَّبة نحو الغروب مباشرة. يُسمع الموج حتى والأبواب مغلقة.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 sofa bed", ar: "سرير كينغ وأريكة سرير" },
      sizeSqm: 72,
      pricePerNight: 520,
    },
    {
      id: "beach-pool-villa",
      name: { en: "Beach Pool Villa", ar: "فيلا الشاطئ بمسبح خاص" },
      description: {
        en: "A walled compound of two bedroom pavilions and an open living bale around a private twelve-metre pool, with a gate in the wall that opens onto the sand.",
        ar: "مجمّع مسوَّر من جناحَي نوم و«بالِه» معيشة مفتوح، حول مسبح خاص بطول اثني عشر مترًا، وفي السور بوابة تنفتح على الرمل مباشرة.",
      },
      sleeps: 4,
      beds: { en: "2 king beds", ar: "سريران كينغ" },
      sizeSqm: 210,
      pricePerNight: 980,
    },
  ],
  featured: false,
};

export default tanjungBiru;
