import type { Experience } from "@/lib/types";

const icelandGlacierHike: Experience = {
  slug: "iceland-glacier-hike",
  title: {
    en: "On the Ice: A Glacier Walk at Skaftafell",
    ar: "فوق الجليد: مسير على نهر جليدي في سكافتافيل",
  },
  destinationSlug: "iceland",
  category: "adventure",
  summary: {
    en: "Strap on crampons and walk up an outlet glacier of Vatnajökull with a certified guide, through ash-striped ridges, blue crevasses and meltwater channels, below Iceland's highest peak.",
    ar: "تثبّت المسامير الجليدية في حذائك وتصعد مع مرشدة معتمدة لسانًا جليديًا من فاتنايوكل، بين حواف يخطّها الرماد البركاني وشقوق زرقاء وقنوات ماء ذائب، تحت أعلى قمم آيسلندا.",
  },
  description: [
    {
      en: "From the road the glacier looks like a still photograph, a grey-white tongue lying in its valley. Stand on it and you find it is moving, talking, working. Meltwater runs in bright threads across the surface and disappears down blue shafts with a sound like a distant tap. Somewhere under your boots the ice creaks as it shoulders forward a few centimetres, as it will again tomorrow.",
      ar: "من الطريق يبدو النهر الجليدي صورة ساكنة: لسان أبيض رمادي ممدّد في واديه. قف عليه فتجده يتحرك ويتكلم ويعمل. الماء الذائب يجري خيوطًا لامعة على السطح ثم يختفي في آبار زرقاء بصوت يشبه صنبورًا بعيدًا. وفي مكان ما تحت حذائك يئنّ الجليد وهو يدفع بكتفه بضعة سنتيمترات إلى الأمام، كما سيفعل غدًا.",
    },
    {
      en: "Sigrún has guided on Vatnajökull's outlet glaciers for twelve winters and summers. At the edge of the ice she fits your crampons, shows you the flat-footed walk that makes them bite, and then leads up between ridges banded black with ash from old eruptions. She cuts steps where the slope steepens, anchors a rope so you can lean out over a moulin and look down into colour that has no name on land, and fills your bottle from a stream that was snow before the settlement of Iceland.",
      ar: "تعمل سيغرون مرشدةً على ألسنة فاتنايوكل الجليدية منذ اثني عشر شتاءً وصيفًا. عند حافة الجليد تثبّت لك المسامير، وتريك المشية المسطّحة القدم التي تجعلها تعضّ، ثم تتقدّمك صعودًا بين حواف تحزّمها خطوط سوداء من رماد ثورانات قديمة. تنحت درجات حيث يشتدّ الانحدار، وتثبّت حبلًا لتميل فوق بئر جليدية وتحدّق في لون لا اسم له على اليابسة، وتملأ قارورتك من جدول كان ثلجًا قبل أن يستوطن الناس آيسلندا.",
    },
    {
      en: "The route changes week by week as the ice does, and the walk is suited to anyone comfortable on a three-hour hill hike. From the turnaround point you look up at the icefall spilling from Öræfajökull, whose rim carries Hvannadalshnúkur, at 2,110 metres the roof of the country, and back down across the black outwash plain to the sea. Sigrún will also show you the markers where the glacier's snout stood ten and twenty years ago. It is a long walk between them.",
      ar: "يتغيّر المسار أسبوعًا بعد أسبوع كما يتغيّر الجليد، والمسير يناسب كل من يرتاح لنزهة جبلية من ثلاث ساعات. من نقطة العودة ترفع بصرك إلى الشلّال الجليدي المنحدر من أورايفايوكل، الذي تحمل حافته قمة هفانادالسهنوكور، سقف البلاد على ارتفاع 2110 أمتار، ثم تنظر خلفك عبر السهل الأسود إلى البحر. وستريك سيغرون أيضًا العلامات التي كان يقف عندها طرف النهر الجليدي قبل عشر سنين وعشرين. والمسافة بينها طويلة.",
    },
  ],
  durationHours: 4.5,
  groupSizeMax: 8,
  pricePerPerson: 165,
  images: [
    {
      src: "/images/experiences/iceland-glacier-hike/01.webp",
      alt: {
        en: "A small group of hikers with ice axes, dark against a white sky, crossing the crest of a grey, ash-dusted glacier at Skaftafell above a deep crack in the ice",
        ar: "مجموعة صغيرة من المشاة بفؤوس الجليد، داكنين قبالة سماء بيضاء، يعبرون حافة نهر جليدي رمادي يكسوه الرماد في سكافتافيل فوق شقّ عميق في الجليد",
      },
      caption: {
        en: "Small figures, old ice: the scale only makes sense once you are on it.",
        ar: "أشخاص صغار وجليد عتيق: لا يُدرَك المقياس إلا حين تقف عليه.",
      },
    },
    {
      src: "/images/experiences/iceland-glacier-hike/02.webp",
      alt: {
        en: "A glacier tongue ending in a meltwater lagoon dotted with ice, seen from a green slope at Skaftafell with snow-streaked mountains behind",
        ar: "لسان جليدي ينتهي ببحيرة ماء ذائب تتناثر فيها قطع الجليد، كما يُرى من سفح أخضر في سكافتافيل وخلفه جبال تخطّها الثلوج",
      },
      caption: {
        en: "Where the ice ends: a lagoon that was not on the map a generation ago.",
        ar: "حيث ينتهي الجليد: بحيرة لم تكن على الخريطة قبل جيل واحد.",
      },
    },
  ],
  highlights: [
    {
      en: "Around three hours on the ice of a Vatnajökull outlet glacier",
      ar: "نحو ثلاث ساعات على جليد أحد ألسنة فاتنايوكل",
    },
    {
      en: "Crevasses, moulins and ash bands explained by a certified glacier guide",
      ar: "شقوق وآبار جليدية وأحزمة رماد تشرحها مرشدة أنهار جليدية معتمدة",
    },
    {
      en: "All technical gear provided and fitted: crampons, ice axe, helmet, harness",
      ar: "جميع المعدات الفنية متوفرة ومضبوطة على مقاسك: مسامير جليدية وفأس جليد وخوذة وحزام أمان",
    },
    {
      en: "Views to the icefall of Öræfajökull and Iceland's highest summit",
      ar: "إطلالة على الشلّال الجليدي لأورايفايوكل وأعلى قمة في آيسلندا",
    },
    {
      en: "Hot chocolate and kleina pastries back at the hut",
      ar: "شوكولاتة ساخنة ومعجّنات «كلاينا» في الكوخ بعد العودة",
    },
  ],
  schedule: [
    {
      time: "09:30",
      title: { en: "Skaftafell Visitor Centre", ar: "مركز زوّار سكافتافيل" },
      body: {
        en: "Meet Sigrún, sign in and be fitted for boots, harness and helmet. A short safety talk over coffee.",
        ar: "تلتقي سيغرون وتسجّل حضورك وتُضبط لك الأحذية وحزام الأمان والخوذة. حديث قصير عن السلامة على فنجان قهوة.",
      },
    },
    {
      time: "10:00",
      title: { en: "Drive to the glacier", ar: "إلى النهر الجليدي" },
      body: {
        en: "Fifteen minutes by 4x4 bus along a gravel track, then a walk across the moraine to the edge of the ice.",
        ar: "ربع ساعة بحافلة دفع رباعي على طريق حصوي، ثم مسير عبر الركام الجليدي إلى حافة الجليد.",
      },
    },
    {
      time: "10:40",
      title: { en: "Crampons on", ar: "تثبيت المسامير" },
      body: {
        en: "First steps and technique on gentle ground before the route steepens.",
        ar: "خطوات أولى وتمرين على التقنية في أرض هيّنة قبل أن يشتدّ المسار.",
      },
    },
    {
      time: "11:15",
      title: { en: "Into the ice", ar: "في قلب الجليد" },
      body: {
        en: "Up through ridges and troughs to the foot of the icefall, with stops at crevasses and a moulin.",
        ar: "صعود بين الحواف والأخاديد إلى قدم الشلّال الجليدي، مع وقفات عند الشقوق وعند بئر جليدية.",
      },
    },
    {
      time: "12:30",
      title: { en: "Turnaround and descent", ar: "نقطة العودة والنزول" },
      body: {
        en: "A snack with the long view to the coast, then a different line back down.",
        ar: "لقمة خفيفة أمام المشهد الممتد إلى الساحل، ثم نزول من مسار آخر.",
      },
    },
    {
      time: "13:45",
      title: { en: "Back at Skaftafell", ar: "العودة إلى سكافتافيل" },
      body: {
        en: "Return the gear, warm your hands on hot chocolate, and be on your way by 14:00.",
        ar: "تعيد المعدات وتدفئ يديك بكوب شوكولاتة ساخنة، وتمضي في طريقك نحو 14:00.",
      },
    },
  ],
  included: [
    { en: "Certified glacier guide, maximum eight guests", ar: "مرشدة أنهار جليدية معتمدة، ثمانية ضيوف على الأكثر" },
    { en: "Crampons, ice axe, helmet and harness", ar: "مسامير جليدية وفأس جليد وخوذة وحزام أمان" },
    { en: "Hiking boots and waterproofs on loan if needed", ar: "أحذية مشي وملابس واقية من المطر على سبيل الإعارة عند الحاجة" },
    { en: "Transfer between the visitor centre and the glacier", ar: "النقل بين مركز الزوّار والنهر الجليدي" },
    { en: "Hot chocolate and Icelandic pastries", ar: "شوكولاتة ساخنة ومعجّنات آيسلندية" },
  ],
  meetingPoint: {
    label: {
      en: "Skaftafell Visitor Centre, Vatnajökull National Park",
      ar: "مركز زوّار سكافتافيل، منتزه فاتنايوكل الوطني",
    },
    coords: { lat: 64.016, lng: -16.966 },
  },
  featured: false,
};

export default icelandGlacierHike;
