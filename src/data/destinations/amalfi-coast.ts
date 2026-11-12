import type { Destination } from "@/lib/types";

const amalfiCoast: Destination = {
  slug: "amalfi-coast",
  name: { en: "Amalfi Coast", ar: "ساحل أمالفي" },
  countryCode: "IT",
  region: { en: "Campania, southern Italy", ar: "كامبانيا، جنوب إيطاليا" },
  continent: "europe",
  group: "mediterranean",
  theme: "coastal",
  climate: "mediterranean",
  styles: ["romantic", "luxury", "food", "slow"],
  interests: ["beaches", "food", "architecture"],
  feelings: ["sun", "stillness"],
  budgetTier: 3,
  adventureLevel: 1,
  featured: true,
  coords: { lat: 40.634, lng: 14.603 },
  tagline: {
    en: "Lemon terraces above a blue drop",
    ar: "مدرّجات ليمون فوق هاوية زرقاء",
  },
  summary: {
    en: "Fifty kilometres of cliff road, pastel villages stacked like theatre boxes, and lemons the size of a fist. Best taken slowly, by boat and on foot.",
    ar: "خمسون كيلومترًا من طريق معلّق على الجرف، وقرى بألوان الباستيل مرصوصة كمقصورات مسرح، وليمون بحجم قبضة اليد. ساحل يُؤخذ على مهل، بالقارب وعلى الأقدام.",
  },
  intro: [
    {
      en: "The Amalfi Coast is the southern flank of the Sorrento peninsula, a wall of limestone that falls almost straight into the Tyrrhenian Sea between Positano and Vietri sul Mare. One road runs along it, the SS163, cut into the rock in the 1850s and barely widened since: buses fold in their mirrors to pass, and every bend opens on another bay. Before the road there were only mule paths and boats, which is why each village faces the water like an audience, and why the stairs, thousands of them, are still the real streets.",
      ar: "ساحل أمالفي هو الخاصرة الجنوبية لشبه جزيرة سورينتو: جدار من الحجر الجيري يهوي شبه عمودي في البحر التيراني بين بوزيتانو وفيتري سول ماري. طريق واحد يسايره، هو الطريق SS163 المنحوت في الصخر منذ خمسينيات القرن التاسع عشر، ولم يتّسع كثيرًا منذ ذلك الحين: تطوي الحافلات مراياها لتتجاوز إحداها الأخرى، وكل منعطف ينفتح على خليج جديد. قبل الطريق لم يكن هنا سوى دروب البغال والقوارب، ولهذا تواجه كل قرية البحرَ كجمهور في مسرح، ولهذا ما زالت الأدراج، وهي بالآلاف، شوارعَ المكان الحقيقية.",
    },
    {
      en: "Amalfi itself was once a maritime republic that traded with Cairo and Constantinople, and its striped cathedral, with bronze doors cast on the Bosphorus in the eleventh century, still carries that confidence. Above it, Ravello keeps to the hilltop and its gardens; to the west, Positano tumbles down its ravine in pink and ochre. Between them the terraces hold the sfusato amalfitano, a long, sweet-skinned lemon grown under chestnut-pole pergolas and carried down the steps in baskets as it has been for centuries.",
      ar: "كانت أمالفي نفسها ذات يوم جمهورية بحرية تتاجر مع القاهرة والقسطنطينية، وما زالت كاتدرائيتها المخططة، بأبوابها البرونزية التي صُبّت على ضفاف البوسفور في القرن الحادي عشر، تحتفظ بتلك الثقة. فوقها تعتصم رافيلّو بقمة التل وحدائقها، وإلى الغرب تنحدر بوزيتانو في واديها بدرجات الوردي والمغرة. وبين هذه وتلك تحمل المدرجات ليمون «سفوزاتو أمالفيتانو»، ثمرة طويلة حلوة القشرة تنمو تحت عرائش من أعمدة الكستناء، وتُنقل نزولًا على الأدراج في السلال كما كانت تُنقل منذ قرون.",
    },
    {
      en: "The coast is at its best outside the August crush. In May the wisteria is out and the sea is just warm enough; in late September the light turns to honey and the ferries are half empty. Come for long lunches of scialatielli with clams, for an afternoon swim off the rocks, and for the hour after sunset when the swifts go quiet and the lights of the fishing boats come on one by one.",
      ar: "يبلغ الساحل أوج جماله بعيدًا عن زحمة أغسطس. في مايو تتفتح الوستارية ويكون البحر قد دفئ بما يكفي؛ وفي أواخر سبتمبر يصير الضوء بلون العسل وتبحر العبّارات نصف فارغة. تعالَ من أجل غداء طويل من معكرونة «شالاتييلّي» بالمحار، وسباحة بعد الظهر من فوق الصخور، وتلك الساعة التي تعقب الغروب حين تهدأ طيور السمامة وتضيء قوارب الصيد أنوارها واحدًا تلو الآخر.",
    },
  ],
  bestSeasons: {
    en: "May – June · September – early October",
    ar: "مايو – يونيو · سبتمبر – أوائل أكتوبر",
  },
  bestMonths: [5, 6, 9, 10],
  climateNote: {
    en: "Long, dry summers and mild, wet winters. The sea is swimmable from late May into October; many hotels and ferry routes close between November and March.",
    ar: "صيف طويل جاف وشتاء معتدل ماطر. السباحة ممكنة من أواخر مايو حتى أكتوبر، بينما يغلق كثير من الفنادق وخطوط العبّارات بين نوفمبر ومارس.",
  },
  climateData: [
    { month: 1, highC: 13, lowC: 7, rainMm: 110 },
    { month: 2, highC: 13, lowC: 7, rainMm: 100 },
    { month: 3, highC: 15, lowC: 9, rainMm: 85 },
    { month: 4, highC: 18, lowC: 11, rainMm: 75 },
    { month: 5, highC: 22, lowC: 15, rainMm: 50 },
    { month: 6, highC: 26, lowC: 18, rainMm: 30 },
    { month: 7, highC: 29, lowC: 21, rainMm: 20 },
    { month: 8, highC: 30, lowC: 21, rainMm: 30 },
    { month: 9, highC: 26, lowC: 18, rainMm: 80 },
    { month: 10, highC: 22, lowC: 15, rainMm: 125 },
    { month: 11, highC: 17, lowC: 11, rainMm: 160 },
    { month: 12, highC: 14, lowC: 8, rainMm: 125 },
  ],
  priceFrom: 340,
  priceTo: 900,
  cover: {
    src: "/images/destinations/amalfi-coast/cover.webp",
    alt: {
      en: "Positano at dusk, its houses lit and stacked up the hillside above a dark blue bay",
      ar: "بوزيتانو عند الغسق، بيوتها المضاءة متراصّة على سفح التل فوق خليج أزرق داكن",
    },
    caption: {
      en: "Positano in the blue hour, when the day boats have gone and the windows come on.",
      ar: "بوزيتانو في الساعة الزرقاء، بعد أن ترحل قوارب النهار وتُضاء النوافذ.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/amalfi-coast/01.webp",
      alt: {
        en: "The village of Atrani on its rock above the arched coast road, small boats moored in the bay and mountains beyond",
        ar: "قرية أتراني على صخرتها فوق أقواس طريق الساحل، وقوارب صغيرة راسية في الخليج ومن خلفها الجبال",
      },
      caption: {
        en: "Atrani, where the coast road crosses the beach on arches and the Lattari mountains close the view.",
        ar: "أتراني، حيث يعبر طريق الساحل فوق الشاطئ على أقواس، وجبال لاتاري تغلق الأفق.",
      },
    },
    {
      src: "/images/destinations/amalfi-coast/02.webp",
      alt: {
        en: "An umbrella pine and two small church domes seen from a garden terrace high above the sea",
        ar: "شجرة صنوبر مظلّية وقبتان صغيرتان لكنيسة كما تُرى من شرفة حديقة عالية فوق البحر",
      },
      caption: {
        en: "The terrace of Villa Rufolo in Ravello, with the coast running away towards Maiori.",
        ar: "شرفة فيلا روفولو في رافيلّو، والساحل يمتد بعيدًا نحو مايوري.",
      },
    },
    {
      src: "/images/destinations/amalfi-coast/03.webp",
      alt: {
        en: "The upper façade of Amalfi Cathedral, with a gold mosaic gable above rows of striped and patterned arches",
        ar: "الجزء العلوي من واجهة كاتدرائية أمالفي، بجملون من الفسيفساء الذهبية فوق صفوف من الأقواس المخططة والمزخرفة",
      },
      caption: {
        en: "Amalfi's cathedral front: mosaic, majolica and the two-tone stonework the town learned from the East.",
        ar: "واجهة كاتدرائية أمالفي: فسيفساء وخزف ملوّن وحجارة بلونين تعلّمتها البلدة من الشرق.",
      },
    },
    {
      src: "/images/destinations/amalfi-coast/04.webp",
      alt: {
        en: "Large knobbly lemons with their leaves hung on a white wall above strings of dried red chillies",
        ar: "حبات ليمون كبيرة خشنة القشرة بأوراقها معلّقة على جدار أبيض فوق عناقيد من الفلفل الأحمر المجفف",
      },
      caption: {
        en: "Lemons and peperoncini outside a shop in Amalfi, the coast's two colours.",
        ar: "ليمون وفلفل حارّ أمام دكان في أمالفي: لونا هذا الساحل.",
      },
    },
    {
      src: "/images/destinations/amalfi-coast/05.webp",
      alt: {
        en: "A stone road bridge with a single arch spanning a narrow sea inlet between sheer cliffs",
        ar: "جسر حجري بقوس واحد يعلو لسانًا بحريًا ضيقًا بين جرفين شاهقين",
      },
      caption: {
        en: "The Fiordo di Furore, where the coast road leaps a gorge thirty metres above the water.",
        ar: "مضيق فورورِه، حيث يقفز طريق الساحل فوق الشقّ على ارتفاع ثلاثين مترًا من الماء.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the Path of the Gods", ar: "امشِ على درب الآلهة" },
      body: {
        en: "The Sentiero degli Dei runs high above the sea from Bomerano to Nocelle, about seven kilometres of mule track past abandoned terraces and wild rosemary. Start early and descend the 1,700 steps to Positano for a swim.",
        ar: "يمتد «سينتييرو ديلي ديي» عاليًا فوق البحر من بوميرانو إلى نوتشيلّي: نحو سبعة كيلومترات من درب البغال بين مدرجات مهجورة وإكليل جبل برّي. ابدأ باكرًا، ثم انزل الدرجات الألف والسبعمئة إلى بوزيتانو لتسبح.",
      },
    },
    {
      title: { en: "See the coast from the water", ar: "شاهد الساحل من البحر" },
      body: {
        en: "Only from a boat does the scale make sense: watchtowers on every headland, the arch of the Furore bridge, villages hanging overhead. Go late in the afternoon when the cliffs turn gold.",
        ar: "من القارب وحده تتضح الأبعاد: أبراج مراقبة على كل رأس بحري، وقوس جسر فورورِه، وقرى معلّقة فوق رأسك. اخرج في آخر العصر حين تكتسي الأجراف لونًا ذهبيًا.",
      },
    },
    {
      title: { en: "Spend a morning in Ravello's gardens", ar: "اقضِ صباحًا في حدائق رافيلّو" },
      body: {
        en: "Villa Rufolo's terraces inspired Wagner; Villa Cimbrone ends in a belvedere lined with marble busts, 350 metres above the sea. Both are quietest before ten.",
        ar: "شرفات فيلا روفولو ألهمت فاغنر، وفيلا تشيمبروني تنتهي بشرفة مطلّة تصطف عليها تماثيل نصفية من الرخام على ارتفاع 350 مترًا فوق البحر. وكلتاهما في أهدأ حالاتها قبل العاشرة.",
      },
    },
    {
      title: { en: "Taste the lemon at its source", ar: "تذوّق الليمون في منبته" },
      body: {
        en: "Visit a family lemon grove above Amalfi or Minori, then try the fruit every way the coast knows: sliced with salt, as granita, in delizia al limone, and as a small cold glass of limoncello.",
        ar: "زُر بستان ليمون عائليًا فوق أمالفي أو مينوري، ثم جرّب الثمرة بكل الطرق التي يعرفها الساحل: شرائح بالملح، و«غرانيتا» مثلجة، وحلوى «ديليتسيا آل ليمونه»، وكأس صغيرة باردة من الليمونتشيلّو.",
      },
    },
    {
      title: { en: "Follow the Valle delle Ferriere", ar: "تتبّع وادي فيرّييرِه" },
      body: {
        en: "Behind Amalfi a shaded gorge climbs past the ruins of medieval paper mills to waterfalls and rare giant ferns. The town's Paper Museum shows how the rag paper was made.",
        ar: "خلف أمالفي يصعد وادٍ ظليل مارًّا بأطلال معامل الورق القروسطية حتى يبلغ شلالات وسراخس عملاقة نادرة. وفي متحف الورق بالبلدة تتعرف إلى طريقة صنع ورق الخِرَق القديمة.",
      },
    },
  ],
  highlights: [
    {
      id: "duomo-di-amalfi",
      name: { en: "Amalfi Cathedral", ar: "كاتدرائية أمالفي" },
      kind: "landmark",
      description: {
        en: "Sixty-two steps lead to a striped Arab-Norman façade and the Cloister of Paradise.",
        ar: "اثنتان وستون درجة تصعد بك إلى واجهة مخططة على الطراز العربي النورماندي وإلى «رواق الفردوس».",
      },
      coords: { lat: 40.634, lng: 14.603 },
    },
    {
      id: "positano",
      name: { en: "Positano", ar: "بوزيتانو" },
      kind: "viewpoint",
      description: {
        en: "A vertical village of pink and ochre houses above the grey pebbles of Spiaggia Grande.",
        ar: "قرية عمودية من بيوت وردية وبلون المغرة فوق الحصى الرمادي لشاطئ «سبياجّا غراندي».",
      },
      coords: { lat: 40.628, lng: 14.485 },
    },
    {
      id: "villa-rufolo",
      name: { en: "Villa Rufolo, Ravello", ar: "فيلا روفولو، رافيلّو" },
      kind: "culture",
      description: {
        en: "A thirteenth-century villa whose flowered terrace hosts the Ravello Festival each summer.",
        ar: "فيلا من القرن الثالث عشر تستضيف شرفتها المزهرة مهرجان رافيلّو كل صيف.",
      },
      coords: { lat: 40.649, lng: 14.612 },
    },
    {
      id: "sentiero-degli-dei",
      name: { en: "Path of the Gods", ar: "درب الآلهة" },
      kind: "nature",
      description: {
        en: "The coast's great balcony walk, beginning in the piazza of Bomerano.",
        ar: "أجمل مسارات الساحل المعلّقة، يبدأ من ساحة قرية بوميرانو.",
      },
      coords: { lat: 40.631, lng: 14.542 },
    },
    {
      id: "fiordo-di-furore",
      name: { en: "Fiordo di Furore", ar: "مضيق فورورِه" },
      kind: "nature",
      description: {
        en: "A narrow cleft in the cliffs with a tiny beach, spanned by a road bridge thirty metres up.",
        ar: "شقّ ضيق في الجرف يخبئ شاطئًا صغيرًا، يعلوه جسر الطريق على ارتفاع ثلاثين مترًا.",
      },
      coords: { lat: 40.614, lng: 14.556 },
    },
    {
      id: "atrani",
      name: { en: "Atrani", ar: "أتراني" },
      kind: "food",
      description: {
        en: "Ten minutes' walk from Amalfi, a fishing village with one piazza and tables under the arches.",
        ar: "على بعد عشر دقائق سيرًا من أمالفي، قرية صيادين بساحة واحدة وموائد تحت الأقواس.",
      },
      coords: { lat: 40.636, lng: 14.609 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days between sea and stairs", ar: "أربعة أيام بين البحر والأدراج" },
      days: 4,
      summary: {
        en: "A long weekend based in or near Amalfi, with one day on the water and one in the hills.",
        ar: "عطلة قصيرة ممتدة تتخذ من أمالفي أو جوارها قاعدة لها، بيوم في البحر ويوم في المرتفعات.",
      },
      outline: [
        {
          en: "Day 1 — Amalfi: the cathedral and cloister, the Paper Museum, sunset aperitivo in Atrani.",
          ar: "اليوم 1 — أمالفي: الكاتدرائية ورواقها، فمتحف الورق، ثم مشروب الغروب في أتراني.",
        },
        {
          en: "Day 2 — Ravello: Villa Rufolo and Villa Cimbrone, then the old stair path down to Minori.",
          ar: "اليوم 2 — رافيلّو: فيلا روفولو وفيلا تشيمبروني، ثم النزول على درب الأدراج القديم إلى مينوري.",
        },
        {
          en: "Day 3 — By boat to Positano, swimming stops at Furore and Conca dei Marini on the way.",
          ar: "اليوم 3 — بالقارب إلى بوزيتانو، مع وقفات للسباحة عند فورورِه وكونكا دي ماريني.",
        },
        {
          en: "Day 4 — The Path of the Gods from Bomerano, a late lunch in Nocelle.",
          ar: "اليوم 4 — درب الآلهة انطلاقًا من بوميرانو، وغداء متأخر في نوتشيلّي.",
        },
      ],
    },
    {
      title: { en: "A slow week on the Costiera", ar: "أسبوع متمهّل على الساحل" },
      days: 7,
      summary: {
        en: "Two bases, Positano and Ravello, with time for Capri, the lemon groves and the quieter eastern villages.",
        ar: "قاعدتان، بوزيتانو ورافيلّو، ووقت كافٍ لكابري وبساتين الليمون وقرى الشرق الأكثر هدوءًا.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in Positano; down the steps to Spiaggia Grande and Fornillo beach.",
          ar: "اليوم 1 — الوصول إلى بوزيتانو؛ نزولًا على الأدراج إلى سبياجّا غراندي وشاطئ فورنيلّو.",
        },
        {
          en: "Day 2 — Path of the Gods, walked east to west so the sea is always ahead.",
          ar: "اليوم 2 — درب الآلهة من الشرق إلى الغرب، ليبقى البحر أمامك طوال الطريق.",
        },
        {
          en: "Day 3 — A day on Capri by ferry: Anacapri, Monte Solaro, the Faraglioni from the water.",
          ar: "اليوم 3 — يوم في كابري بالعبّارة: أناكابري، ومونتي سولارو، وصخور فاراليوني من البحر.",
        },
        {
          en: "Day 4 — Along the coast road to Ravello, stopping at Praiano and the Emerald Grotto.",
          ar: "اليوم 4 — على طريق الساحل إلى رافيلّو، مع توقف في برايانو ومغارة الزمرّد.",
        },
        {
          en: "Day 5 — Ravello's gardens in the morning, an evening concert if the season allows.",
          ar: "اليوم 5 — حدائق رافيلّو صباحًا، وحفل موسيقي مسائي إن سمح الموسم.",
        },
        {
          en: "Day 6 — Amalfi and the Valle delle Ferriere; a lemon grove visit and tasting.",
          ar: "اليوم 6 — أمالفي ووادي فيرّييرِه؛ ثم زيارة بستان ليمون وجلسة تذوّق.",
        },
        {
          en: "Day 7 — East to Cetara for anchovies and to Vietri sul Mare for painted ceramics.",
          ar: "اليوم 7 — شرقًا إلى تشيتارا من أجل الأنشوفة، وإلى فيتري سول ماري من أجل الخزف الملوّن.",
        },
      ],
    },
  ],
  language: { en: "Italian", ar: "الإيطالية" },
  timezone: "Europe/Rome",
  idealNights: 5,
};

export default amalfiCoast;
