import type { Accommodation } from "@/lib/types";

const rorbuNord: Accommodation = {
  slug: "rorbu-nord",
  name: { en: "Rorbu Nord", ar: "روربو نورد" },
  destinationSlug: "lofoten",
  type: "design-hotel",
  tagline: {
    en: "Red fishermen's cabins on stilts over the Reinefjord",
    ar: "أكواخ صيادين حمراء على ركائز فوق مضيق راينه",
  },
  description: [
    {
      en: "A rorbu is a fisherman's cabin, built half on rock and half on stilts over the water so that a boat could tie up at the door. For centuries they housed the crews who rowed to Lofoten each winter for the cod. Rorbu Nord is twelve of them at Reine, on Moskenesøya, painted the traditional ox-blood red and rebuilt from the inside by a Norwegian studio with a talent for restraint: pale pine, black steel, wool, a wood stove, and one big window where a net loft door used to be.",
      ar: "«الروربو» كوخ صياد، نصفه مبنيّ على الصخر ونصفه على ركائز فوق الماء، كي يُربط القارب عند الباب. وعلى مدى قرون آوت هذه الأكواخ الطواقم التي كانت تجدّف إلى لوفوتن كل شتاء طلبًا لسمك القدّ. و«روربو نورد» اثنا عشر كوخًا منها في راينه، على جزيرة موسكينيسويا، مطليّة بالأحمر القاني التقليدي، وأعاد مكتب تصميم نرويجي بارع في الاقتصاد بناءها من الداخل: صنوبر فاتح، وفولاذ أسود، وصوف، ومدفأة حطب، ونافذة واحدة كبيرة حيث كان باب مخزن الشِّباك.",
    },
    {
      en: "Through that window the Reinefjord does its work. Granite peaks rise straight out of the sea on three sides; the water goes from pewter to green to a clear Caribbean blue over the shallows; sea eagles cross at eye level. From February to April the wooden racks along the shore are hung with cod drying into stockfish, and the whole village smells, not unpleasantly, of the trade that built it. Each cabin has its own kitchen, and the quay house serves what the boats land — skrei, halibut, king crab — at a few long tables.",
      ar: "ومن تلك النافذة يؤدّي مضيق راينه دوره. قمم من الغرانيت تنهض من البحر مباشرة على ثلاث جهات؛ والماء ينتقل من الرصاصي إلى الأخضر إلى أزرق صافٍ كأنه من الكاريبي فوق الضحاضح؛ والعُقبان البحرية تعبر في مستوى النظر. من فبراير إلى أبريل تُعلَّق على المناشر الخشبية بمحاذاة الشاطئ أسماك القدّ لتجفّ وتصير «ستوكفيش»، فتفوح القرية كلها، على نحو غير منفِّر، برائحة التجارة التي بنتها. في كل كوخ مطبخه، وبيت الرصيف يقدّم ما تُنزله القوارب، قدّ «سكراي» وهلبوت وسلطعون ملكي، إلى بضع موائد طويلة.",
    },
    {
      en: "A sauna floats at the end of the pier, with a ladder into the fjord for the brave. The stone steps up Reinebringen begin a twenty-minute walk from the door and repay the climb with the photograph everyone has seen. The midnight sun lasts from late May to mid-July; from September to early April the same sky belongs to the northern lights. Leknes airport is an hour's drive along the E10.",
      ar: "عند نهاية الرصيف ساونا عائمة، ومنها سلّم ينزل إلى المضيق لمن يجرؤ. الدرجات الحجرية الصاعدة إلى قمة راينبرينغن تبدأ على بُعد عشرين دقيقة سيرًا من الباب، وتكافئ الصاعد بالصورة التي رآها الجميع. تدوم شمس منتصف الليل من أواخر مايو إلى منتصف يوليو؛ ومن سبتمبر إلى مطلع أبريل تصير السماء نفسها ملكًا للشفق القطبي. مطار ليكنِس على بُعد ساعة بالسيارة على الطريق E10.",
    },
  ],
  locationLabel: {
    en: "Reine, Moskenesøya — 1 hour from Leknes airport",
    ar: "راينه، جزيرة موسكينيسويا — على بُعد ساعة من مطار ليكنِس",
  },
  coords: { lat: 67.932, lng: 13.089 },
  images: [
    {
      src: "/images/stays/rorbu-nord/01.webp",
      alt: {
        en: "Red rorbu cabins on the shore of the Reinefjord beneath jagged peaks and a streaked evening sky",
        ar: "أكواخ روربو حمراء على شاطئ مضيق راينه تحت قمم مسنَّنة وسماء مسائية مخطَّطة بالغيوم",
      },
      caption: {
        en: "Reine in June, when the evening light never quite ends.",
        ar: "راينه في يونيو، حين لا ينتهي ضوء المساء تمامًا.",
      },
    },
    {
      src: "/images/stays/rorbu-nord/02.webp",
      alt: {
        en: "Red fishermen's cabins on stilts over green water beneath a steep mountain in Å, Lofoten",
        ar: "أكواخ صيادين حمراء على ركائز فوق ماء أخضر تحت جبل شاهق في قرية أو بلوفوتن",
      },
      caption: {
        en: "On stilts, so a boat could tie up at the door.",
        ar: "على ركائز، كي يُربط القارب عند الباب.",
      },
    },
    {
      src: "/images/stays/rorbu-nord/03.webp",
      alt: {
        en: "Wooden racks hung with drying cod beside red cabins and snow-streaked mountains at Hamnøy",
        ar: "مناشر خشبية يتدلّى منها سمك القدّ المجفَّف بجوار أكواخ حمراء وجبال يخطّطها الثلج في هامنوي",
      },
      caption: {
        en: "April: the cod racks are full and the village smells of the sea.",
        ar: "أبريل: المناشر ممتلئة بالقدّ والقرية تفوح برائحة البحر.",
      },
    },
  ],
  maxGuests: 40,
  amenities: ["sea-view", "mountain-view", "kitchen", "fireplace", "spa", "restaurant", "breakfast", "wifi"],
  rating: 4.7,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "quay-cabin",
      name: { en: "Quay Cabin", ar: "كوخ الرصيف" },
      description: {
        en: "A one-room cabin on the inner harbour, with a bed in a panelled alcove, a compact kitchen and a bench on the quay where the morning coffee tastes of salt air.",
        ar: "كوخ من غرفة واحدة على المرفأ الداخلي، بسرير في تجويف مكسوّ بالخشب، ومطبخ صغير، ومقعد على الرصيف لقهوة الصباح بطعم هواء البحر.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 28,
      pricePerNight: 330,
    },
    {
      id: "fjord-cabin",
      name: { en: "Fjord Cabin", ar: "كوخ المضيق" },
      description: {
        en: "Out on the stilts, with water under the floorboards, two bedrooms, a full kitchen and a living room whose picture window frames the peak of Olstind.",
        ar: "على الركائز في عرض الماء، والبحر تحت ألواح الأرضية؛ غرفتا نوم، ومطبخ كامل، وغرفة معيشة تؤطّر نافذتها الواسعة قمة أولستيند.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 52,
      pricePerNight: 490,
    },
    {
      id: "skippers-loft",
      name: { en: "Skipper's Loft", ar: "علّية الربّان" },
      description: {
        en: "The largest cabin, on two floors of an old salting house: a long table for eight, a wood stove, a sleeping loft under the rafters and a private deck with a wood-fired tub.",
        ar: "أكبر الأكواخ، في طابقين من مملحة أسماك قديمة: مائدة طويلة لثمانية، ومدفأة حطب، وعلّية نوم تحت عوارض السقف، وشرفة خاصة بحوض ماء ساخن يُسخَّن بالحطب.",
      },
      sleeps: 5,
      beds: { en: "1 king bed, 3 single beds", ar: "سرير كينغ وثلاثة أسرّة مفردة" },
      sizeSqm: 78,
      pricePerNight: 720,
    },
  ],
  featured: false,
};

export default rorbuNord;
