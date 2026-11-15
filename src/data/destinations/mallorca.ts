import type { Destination } from "@/lib/types";

const mallorca: Destination = {
  slug: "mallorca",
  name: { en: "Mallorca", ar: "مايوركا" },
  countryCode: "ES",
  region: { en: "Balearic Islands", ar: "جزر البليار" },
  continent: "europe",
  group: "mediterranean",
  theme: "coastal",
  climate: "mediterranean",
  styles: ["slow", "family", "food"],
  interests: ["beaches", "nature", "food", "architecture"],
  feelings: ["sun", "nature"],
  budgetTier: 2,
  adventureLevel: 2,
  featured: false,
  coords: { lat: 39.57, lng: 2.65 },
  tagline: { en: "Limestone mountains, quiet coves, long lunches", ar: "جبال كلسية وخلجان هادئة وموائد طويلة" },
  summary: {
    en: "Beyond its resort bays, Mallorca is a mountain island of stone villages, terraced olive groves and small coves of clear water, with a handsome old capital by the sea.",
    ar: "بعيداً عن خلجان المنتجعات، مايوركا جزيرة جبلية بقرى من حجر ومدرّجات زيتون وخلجان صغيرة صافية الماء، وعاصمة عتيقة أنيقة على البحر.",
  },
  intro: [
    {
      en: "Mallorca's reputation was made on a few kilometres of its southern coast, and most of the island has been happy to let it stay there. Drive forty minutes north-west from the airport and you are in the Serra de Tramuntana, a wall of grey limestone ninety kilometres long where the road winds between thousand-year-old olive trees and villages the colour of toast. The terraces that hold the hillsides together were first laid out under Moorish rule; the whole range is a UNESCO cultural landscape.",
      ar: "صنعت مايوركا سمعتها على بضعة كيلومترات من ساحلها الجنوبي، ورضي أكثر الجزيرة بأن تبقى السمعة هناك. قُد سيارتك أربعين دقيقة نحو الشمال الغربي من المطار تجد نفسك في سلسلة ترامونتانا، جدار من الحجر الكلسي الرمادي طوله تسعون كيلومتراً، يتلوّى الطريق فيه بين أشجار زيتون عمرها ألف عام وقرى بلون الخبز المحمّص. المدرّجات التي تمسك السفوح خُطّت أول مرة في عهد الحكم الأندلسي، والسلسلة كلها مدرجة لدى اليونسكو منظراً ثقافياً.",
    },
    {
      en: "The mountain villages each have their own character. Valldemossa is neat and flowered, built around a Carthusian monastery. Deià climbs a hill above a pebble cove and has drawn writers and painters for a century. Sóller sits in a bowl of orange groves and still sends a wooden tram rattling down to its port. On the far side of the island the land flattens into almond orchards and windmills, and the east coast breaks into calas, narrow inlets where pine trees lean over water so clear the boats seem to float on air.",
      ar: "لكل قرية جبلية طبعها. فالديموسا مرتّبة مزهرة، قامت حول دير للرهبان الكارتوزيين. ودَيّا تتسلق تلاً فوق خليج من الحصى، وقد اجتذبت الكتّاب والرسامين منذ قرن. وسولير تستقر في حوض من بساتين البرتقال، وما زالت ترسل تراماً خشبياً يقعقع نزولاً إلى مينائها. وفي الجهة الأخرى من الجزيرة تنبسط الأرض بساتين لوز وطواحين هواء، ويتقطّع الساحل الشرقي إلى «كالات»: خلجان ضيقة تميل عليها أشجار الصنوبر فوق ماء بلغ من الصفاء أن القوارب تبدو معلّقة في الهواء.",
    },
    {
      en: "Palma ties it together. Its sandstone cathedral stands right on the bay, honey-gold at sunset; behind it lie courtyards, Arab baths, covered markets and bakeries that have been coiling ensaïmadas since before anyone thought to put a beach umbrella on the island. Come in spring or autumn, hire a small car, and plan less than you think you should.",
      ar: "وبالما تجمع ذلك كله. كاتدرائيتها المبنية بالحجر الرملي تقف على الخليج مباشرة، بلون العسل الذهبي عند الغروب؛ ومن خلفها أفنية وحمّامات عربية وأسواق مسقوفة ومخابز تلفّ فطائر «الإنسايمادا» من قبل أن يخطر لأحد أن ينصب مظلة شاطئ على الجزيرة. تعالَ في الربيع أو الخريف، واستأجر سيارة صغيرة، وخطّط أقل مما تظن أنه يلزمك.",
    },
  ],
  bestSeasons: { en: "April – June · September – October", ar: "أبريل – يونيو · سبتمبر – أكتوبر" },
  bestMonths: [4, 5, 6, 9, 10],
  climateNote: {
    en: "Long, dry summers and mild winters. The sea is warm enough to swim from late May to October; July and August are hot and busy. February brings almond blossom, and the mountains are best walked in spring and autumn.",
    ar: "صيف طويل جاف وشتاء معتدل. يدفأ البحر للسباحة من أواخر مايو إلى أكتوبر؛ يوليو وأغسطس حارّان مزدحمان. فبراير موسم زهر اللوز، وأفضل أوقات المشي في الجبال الربيع والخريف.",
  },
  climateData: [
    { month: 1, highC: 15, lowC: 5, rainMm: 40 },
    { month: 2, highC: 16, lowC: 5, rainMm: 35 },
    { month: 3, highC: 18, lowC: 7, rainMm: 30 },
    { month: 4, highC: 20, lowC: 9, rainMm: 35 },
    { month: 5, highC: 24, lowC: 13, rainMm: 30 },
    { month: 6, highC: 28, lowC: 17, rainMm: 12 },
    { month: 7, highC: 31, lowC: 20, rainMm: 5 },
    { month: 8, highC: 31, lowC: 21, rainMm: 20 },
    { month: 9, highC: 28, lowC: 18, rainMm: 55 },
    { month: 10, highC: 24, lowC: 14, rainMm: 70 },
    { month: 11, highC: 19, lowC: 9, rainMm: 55 },
    { month: 12, highC: 16, lowC: 6, rainMm: 50 },
  ],
  priceFrom: 210,
  priceTo: 600,
  cover: {
    src: "/images/destinations/mallorca/cover.webp",
    alt: {
      en: "The narrow cove of Caló des Moro, with turquoise water between pale limestone cliffs topped with pines and a small strip of sand",
      ar: "خليج كالو ديس مورو الضيق بمياهه الفيروزية بين جروف كلسية شاحبة تعلوها أشجار الصنوبر، وعند طرفه شريط صغير من الرمل",
    },
    caption: {
      en: "Caló des Moro near Santanyí, the kind of inlet the south-east coast keeps around every headland.",
      ar: "كالو ديس مورو قرب سانتانيي، واحد من الخلجان التي يخبئها الساحل الجنوبي الشرقي خلف كل رأس بحري.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/mallorca/01.webp",
      alt: {
        en: "The white lighthouse of Cap de Formentor on a rocky headland high above the sea, with the road winding up to it",
        ar: "منارة رأس فورمنتور البيضاء على نتوء صخري عالٍ فوق البحر، والطريق يتلوّى صاعداً إليها",
      },
      caption: {
        en: "The last bends of the road to Cap de Formentor, the northern end of the island.",
        ar: "المنعطفات الأخيرة من الطريق إلى رأس فورمنتور، نهاية الجزيرة الشمالية.",
      },
    },
    {
      src: "/images/destinations/mallorca/02.webp",
      alt: {
        en: "Honey-coloured stone houses of Deià stacked on a hillside among cypresses and palms under a blue sky",
        ar: "بيوت دَيّا الحجرية بلون العسل متراكبة على سفح تلّ بين أشجار السرو والنخيل تحت سماء زرقاء",
      },
      caption: {
        en: "Deià, a hill village of stone and cypress in the Serra de Tramuntana.",
        ar: "دَيّا، قرية من حجر وسرو على تلّ في جبال ترامونتانا.",
      },
    },
    {
      src: "/images/destinations/mallorca/03.webp",
      alt: {
        en: "The Gothic cathedral of Palma with its buttresses and pinnacles reflected in the lake of the Parc de la Mar",
        ar: "كاتدرائية بالما القوطية بدعاماتها وأبراجها المدببة منعكسة على بحيرة حديقة بارك دي لا مار",
      },
      caption: {
        en: "La Seu above the old sea wall, doubled in the water of the Parc de la Mar.",
        ar: "لا سيو فوق السور البحري القديم، وصورتها مضاعفة على ماء بارك دي لا مار.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Drive the Tramuntana road", ar: "قُد على طريق ترامونتانا" },
      body: {
        en: "The Ma-10 runs the length of the range from Andratx to Pollença. Take the stretch from Valldemossa through Deià to Sóller slowly, stopping at the watchtower viewpoints, and leave time for a swim at Cala Deià.",
        ar: "طريق Ma-10 يقطع السلسلة بطولها من أندراتش إلى بويينسا. اقطع المسافة من فالديموسا عبر دَيّا إلى سولير على مهل، وتوقف عند مطلّات أبراج المراقبة، واترك وقتاً للسباحة في كالا دَيّا.",
      },
    },
    {
      title: { en: "Take the wooden train to Sóller", ar: "اركب القطار الخشبي إلى سولير" },
      body: {
        en: "Since 1912 a narrow-gauge train with varnished carriages has run from Palma through thirteen tunnels to Sóller. Have fresh orange juice in the square, then ride the open-sided tram to the port.",
        ar: "منذ عام 1912 يسير قطار ضيق السكة بعربات من خشب مصقول من بالما عبر ثلاثة عشر نفقاً إلى سولير. اشرب عصير برتقال طازجاً في الساحة، ثم اركب الترام المكشوف الجانبين إلى الميناء.",
      },
    },
    {
      title: { en: "Find your own cala", ar: "اعثر على خليجك الخاص" },
      body: {
        en: "The south-east coast between Santanyí and Portocolom hides dozens of small coves. Walk the coastal path in Mondragó Natural Park early in the day and swim before the sand fills.",
        ar: "الساحل الجنوبي الشرقي بين سانتانيي وبورتوكولوم يخفي عشرات الخلجان الصغيرة. امشِ الدرب الساحلي في متنزه موندراغو الطبيعي باكراً، واسبح قبل أن يمتلئ الرمل.",
      },
    },
    {
      title: { en: "Spend a morning in old Palma", ar: "اقضِ صباحاً في بالما القديمة" },
      body: {
        en: "See the cathedral's great rose window lit from the east, look through the gates of the noble courtyards along Carrer de la Portella, and end at the Mercat de l'Olivar for oysters or grilled red prawns at the counter.",
        ar: "شاهد النافذة الوردية الكبرى في الكاتدرائية والشمس تضيئها من الشرق، وانظر من بوابات أفنية النبلاء في شارع لا بورتيّا، واختم في سوق الأوليفار بطبق من المحار أو الروبيان الأحمر المشوي عند المنضدة.",
      },
    },
    {
      title: { en: "Eat like the island", ar: "كُل كما يأكل أهل الجزيرة" },
      body: {
        en: "Breakfast on ensaïmada, the lard-light spiral pastry dusted with sugar. Lunch on pa amb oli, bread rubbed with ramallet tomato and olive oil, then tumbet, layered aubergine, potato and peppers. Finish with gató, the island's flourless almond cake.",
        ar: "افطر على «الإنسايمادا»، الفطيرة الحلزونية الهشّة المرشوشة بالسكر. وتغدَّ على «با أمب أولي»، خبز يُفرك بطماطم الراماييت وزيت الزيتون، ثم «التومبيت»، طبقات من الباذنجان والبطاطا والفلفل. واختم بـ«الغاتو»، كعكة اللوز المايوركية الخالية من الدقيق.",
      },
    },
  ],
  highlights: [
    {
      id: "la-seu",
      name: { en: "Palma Cathedral (La Seu)", ar: "كاتدرائية بالما (لا سيو)" },
      kind: "landmark",
      description: {
        en: "A Gothic cathedral of golden sandstone begun in the thirteenth century above the old sea wall, with one of the largest rose windows in Europe.",
        ar: "كاتدرائية قوطية من حجر رملي ذهبي بدأ بناؤها في القرن الثالث عشر فوق السور البحري القديم، وفيها واحدة من أكبر النوافذ الوردية في أوروبا.",
      },
      coords: { lat: 39.567, lng: 2.648 },
    },
    {
      id: "valldemossa",
      name: { en: "Valldemossa", ar: "فالديموسا" },
      kind: "culture",
      description: {
        en: "A stone village at 400 metres in the Tramuntana, known for its Royal Charterhouse, its potted-plant lanes and its potato buns, coca de patata.",
        ar: "قرية حجرية على ارتفاع 400 متر في جبال ترامونتانا، تشتهر بديرها الملكي وأزقتها المزدانة بأصص الزهر وكعكها الطري «كوكا دي باتاتا».",
      },
      coords: { lat: 39.711, lng: 2.622 },
    },
    {
      id: "soller",
      name: { en: "Sóller", ar: "سولير" },
      kind: "culture",
      description: {
        en: "A market town in a valley of citrus groves, with a modernista church front on its plaza and a vintage tram down to the horseshoe bay of Port de Sóller.",
        ar: "بلدة سوق في وادٍ من بساتين الحمضيات، لكنيستها واجهة من طراز الحداثة الكتالونية على الساحة، ولها ترام عتيق ينزل إلى خليج ميناء سولير المستدير.",
      },
      coords: { lat: 39.767, lng: 2.715 },
    },
    {
      id: "sa-calobra",
      name: { en: "Sa Calobra and Torrent de Pareis", ar: "سا كالوبرا ووادي بارييس" },
      kind: "nature",
      description: {
        en: "A cove at the foot of a famous hairpin road, where a short tunnel leads to the pebble mouth of a gorge walled by 200-metre cliffs.",
        ar: "خليج عند أسفل طريق شهير كثير المنعطفات، يفضي منه نفق قصير إلى مصبّ حصوي لوادٍ سحيق تحفّه جروف بارتفاع 200 متر.",
      },
      coords: { lat: 39.851, lng: 2.8 },
    },
    {
      id: "cap-de-formentor",
      name: { en: "Cap de Formentor", ar: "رأس فورمنتور" },
      kind: "viewpoint",
      description: {
        en: "The island's northernmost point: a lighthouse at the end of a twisting road, 200 metres above the sea, with Menorca visible on clear days.",
        ar: "أقصى نقطة في شمال الجزيرة: منارة عند نهاية طريق ملتوٍ على علوّ 200 متر فوق البحر، وتلوح منها مينوركا في الأيام الصافية.",
      },
      coords: { lat: 39.961, lng: 3.212 },
    },
    {
      id: "es-trenc",
      name: { en: "Es Trenc", ar: "شاطئ إس ترينك" },
      kind: "nature",
      description: {
        en: "Two kilometres of undeveloped white sand and dunes on the south coast, backed by salt pans where flor de sal is still raked by hand.",
        ar: "كيلومتران من الرمل الأبيض والكثبان البِكر على الساحل الجنوبي، ومن خلفهما ملّاحات ما زال «زهر الملح» يُجمع فيها باليد.",
      },
      coords: { lat: 39.345, lng: 2.985 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days of mountains and Palma", ar: "أربعة أيام بين الجبال وبالما" },
      days: 4,
      summary: {
        en: "The capital and the best of the Tramuntana, with a swim every day.",
        ar: "العاصمة وأجمل ما في ترامونتانا، مع سباحة كل يوم.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in Palma; the cathedral, the old town courtyards, tapas in Santa Catalina.",
          ar: "اليوم 1 — الوصول إلى بالما: الكاتدرائية وأفنية البلدة القديمة وعشاء من المقبلات في حي سانتا كاتالينا.",
        },
        {
          en: "Day 2 — Valldemossa in the morning, the coast road to Deià, and a late swim at Cala Deià.",
          ar: "اليوم 2 — فالديموسا صباحاً، ثم الطريق الساحلي إلى دَيّا وسباحة متأخرة في كالا دَيّا.",
        },
        {
          en: "Day 3 — Sóller by wooden train and tram; walk the old stone path to Fornalutx among the orange groves.",
          ar: "اليوم 3 — سولير بالقطار الخشبي والترام، ثم المشي على الدرب الحجري القديم إلى فورنالوتش بين بساتين البرتقال.",
        },
        {
          en: "Day 4 — Market morning in Palma and a last lunch by the harbour.",
          ar: "اليوم 4 — صباح في سوق بالما وغداء أخير عند المرفأ.",
        },
      ],
    },
    {
      title: { en: "A week around the island", ar: "أسبوع حول الجزيرة" },
      days: 7,
      summary: {
        en: "A full circuit: Palma, the mountain villages, the northern capes and the coves of the south-east.",
        ar: "دورة كاملة: بالما وقرى الجبل ورؤوس الشمال وخلجان الجنوب الشرقي.",
      },
      outline: [
        {
          en: "Day 1 — Arrive and explore old Palma on foot.",
          ar: "اليوم 1 — الوصول واستكشاف بالما القديمة سيراً.",
        },
        {
          en: "Day 2 — Valldemossa and Deià; settle into the Tramuntana.",
          ar: "اليوم 2 — فالديموسا ودَيّا، والاستقرار في جبال ترامونتانا.",
        },
        {
          en: "Day 3 — Sóller, its port, and a stretch of the GR 221 dry-stone route.",
          ar: "اليوم 3 — سولير وميناؤها، ومقطع من درب الحجر الجاف GR 221.",
        },
        {
          en: "Day 4 — The hairpins down to Sa Calobra and the Torrent de Pareis; on to Pollença.",
          ar: "اليوم 4 — المنعطفات نزولاً إلى سا كالوبرا ووادي بارييس، ثم المتابعة إلى بويينسا.",
        },
        {
          en: "Day 5 — Cap de Formentor at sunrise; afternoon in the walled town of Alcúdia.",
          ar: "اليوم 5 — رأس فورمنتور عند الشروق، وبعد الظهر في بلدة ألكوديا المسوّرة.",
        },
        {
          en: "Day 6 — South through the almond plain to Santanyí and the calas of Mondragó.",
          ar: "اليوم 6 — جنوباً عبر سهل اللوز إلى سانتانيي وخلجان موندراغو.",
        },
        {
          en: "Day 7 — A morning on the sand at Es Trenc, then back to Palma.",
          ar: "اليوم 7 — صباح على رمال إس ترينك ثم العودة إلى بالما.",
        },
      ],
    },
  ],
  language: { en: "Catalan (Mallorquí) and Spanish", ar: "الكتالانية (المايوركية) والإسبانية" },
  timezone: "Europe/Madrid",
  idealNights: 6,
};

export default mallorca;
