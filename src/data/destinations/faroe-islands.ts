import type { Destination } from "@/lib/types";

const faroeIslands: Destination = {
  slug: "faroe-islands",
  name: { en: "Faroe Islands", ar: "جزر فارو" },
  countryCode: "FO",
  region: { en: "North Atlantic", ar: "شمال المحيط الأطلسي" },
  continent: "europe",
  group: "hidden",
  theme: "wild",
  climate: "subarctic",
  styles: ["adventure", "slow"],
  interests: ["nature", "food"],
  feelings: ["nature", "stillness", "adventure"],
  budgetTier: 2,
  adventureLevel: 3,
  featured: false,
  coords: { lat: 62.01, lng: -6.772 },
  tagline: {
    en: "Eighteen islands, all weather, no trees",
    ar: "ثماني عشرة جزيرة، وكل الفصول في يوم",
  },
  summary: {
    en: "Basalt cliffs, turf-roofed villages and waterfalls that drop straight into the Atlantic, halfway between Scotland and Iceland. Come for the walking and the quiet, and let the weather set the plan.",
    ar: "جروف من البازلت وقرى بأسقف عشبية وشلالات تسقط مباشرة في الأطلسي، في منتصف المسافة بين اسكتلندا وآيسلندا. تعال للمشي وللهدوء، ودع الطقس يضع الخطة.",
  },
  intro: [
    {
      en: "From the air the Faroes look like something left unfinished: eighteen green wedges tilted out of the North Atlantic, their western edges sheared off into cliffs. On the ground the first thing you notice is the sound. Wind in the grass, oystercatchers, water running off every slope. There are no native trees, about fifty-four thousand people and rather more sheep, and nowhere on the islands is more than five kilometres from the sea.",
      ar: "من الجو تبدو جزر فارو كأنها عملٌ لم يكتمل: ثمانية عشر إسفينًا أخضر تميل خارجةً من شمال الأطلسي، وقد قُطعت حوافّها الغربية جروفًا شاهقة. وعلى الأرض، أول ما يلفتك هو الصوت: الريح في العشب، وطيور صائد المحار، والماء المنحدر من كل سفح. لا أشجار أصيلة هنا، ونحو أربعة وخمسين ألف إنسان وأغنام تفوقهم عددًا، ولا تبعد أي نقطة في الجزر أكثر من خمسة كيلومترات عن البحر.",
    },
    {
      en: "The villages are small and exact. Black-tarred houses with grass growing on the roofs, a white church, a boathouse, a football pitch squeezed onto the only flat ground. Until 2004 the postman reached Gásadalur by walking over a mountain three times a week; now a tunnel does it in two minutes, and the waterfall below the village still falls thirty metres into the surf as it always has. Sub-sea tunnels and a few stubborn ferries stitch the rest together, so that a week is enough to see a great deal.",
      ar: "القرى صغيرة ودقيقة التفاصيل: بيوت مطلية بالقطران الأسود ينبت العشب على أسطحها، وكنيسة بيضاء، ومرفأ قوارب، وملعب كرة قدم محشور في الأرض المستوية الوحيدة. حتى عام 2004 كان ساعي البريد يبلغ قرية غاسادالور سيرًا فوق الجبل ثلاث مرات في الأسبوع؛ أما اليوم فيختصر النفق الرحلة في دقيقتين، وما زال الشلال أسفل القرية يهوي ثلاثين مترًا في الزبد كما كان دائمًا. تربط الأنفاق البحرية وبضع عبّاراتٍ عنيدة بقية الجزر، فيكفي أسبوع لرؤية الكثير.",
    },
    {
      en: "Nothing here performs for visitors, which is the appeal. You walk the old cairn-marked paths between settlements, wait out a squall in a café in Tórshavn, and eat what the islands have always eaten: langoustine from the fjords, lamb hung to ferment in the salt wind. The light changes every ten minutes. Bring waterproofs and patience, and expect to use both.",
      ar: "لا شيء هنا يتزيّن للزائر، وفي ذلك جاذبيته. تمشي على الدروب القديمة التي تدلّ عليها أكوام الحجارة بين القرى، وتنتظر انقضاء العاصفة في مقهى في تورسهافن، وتأكل ما أكلته الجزر دائمًا: جراد البحر من المضايق، ولحم الضأن المعلّق ليتخمّر في الريح المالحة. الضوء يتبدّل كل عشر دقائق. أحضر معطفًا واقيًا من المطر وكثيرًا من الصبر، وتوقّع أن تحتاج إليهما معًا.",
    },
  ],
  bestSeasons: { en: "May – September", ar: "مايو – سبتمبر" },
  bestMonths: [5, 6, 7, 8, 9],
  climateNote: {
    en: "The Gulf Stream keeps the islands mild and damp all year: rarely above 13°C in summer, rarely below freezing in winter. June and July bring near-endless daylight and the puffins; fog and rain can arrive in any month.",
    ar: "يُبقي تيار الخليج الجزر معتدلة رطبة طوال العام: قلّما تتجاوز الحرارة 13 درجة صيفًا، وقلّما تهبط دون الصفر شتاءً. يأتي يونيو ويوليو بنهارٍ شبه متصل وبطيور البفن، أما الضباب والمطر فقد يحلّان في أي شهر.",
  },
  climateData: [
    { month: 1, highC: 6, lowC: 2, rainMm: 140 },
    { month: 2, highC: 6, lowC: 1, rainMm: 115 },
    { month: 3, highC: 6, lowC: 2, rainMm: 130 },
    { month: 4, highC: 7, lowC: 3, rainMm: 90 },
    { month: 5, highC: 9, lowC: 5, rainMm: 65 },
    { month: 6, highC: 11, lowC: 7, rainMm: 60 },
    { month: 7, highC: 13, lowC: 9, rainMm: 70 },
    { month: 8, highC: 13, lowC: 9, rainMm: 95 },
    { month: 9, highC: 11, lowC: 8, rainMm: 125 },
    { month: 10, highC: 9, lowC: 6, rainMm: 150 },
    { month: 11, highC: 7, lowC: 3, rainMm: 140 },
    { month: 12, highC: 6, lowC: 2, rainMm: 145 },
  ],
  priceFrom: 320,
  priceTo: 620,
  cover: {
    src: "/images/destinations/faroe-islands/cover.webp",
    alt: {
      en: "Múlafossur waterfall dropping from green cliffs into the Atlantic below the village of Gásadalur",
      ar: "شلال مولافوسور يهوي من جروف خضراء إلى الأطلسي أسفل قرية غاسادالور",
    },
    caption: {
      en: "Gásadalur, reached on foot over the mountain until 2004.",
      ar: "غاسادالور، قريةٌ لم يكن يُوصَل إليها إلا سيرًا فوق الجبل حتى عام 2004.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/faroe-islands/01.webp",
      alt: {
        en: "Turf-roofed stone farm buildings above a tidal lagoon enclosed by steep green mountains at Saksun",
        ar: "مبانٍ ريفية حجرية بأسقف عشبية تطل على بحيرة مدّية تحيط بها جبال خضراء شديدة الانحدار في ساكسون",
      },
      caption: {
        en: "Saksun, where the tide decides whether you can walk to the sea.",
        ar: "ساكسون، حيث يقرّر المدّ إن كنت ستبلغ البحر مشيًا.",
      },
    },
    {
      src: "/images/destinations/faroe-islands/02.webp",
      alt: {
        en: "Red-painted timber buildings with grass roofs along a cobbled lane on the Tinganes peninsula in Tórshavn",
        ar: "مبانٍ خشبية مطلية بالأحمر بأسقف عشبية على زقاق مرصوف في شبه جزيرة تينغانيس في تورسهافن",
      },
      caption: {
        en: "Tinganes: a parliament has met on this rock since the Viking age.",
        ar: "تينغانيس: على هذه الصخرة ينعقد مجلس الحكم منذ عصر الفايكنغ.",
      },
    },
    {
      src: "/images/destinations/faroe-islands/03.webp",
      alt: {
        en: "A solitary house on a grassy shore near Eiði, with a high sea cliff and two rock stacks under heavy cloud",
        ar: "بيت منفرد على شاطئ عشبي قرب إيدي، وخلفه جرف بحري شاهق وصخرتان منتصبتان في الماء تحت غيوم ثقيلة",
      },
      caption: {
        en: "Risin and Kellingin, the giant and the witch, turned to stone off Eysturoy.",
        ar: "ريسين وكيلينغين، العملاق والساحرة، وقد تحوّلا إلى حجر قبالة إيستوروي.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the old postman's path to Gásadalur", ar: "امشِ على درب ساعي البريد القديم إلى غاسادالور" },
      body: {
        en: "Leave the tunnel to the cars and take the mountain path from Bøur instead, about two and a half hours over a 400-metre pass with Mykines and the sea stacks of Tindhólmur at your back. The waterfall is waiting at the end.",
        ar: "اترك النفق للسيارات واسلك درب الجبل من قرية بور؛ نحو ساعتين ونصف عبر ممرٍّ يرتفع 400 متر، وجزيرة ميكينيس وصخور تيندهولمور خلف ظهرك. والشلال في انتظارك عند النهاية.",
      },
    },
    {
      title: { en: "Sit among the puffins on Mykines", ar: "اجلس بين طيور البفن في ميكينيس" },
      body: {
        en: "Between May and August the westernmost island is thick with puffins and gannets. The ferry from Sørvágur runs when the swell allows, numbers are limited and a hiking fee applies, so book ahead and keep a spare day.",
        ar: "بين مايو وأغسطس تعجّ أقصى الجزر غربًا بطيور البفن والأطيش. تُبحر العبّارة من سورفاغور حين يسمح الموج، والأعداد محدودة وللمسار رسمٌ خاص، فاحجز مسبقًا واترك يومًا احتياطيًا.",
      },
    },
    {
      title: { en: "Follow the lake that hangs over the ocean", ar: "اتبع البحيرة المعلّقة فوق المحيط" },
      body: {
        en: "The path along Sørvágsvatn ends at the Trælanípa cliff, where the lake appears to float a hundred metres above the sea. It is an easy three-hour return, best in the early morning before the wind gets up.",
        ar: "ينتهي المسار المحاذي لبحيرة سورفاغسفاتن عند جرف ترايلانيبا، حيث تبدو البحيرة كأنها تطفو مئة متر فوق البحر. ثلاث ساعات سهلة ذهابًا وإيابًا، وأفضل أوقاتها الصباح الباكر قبل أن تشتدّ الريح.",
      },
    },
    {
      title: { en: "Lose an afternoon in Tórshavn", ar: "أضِع عصرًا كاملًا في تورسهافن" },
      body: {
        en: "One of the world's smallest capitals fits around a single harbour. Wander the tarred lanes of Tinganes and Reyn, look into the wool shops on Niels Finsens gøta, and take coffee by the boats when the rain comes through.",
        ar: "إحدى أصغر عواصم العالم تلتفّ حول مرفأ واحد. تجوّل في أزقة تينغانيس وراين المطلية بالقطران، وتفحّص متاجر الصوف في شارع نيلز فينسن، واشرب قهوتك قرب القوارب حين يمرّ المطر.",
      },
    },
    {
      title: { en: "Eat at a farmer's table", ar: "تناول العشاء على مائدة مزارع" },
      body: {
        en: "Heimablídni, home hospitality, means supper in a family's own dining room: fish soup, ræst lamb with its sharp fermented edge, rhubarb from the garden, and stories about the winter.",
        ar: "«هايمابليدني»، أي ضيافة البيت، تعني عشاءً في غرفة طعام أسرة من أهل الجزر: حساء السمك، ولحم الضأن المخمّر «رايست» بنكهته الحادّة، وراوند من الحديقة، وحكايات عن الشتاء.",
      },
    },
  ],
  highlights: [
    {
      id: "mulafossur",
      name: { en: "Múlafossur, Gásadalur", ar: "شلال مولافوسور، غاسادالور" },
      kind: "nature",
      description: {
        en: "A waterfall that drops directly off the cliff into the sea beneath a village of a dozen houses on Vágar.",
        ar: "شلال يسقط من حافة الجرف مباشرة إلى البحر أسفل قرية من بضعة بيوت في جزيرة فاغار.",
      },
      coords: { lat: 62.107, lng: -7.435 },
    },
    {
      id: "saksun",
      name: { en: "Saksun", ar: "ساكسون" },
      kind: "viewpoint",
      description: {
        en: "A turf-roofed church and farm above a tidal lagoon that was a deep harbour until a storm filled it with sand in the 1600s.",
        ar: "كنيسة ومزرعة بأسقف عشبية فوق بحيرة مدّية كانت مرفأً عميقًا حتى ردمتها عاصفة بالرمال في القرن السابع عشر.",
      },
      coords: { lat: 62.248, lng: -7.176 },
    },
    {
      id: "tinganes",
      name: { en: "Tinganes, Tórshavn", ar: "تينغانيس، تورسهافن" },
      kind: "landmark",
      description: {
        en: "The rocky point where the Faroese assembly first gathered more than a thousand years ago, still home to the government in red timber houses.",
        ar: "الرأس الصخري الذي اجتمع عليه مجلس أهل فارو أول مرة قبل أكثر من ألف عام، وما زالت الحكومة تقيم فيه داخل بيوت خشبية حمراء.",
      },
      coords: { lat: 62.008, lng: -6.77 },
    },
    {
      id: "kirkjubour",
      name: { en: "Kirkjubøur", ar: "كيركيوبور" },
      kind: "culture",
      description: {
        en: "The medieval seat of the Faroese bishops, with the roofless Magnus Cathedral and a log farmhouse lived in by the same family for seventeen generations.",
        ar: "مقرّ أساقفة فارو في العصور الوسطى، وفيه كاتدرائية ماغنوس التي لا سقف لها وبيت ريفي من جذوع الخشب تسكنه العائلة نفسها منذ سبعة عشر جيلًا.",
      },
      coords: { lat: 61.955, lng: -6.794 },
    },
    {
      id: "gjogv",
      name: { en: "Gjógv", ar: "غيوغف" },
      kind: "nature",
      description: {
        en: "A village on the north coast of Eysturoy named for its 200-metre sea gorge, used for centuries as a natural harbour.",
        ar: "قرية على الساحل الشمالي لجزيرة إيستوروي سُمّيت باسم أخدودها البحري الممتد 200 متر، وقد استُخدم قرونًا مرفأً طبيعيًا.",
      },
      coords: { lat: 62.325, lng: -6.943 },
    },
    {
      id: "mykines",
      name: { en: "Mykines", ar: "ميكينيس" },
      kind: "nature",
      description: {
        en: "The westernmost island: one village, a lighthouse on an islet reached by footbridge, and tens of thousands of nesting seabirds in summer.",
        ar: "أقصى الجزر غربًا: قرية واحدة، ومنارة على جُزيرة يُعبر إليها بجسر مشاة، وعشرات الآلاف من الطيور البحرية المعشِّشة صيفًا.",
      },
      coords: { lat: 62.104, lng: -7.646 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days on Vágar and Streymoy", ar: "أربعة أيام في فاغار وستريموي" },
      days: 4,
      summary: {
        en: "The two best-connected islands: waterfalls, the capital and the north-coast villages, with slack for bad weather.",
        ar: "أفضل جزيرتين اتصالًا: شلالات، والعاصمة، وقرى الساحل الشمالي، مع هامشٍ لسوء الطقس.",
      },
      outline: [
        {
          en: "Land on Vágar; Gásadalur and Múlafossur, then the lakeside walk to Trælanípa.",
          ar: "الهبوط في فاغار؛ غاسادالور وشلال مولافوسور، ثم المشي بمحاذاة البحيرة إلى ترايلانيبا.",
        },
        {
          en: "Through the sub-sea tunnel to Tórshavn; Tinganes, the harbour and Kirkjubøur at dusk.",
          ar: "عبر النفق البحري إلى تورسهافن؛ تينغانيس والمرفأ، وكيركيوبور عند الغسق.",
        },
        {
          en: "North Streymoy: Saksun at low tide, then Tjørnuvík's black beach facing the sea stacks.",
          ar: "شمال ستريموي: ساكسون عند الجَزْر، ثم شاطئ تيورنوفيك الأسود قبالة الصخور البحرية.",
        },
        {
          en: "A last walk above Bøur for the view to Tindhólmur before the flight.",
          ar: "مشيٌ أخير فوق قرية بور لإطلالة تيندهولمور قبل الرحلة الجوية.",
        },
      ],
    },
    {
      title: { en: "Seven days across the islands", ar: "سبعة أيام بين الجزر" },
      days: 7,
      summary: {
        en: "West to north by tunnel and ferry, with a seabird island and a long day among the northern fjords.",
        ar: "من الغرب إلى الشمال عبر الأنفاق والعبّارات، مع جزيرة للطيور البحرية ويومٍ طويل بين المضايق الشمالية.",
      },
      outline: [
        {
          en: "Arrive on Vágar; evening at Gásadalur when the day-trippers have gone.",
          ar: "الوصول إلى فاغار؛ أمسية في غاسادالور بعد رحيل زوّار النهار.",
        },
        {
          en: "Ferry to Mykines for puffins and the lighthouse walk (weather permitting).",
          ar: "العبّارة إلى ميكينيس لطيور البفن ومسار المنارة (إن سمح الطقس).",
        },
        {
          en: "Trælanípa in the morning, then on to Tórshavn and the old town.",
          ar: "ترايلانيبا صباحًا، ثم إلى تورسهافن والبلدة القديمة.",
        },
        {
          en: "Kirkjubøur and a home-hosted supper on a Streymoy farm.",
          ar: "كيركيوبور وعشاء منزلي في مزرعة على جزيرة ستريموي.",
        },
        {
          en: "Saksun and Tjørnuvík, then across the bridge to Eysturoy and Gjógv for the night.",
          ar: "ساكسون وتيورنوفيك، ثم عبور الجسر إلى إيستوروي والمبيت في غيوغف.",
        },
        {
          en: "The northern isles: Klaksvík's harbour and the ferry to Kalsoy for the Kallur lighthouse walk.",
          ar: "الجزر الشمالية: مرفأ كلاكسفيك والعبّارة إلى كالسوي لمسار منارة كالور.",
        },
        {
          en: "Slow return through Eysturoy's villages to the airport.",
          ar: "عودة متمهّلة عبر قرى إيستوروي إلى المطار.",
        },
      ],
    },
  ],
  language: { en: "Faroese and Danish", ar: "الفاروية والدنماركية" },
  timezone: "Atlantic/Faroe",
  idealNights: 5,
};

export default faroeIslands;
