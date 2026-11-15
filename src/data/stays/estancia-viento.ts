import type { Accommodation } from "@/lib/types";

const estanciaViento: Accommodation = {
  slug: "estancia-viento",
  name: { en: "Estancia Viento", ar: "إستانسيا فيينتو" },
  destinationSlug: "patagonia",
  type: "mountain-lodge",
  tagline: {
    en: "A sheep station at the foot of Fitz Roy",
    ar: "مزرعة أغنام عند قدم جبل فيتز روي",
  },
  description: [
    {
      en: "The wind named the place and still runs it. It comes off the Southern Patagonian Ice Field, combs the lenga forest flat and rattles the tin roofs of a sheep station that has stood in the Río de las Vueltas valley since the 1920s. Estancia Viento is that station, repaired rather than reinvented: a main house of whitewashed boards and green corrugated iron, a shearing shed turned dining room, and nine rooms whose windows look up the valley to the granite tower of Fitz Roy.",
      ar: "الريح هي التي سمّت المكان وما زالت تحكمه. تهبّ من حقل الجليد الباتاغوني الجنوبي، تمشّط غابة «اللينغا» حتى تنبطح، وتقرقع أسقف الصفيح في مزرعة أغنام قائمة في وادي نهر لاس فويلتاس منذ عشرينيات القرن الماضي. و«إستانسيا فيينتو» هي تلك المزرعة نفسها، مرمَّمة لا مُبتدَعة من جديد: بيت رئيسي من الألواح المطليّة بالأبيض والصفيح المموَّج الأخضر، وحظيرة جزّ الصوف وقد صارت قاعة طعام، وتسع غرف تنظر نوافذها صعودًا في الوادي إلى برج الغرانيت المسمّى فيتز روي.",
    },
    {
      en: "The mountain is the clock. At dawn, on a clear day, its east face goes red for ten minutes and everyone stands in the yard with a mug of mate cocido, not speaking. Then the day opens: the trail to Laguna de los Tres starts in El Chaltén, fifteen minutes down the gravel; the house gauchos ride out along the river on steady criollo horses; and the less ambitious read by the iron stove with a dog on their feet.",
      ar: "الجبل هو الساعة. عند الفجر، في يوم صافٍ، يحمرّ وجهه الشرقي عشر دقائق، فيقف الجميع في الفناء وفي يد كل منهم كوب من المتّة الساخنة، لا ينبس أحد. ثم ينفتح النهار: درب «لاغونا دي لوس تريس» يبدأ من إل تشالتين، على بُعد ربع ساعة نزولًا على طريق الحصى؛ ورعاة المزرعة يخرجون بمحاذاة النهر على خيول «الكريولو» الهادئة؛ والأقلّ طموحًا يقرؤون قرب مدفأة الحديد وكلب نائم على أقدامهم.",
    },
    {
      en: "Dinner is at one long table. Lamb is roasted whole on an iron cross beside an open fire, the way it is done across the south, and comes with chimichurri, potatoes from the garden and a Malbec from Mendoza; there is calafate-berry ice cream afterwards. The season runs from October to April. El Calafate's airport is three hours away across the steppe, and the signal gives out long before you arrive.",
      ar: "العشاء على مائدة طويلة واحدة. يُشوى الخروف كاملًا على صليب حديدي بجانب نار مكشوفة، كما هي العادة في الجنوب كله، ويُقدَّم مع صلصة التشيميتشوري وبطاطا من البستان ونبيذ مالبِك من مندوزا؛ وبعده مثلّجات توت الكالافاته. يمتدّ الموسم من أكتوبر إلى أبريل. مطار إل كالافاته على بُعد ثلاث ساعات عبر السهوب، وإشارة الهاتف تنقطع قبل وصولك بزمن طويل.",
    },
  ],
  locationLabel: {
    en: "Río de las Vueltas valley, 15 minutes from El Chaltén",
    ar: "وادي نهر لاس فويلتاس، على بُعد 15 دقيقة من إل تشالتين",
  },
  coords: { lat: -49.331, lng: -72.886 },
  images: [
    {
      src: "/images/stays/estancia-viento/01.webp",
      alt: {
        en: "Low red-roofed estancia buildings sheltered by poplars on the Patagonian steppe, with snow-covered mountains behind",
        ar: "مباني مزرعة منخفضة بأسقف حمراء تحتمي بأشجار الحور في سهوب باتاغونيا، ومن خلفها جبال يكسوها الثلج",
      },
      caption: {
        en: "Poplars are planted for one reason here: the wind.",
        ar: "يُزرع الحور هنا لسبب واحد: الريح.",
      },
    },
    {
      src: "/images/stays/estancia-viento/02.webp",
      alt: {
        en: "Granite spires of Fitz Roy rising above a blue lake and forested hills near El Chaltén",
        ar: "أبراج فيتز روي الغرانيتية تعلو بحيرة زرقاء وتلالًا تكسوها الغابة قرب إل تشالتين",
      },
      caption: {
        en: "Fitz Roy, the clock by which the estancia keeps time.",
        ar: "فيتز روي، الساعة التي تضبط المزرعة وقتها عليها.",
      },
    },
    {
      src: "/images/stays/estancia-viento/03.webp",
      alt: {
        en: "Angora goats and llamas grazing golden steppe above a wooden corral of horses, with bare hills beyond",
        ar: "ماعز أنغورا ولامات ترعى سهبًا ذهبيًا فوق حظيرة خشبية للخيل، ومن ورائها تلال جرداء",
      },
      caption: {
        en: "Still a working station, and the animals have right of way.",
        ar: "ما زالت مزرعة عاملة، وللدوابّ حقّ المرور أولًا.",
      },
    },
  ],
  maxGuests: 22,
  amenities: ["mountain-view", "fireplace", "restaurant", "bar", "breakfast", "hot-tub", "garden", "airport-transfer"],
  rating: 4.6,
  ratingLabel: {
    en: "Excellent — AURELIA editors' score",
    ar: "ممتاز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "shearers-room",
      name: { en: "Shearer's Room", ar: "غرفة جزّاز الصوف" },
      description: {
        en: "In the old shearers' quarters across the yard: tongue-and-groove walls, an iron bedstead, wool blankets woven in Chubut and a window onto the corrals.",
        ar: "في مساكن الجزّازين القديمة قبالة الفناء: جدران من الألواح المتداخلة، وسرير حديدي، وبطانيات صوف منسوجة في تشوبوت، ونافذة على حظائر الماشية.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed or 2 single beds", ar: "سرير كوين أو سريران مفردان" },
      sizeSqm: 20,
      pricePerNight: 310,
    },
    {
      id: "fitz-roy-room",
      name: { en: "Fitz Roy Room", ar: "غرفة فيتز روي" },
      description: {
        en: "In the main house, with a bay window framing the whole massif from Cerro Torre to Fitz Roy, a claw-foot bath and an armchair placed where the view is best.",
        ar: "في البيت الرئيسي، بنافذة بارزة تؤطّر السلسلة كلها من سيرّو تورّي إلى فيتز روي، وحوض استحمام بقوائم نحاسية، وكرسي وثير وُضع حيث المشهد أجمل.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 30,
      pricePerNight: 460,
    },
    {
      id: "puestero-cabin",
      name: { en: "Puestero's Cabin", ar: "كوخ الراعي" },
      description: {
        en: "A two-room herdsman's hut by the river, five minutes' walk from the house, with a wood stove, a sleeping loft for children and a wood-fired hot tub on the bank.",
        ar: "كوخ راعٍ من غرفتين على ضفة النهر، على بُعد خمس دقائق سيرًا من البيت، بمدفأة حطب، وعلّية نوم للأطفال، وحوض ماء ساخن يُسخَّن بالحطب على الضفة.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 52,
      pricePerNight: 720,
    },
  ],
  featured: false,
};

export default estanciaViento;
