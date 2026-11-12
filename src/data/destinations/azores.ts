import type { Destination } from "@/lib/types";

const azores: Destination = {
  slug: "azores",
  name: { en: "Azores", ar: "جزر الأزور" },
  countryCode: "PT",
  region: { en: "São Miguel, mid-Atlantic", ar: "ساو ميغيل، وسط المحيط الأطلسي" },
  continent: "europe",
  group: "hidden",
  theme: "coastal",
  climate: "temperate",
  styles: ["slow", "family", "wellness", "adventure"],
  interests: ["nature", "wellness", "food", "beaches"],
  feelings: ["nature", "stillness"],
  budgetTier: 1,
  adventureLevel: 2,
  featured: false,
  coords: { lat: 37.741, lng: -25.676 },
  tagline: {
    en: "Crater lakes in the middle of the ocean",
    ar: "بحيرات بركانية في قلب المحيط",
  },
  summary: {
    en: "Nine volcanic islands 1,400 kilometres west of Lisbon: crater lakes, hot springs, hedges of blue hydrangea and whales offshore. Green in every month, and never in a hurry.",
    ar: "تسع جزر بركانية على بعد 1400 كيلومتر غرب لشبونة: بحيرات في فوهات البراكين، وينابيع حارّة، وأسيجة من الكوبية الزرقاء، وحيتان قبالة الساحل. خضراء في كل شهور السنة، ولا تستعجل شيئًا.",
  },
  intro: [
    {
      en: "The Azores sit where three tectonic plates meet, a third of the way from Lisbon to New York, and the islands have the look of land still deciding what to be. On São Miguel, the largest, the ground steams in places. Villages lie inside old calderas, cattle graze the rims, and the lanes between pastures are walled in summer by hydrangeas the colour of the sea behind them.",
      ar: "تقع جزر الأزور حيث تلتقي ثلاث صفائح تكتونية، على ثلث المسافة بين لشبونة ونيويورك، وتبدو الجزر كأنها أرضٌ لم تحسم بعدُ ما تريد أن تكون. في ساو ميغيل، كبرى الجزر، يتصاعد البخار من الأرض في مواضع. القرى تسكن فوهات براكين قديمة، والأبقار ترعى على حوافّها، والدروب بين المراعي تسوّرها صيفًا أزهار الكوبية بلون البحر الممتد خلفها.",
    },
    {
      en: "The famous view is at Sete Cidades, where two lakes share one crater, one green and one blue according to the light and to a legend about a princess and a shepherd. But the island keeps offering more: Lagoa do Fogo, wild and roadless on its shore; Furnas, where lunch is lowered into the volcanic earth at dawn and lifted out six hours later; the oldest tea plantations in Europe, combed across the north coast above the surf.",
      ar: "المشهد الأشهر في سيتي سيداديس، حيث تتقاسم بحيرتان فوهة واحدة، إحداهما خضراء والأخرى زرقاء بحسب الضوء وبحسب أسطورة عن أميرة وراعٍ. لكن الجزيرة لا تكفّ عن العطاء: بحيرة فوغو البرّية التي لا طريق إلى شاطئها؛ وفورناس، حيث يُنزَّل الغداء في باطن الأرض البركانية فجرًا ويُرفع بعد ست ساعات؛ وأقدم مزارع الشاي في أوروبا، ممشّطةً على الساحل الشمالي فوق الموج.",
    },
    {
      en: "The Atlantic is the other half of the place. Sperm whales live in these waters all year, and the lookouts who once guided the whaling boats from stone towers now guide the watchers instead. The weather is soft and changeable, four seasons in a day by local reckoning, and the right response is the Azorean one: wait twenty minutes, or go and sit in a hot spring until it passes.",
      ar: "والأطلسي هو النصف الآخر من المكان. تعيش حيتان العنبر في هذه المياه طوال العام، والمراقبون الذين كانوا يرشدون قوارب صيد الحيتان من أبراج حجرية صاروا اليوم يرشدون قوارب المتفرجين. الطقس ليّن متقلّب، أربعة فصول في يوم واحد كما يقول أهل الجزر، والتصرف الصائب هو تصرّفهم: انتظر عشرين دقيقة، أو اذهب واجلس في ينبوع حارّ حتى يمرّ المطر.",
    },
  ],
  bestSeasons: { en: "May – October", ar: "مايو – أكتوبر" },
  bestMonths: [5, 6, 7, 8, 9, 10],
  climateNote: {
    en: "Mild all year, between about 12°C and 26°C, with humidity and passing showers in every season. June to September is driest and warmest; the hydrangeas peak in July.",
    ar: "مناخٌ معتدل طوال العام، بين 12 و26 درجة تقريبًا، مع رطوبة وزخّات عابرة في كل الفصول. الفترة من يونيو إلى سبتمبر هي الأجفّ والأدفأ، وتبلغ الكوبية أوج إزهارها في يوليو.",
  },
  climateData: [
    { month: 1, highC: 17, lowC: 12, rainMm: 115 },
    { month: 2, highC: 17, lowC: 11, rainMm: 95 },
    { month: 3, highC: 17, lowC: 12, rainMm: 90 },
    { month: 4, highC: 18, lowC: 12, rainMm: 70 },
    { month: 5, highC: 20, lowC: 14, rainMm: 55 },
    { month: 6, highC: 22, lowC: 16, rainMm: 40 },
    { month: 7, highC: 25, lowC: 18, rainMm: 30 },
    { month: 8, highC: 26, lowC: 19, rainMm: 45 },
    { month: 9, highC: 25, lowC: 18, rainMm: 85 },
    { month: 10, highC: 22, lowC: 16, rainMm: 110 },
    { month: 11, highC: 19, lowC: 14, rainMm: 120 },
    { month: 12, highC: 18, lowC: 13, rainMm: 130 },
  ],
  priceFrom: 190,
  priceTo: 380,
  cover: {
    src: "/images/destinations/azores/cover.webp",
    alt: {
      en: "A dark green crater lake ringed by forest in the foreground, with the larger Sete Cidades lake and village beyond, on São Miguel",
      ar: "بحيرة بركانية داكنة الخضرة تحيط بها الغابة في المقدمة، وخلفها بحيرة سيتي سيداديس الكبرى وقريتها في جزيرة ساو ميغيل",
    },
    caption: {
      en: "Lagoa de Santiago and Lagoa Azul from the Boca do Inferno ridge.",
      ar: "بحيرة سانتياغو والبحيرة الزرقاء من حافة بوكا دو إنفيرنو.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/azores/01.webp",
      alt: {
        en: "Lagoa do Fogo, a blue crater lake with pale sandy shores, seen from a grassy ridge with cloud on the far rim",
        ar: "بحيرة فوغو، بحيرة بركانية زرقاء بضفاف رملية فاتحة، كما تُرى من حافة عشبية والغيم يكسو طرفها البعيد",
      },
      caption: {
        en: "Lagoa do Fogo, the Lake of Fire: no road, no houses, only gulls.",
        ar: "بحيرة فوغو، «بحيرة النار»: لا طريق ولا بيوت، سوى النوارس.",
      },
    },
    {
      src: "/images/destinations/azores/02.webp",
      alt: {
        en: "Mount Pico with a cap of white cloud over its summit, seen across fern-covered moorland with a lichen-hung tree beside a country road",
        ar: "جبل بيكو وقد اعتمرت قمته غيمة بيضاء، كما يُرى عبر مرتفعات يكسوها السرخس، وشجرة تتدلى منها الأشنات إلى جانب طريق ريفي",
      },
      caption: {
        en: "Pico, at 2,351 metres the highest point in Portugal, wearing its usual hat.",
        ar: "بيكو، أعلى قمة في البرتغال بارتفاع 2351 مترًا، بقبّعته المعتادة.",
      },
    },
    {
      src: "/images/destinations/azores/03.webp",
      alt: {
        en: "Green pastures divided by long hedges of pale blue hydrangeas in flower, with a few cattle grazing",
        ar: "مراعٍ خضراء تفصل بينها أسيجة طويلة من أزهار الكوبية الزرقاء الفاتحة، وبضع أبقار ترعى",
      },
      caption: {
        en: "In July the field boundaries of the Azores are drawn in blue.",
        ar: "في يوليو تُرسم حدود الحقول في الأزور باللون الأزرق.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the rim of Sete Cidades", ar: "امشِ على حافة سيتي سيداديس" },
      body: {
        en: "Start at Vista do Rei and follow the crater's edge, with the twin lakes on one side and the open Atlantic on the other, then climb to the Boca do Inferno lookout for the view over four lakes at once. Go early; cloud fills the caldera by midday.",
        ar: "ابدأ من مطلّ فيستا دو ري واتبع حافة الفوهة، والبحيرتان التوأمان عن جانب والأطلسي المفتوح عن الجانب الآخر، ثم اصعد إلى مطلّ بوكا دو إنفيرنو لترى أربع بحيرات في نظرة واحدة. اذهب باكرًا؛ فالغيم يملأ الفوهة عند الظهيرة.",
      },
    },
    {
      title: { en: "Eat a stew cooked by a volcano", ar: "تذوّق يخنةً طهاها بركان" },
      body: {
        en: "At Furnas, pots of cozido, beef, pork, chouriço, cabbage and yam, are buried beside the lake at dawn and dug out around noon, tasting faintly of the earth. Afterwards, soak in the iron-rich thermal pools, warm and the colour of strong tea.",
        ar: "في فورناس تُدفن قدور «الكوزيدو»، لحم بقر وخنزير ونقانق وملفوف وقلقاس، قرب البحيرة عند الفجر وتُستخرج قرابة الظهر وفيها أثرٌ خفيف من طعم الأرض. بعدها استرخِ في الأحواض الحرارية الغنية بالحديد، دافئةً بلون الشاي الثقيل.",
      },
    },
    {
      title: { en: "Go out to meet the whales", ar: "اخرج للقاء الحيتان" },
      body: {
        en: "Boats leave Ponta Delgada and Vila Franca do Campo with a marine biologist aboard, directed by spotters on the cliffs. Sperm whales and dolphins are seen in every season; blue and fin whales pass through in spring.",
        ar: "تنطلق القوارب من بونتا ديلغادا وفيلا فرانكا دو كامبو وعلى متنها عالِم أحياء بحرية، يوجّهها مراقبون على الجروف. تُشاهَد حيتان العنبر والدلافين في كل الفصول، وتعبر الحيتان الزرقاء والزعنفية في الربيع.",
      },
    },
    {
      title: { en: "Swim where the hot spring meets the sea", ar: "اسبح حيث يلتقي الينبوع الحارّ بالبحر" },
      body: {
        en: "At Ponta da Ferraria a volcanic spring rises inside a tidal rock pool. Arrive around low tide, hold the ropes, and let each wave mix the cold Atlantic with the hot water at your back.",
        ar: "في بونتا دا فيراريا ينبع ماء بركاني حارّ داخل حوض صخري يغمره المدّ. احضر قرابة وقت الجَزْر، وتمسّك بالحبال، ودع كل موجة تمزج برودة الأطلسي بالماء الساخن خلف ظهرك.",
      },
    },
    {
      title: { en: "Take tea on the north coast", ar: "اشرب الشاي على الساحل الشمالي" },
      body: {
        en: "The Gorreana estate has grown and processed tea above the ocean since 1883. Walk the trail through the terraces, watch the old British machinery at work, and drink a cup on the terrace for nothing.",
        ar: "تزرع مزرعة غوريانا الشاي وتصنّعه فوق المحيط منذ عام 1883. امشِ في الدرب بين المدرّجات، وشاهد الآلات البريطانية القديمة وهي تعمل، واشرب كوبًا في الشرفة بلا مقابل.",
      },
    },
  ],
  highlights: [
    {
      id: "sete-cidades",
      name: { en: "Sete Cidades", ar: "سيتي سيداديس" },
      kind: "viewpoint",
      description: {
        en: "A caldera five kilometres across holding the twin Blue and Green lakes and a small white village.",
        ar: "فوهة بركانية قطرها خمسة كيلومترات تضم البحيرتين التوأمين الزرقاء والخضراء وقرية بيضاء صغيرة.",
      },
      coords: { lat: 37.855, lng: -25.787 },
    },
    {
      id: "lagoa-do-fogo",
      name: { en: "Lagoa do Fogo", ar: "بحيرة فوغو" },
      kind: "nature",
      description: {
        en: "A protected crater lake high in the centre of São Miguel, reached on foot down a steep path from the road.",
        ar: "بحيرة بركانية محمية في أعالي وسط ساو ميغيل، يُنزل إليها مشيًا عبر درب شديد الانحدار من الطريق.",
      },
      coords: { lat: 37.763, lng: -25.476 },
    },
    {
      id: "furnas",
      name: { en: "Furnas", ar: "فورناس" },
      kind: "food",
      description: {
        en: "A spa village inside a volcanic valley, with boiling springs, fumaroles, botanical gardens and the island's earth-cooked stew.",
        ar: "قرية استشفاء داخل وادٍ بركاني، فيها ينابيع تغلي وفوّهات بخار وحدائق نباتية واليخنة المطهوّة في باطن الأرض.",
      },
      coords: { lat: 37.773, lng: -25.315 },
    },
    {
      id: "gorreana-tea",
      name: { en: "Gorreana Tea Plantation", ar: "مزرعة شاي غوريانا" },
      kind: "culture",
      description: {
        en: "Europe's oldest working tea estate, its hedged rows running down towards the sea on the north coast.",
        ar: "أقدم مزرعة شاي عاملة في أوروبا، تنحدر صفوفها المشذّبة نحو البحر على الساحل الشمالي.",
      },
      coords: { lat: 37.818, lng: -25.402 },
    },
    {
      id: "ponta-da-ferraria",
      name: { en: "Ponta da Ferraria", ar: "بونتا دا فيراريا" },
      kind: "nature",
      description: {
        en: "A black lava headland at the island's western tip where a hot spring warms a natural ocean pool.",
        ar: "رأسٌ من الحمم السوداء في الطرف الغربي للجزيرة، حيث يدفّئ ينبوع حارّ حوضًا طبيعيًا في المحيط.",
      },
      coords: { lat: 37.858, lng: -25.852 },
    },
    {
      id: "portas-da-cidade",
      name: { en: "Portas da Cidade, Ponta Delgada", ar: "بوّابات المدينة، بونتا ديلغادا" },
      kind: "landmark",
      description: {
        en: "The three 18th-century arches of white lime and black basalt that stand for the island's capital, on a square paved in wave-patterned stone.",
        ar: "ثلاثة أقواس من القرن الثامن عشر بالجير الأبيض والبازلت الأسود ترمز إلى عاصمة الجزيرة، في ساحة مرصوفة بحجارة على هيئة الموج.",
      },
      coords: { lat: 37.739, lng: -25.668 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days on São Miguel", ar: "أربعة أيام في ساو ميغيل" },
      days: 4,
      summary: {
        en: "The green island from end to end: both great craters, the hot springs and a morning at sea.",
        ar: "الجزيرة الخضراء من طرفها إلى طرفها: الفوهتان الكبريان، والينابيع الحارّة، وصباحٌ في عرض البحر.",
      },
      outline: [
        {
          en: "Ponta Delgada: the old town's basalt-and-whitewash churches, the market, a pineapple greenhouse.",
          ar: "بونتا ديلغادا: كنائس البلدة القديمة بالبازلت والجير، والسوق، ودفيئة لزراعة الأناناس.",
        },
        {
          en: "Sete Cidades rim walk and Boca do Inferno; late-afternoon swim at Ponta da Ferraria.",
          ar: "المشي على حافة سيتي سيداديس ومطلّ بوكا دو إنفيرنو؛ وسباحة قبيل الغروب في بونتا دا فيراريا.",
        },
        {
          en: "Whale watching in the morning; Lagoa do Fogo and the north-coast tea estate after lunch.",
          ar: "مشاهدة الحيتان صباحًا؛ وبحيرة فوغو ومزرعة الشاي على الساحل الشمالي بعد الغداء.",
        },
        {
          en: "Furnas: cozido by the lake, the gardens and a long thermal soak before the flight.",
          ar: "فورناس: الكوزيدو عند البحيرة، والحدائق، وجلسة طويلة في المياه الحرارية قبل الرحلة.",
        },
      ],
    },
    {
      title: { en: "Seven days, three islands", ar: "سبعة أيام وثلاث جزر" },
      days: 7,
      summary: {
        en: "São Miguel first, then a short flight west to Pico's lava vineyards and Faial's sailors' harbour.",
        ar: "ساو ميغيل أولًا، ثم رحلة جوية قصيرة غربًا إلى كروم بيكو المزروعة في الحمم ومرفأ البحّارة في فايال.",
      },
      outline: [
        {
          en: "Arrive in Ponta Delgada; evening on the waterfront.",
          ar: "الوصول إلى بونتا ديلغادا؛ وأمسية على الواجهة البحرية.",
        },
        {
          en: "Sete Cidades and the west coast.",
          ar: "سيتي سيداديس والساحل الغربي.",
        },
        {
          en: "Lagoa do Fogo, Gorreana and Furnas; stay the night among the springs.",
          ar: "بحيرة فوغو وغوريانا وفورناس؛ والمبيت بين الينابيع.",
        },
        {
          en: "Fly to Pico; walk the UNESCO-listed vineyards walled in black basalt at Criação Velha.",
          ar: "السفر جوًّا إلى بيكو؛ والمشي بين الكروم المسوّرة بالبازلت الأسود في كريساو فيليا، المدرجة في قائمة اليونسكو.",
        },
        {
          en: "Whales from Lajes do Pico, or the full-day climb of the volcano for the fit.",
          ar: "الحيتان من لاجيس دو بيكو، أو صعود البركان في يومٍ كامل لمن يقدر عليه.",
        },
        {
          en: "Ferry across the channel to Horta on Faial; the painted marina wall and the Capelinhos ash fields.",
          ar: "العبّارة عبر القناة إلى هورتا في فايال؛ جدار المرسى المرسوم وحقول الرماد في كابيلينيوس.",
        },
        {
          en: "Morning in Horta, then the flight home via Ponta Delgada or Lisbon.",
          ar: "صباحٌ في هورتا، ثم العودة جوًّا عبر بونتا ديلغادا أو لشبونة.",
        },
      ],
    },
  ],
  language: { en: "Portuguese", ar: "البرتغالية" },
  timezone: "Atlantic/Azores",
  idealNights: 6,
};

export default azores;
