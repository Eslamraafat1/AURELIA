import type { Destination } from "@/lib/types";

const alula: Destination = {
  slug: "alula",
  name: { en: "AlUla", ar: "العُلا" },
  countryCode: "SA",
  region: { en: "Madinah Province, north-west Arabia", ar: "منطقة المدينة المنورة، شمال غرب الجزيرة العربية" },
  continent: "asia",
  group: "desert",
  theme: "desert",
  climate: "desert",
  styles: ["culture", "luxury", "adventure"],
  interests: ["culture", "architecture", "nature"],
  feelings: ["stillness", "culture"],
  budgetTier: 3,
  adventureLevel: 2,
  featured: false,
  coords: { lat: 26.608, lng: 37.923 },
  tagline: { en: "Sandstone, silence and two thousand years", ar: "حجر رملي وصمت وألفا عام" },
  summary: {
    en: "A green oasis valley walled by sandstone, where Nabataean tombs, Dadanite inscriptions and a mudbrick old town sit along the old incense road.",
    ar: "وادٍ أخضر تحرسه جبال الحجر الرملي، تتجاور فيه مقابر الأنباط ونقوش دادان وبلدة طينية قديمة على درب البخور القديم.",
  },
  intro: [
    {
      en: "The valley arrives all at once. For an hour the road from the airport crosses a plain the colour of dry biscuit, and then the sandstone begins: towers, fins and arches in ochre and rust, with a ribbon of date palms running along their feet for more than twenty kilometres. Caravans carrying frankincense north from Yemen stopped here because there was water. Everything else in AlUla follows from that fact.",
      ar: "يظهر الوادي دفعة واحدة. ساعة كاملة والطريق من المطار يقطع سهلاً بلون الرمل الباهت، ثم يبدأ الحجر الرملي: أبراج وزعانف وأقواس بدرجات المغرة والصدأ، وعند أقدامها شريط من النخيل يمتد أكثر من عشرين كيلومتراً. هنا كانت قوافل اللُّبان القادمة من اليمن تحطّ رحالها لأن الماء هنا، وكل ما في العُلا بعد ذلك نتيجة لهذه الحقيقة.",
    },
    {
      en: "At Hegra, the Nabataeans who built Petra cut more than a hundred tombs into isolated outcrops, their facades still sharp enough to read the chisel strokes. Closer to town the older kingdoms of Dadan and Lihyan left lion-guarded tombs high in a red cliff and, at Jabal Ikmah, a canyon of inscriptions that reads like a noticeboard from the first millennium BCE. The old town itself, a maze of some nine hundred mudbrick houses, was lived in until the 1980s.",
      ar: "في الحِجر نحت الأنباط، بُناة البتراء، أكثر من مئة مقبرة في كتل صخرية منفردة، وما زالت واجهاتها حادّة إلى حدّ أنك تقرأ عليها ضربات الإزميل. وأقرب إلى البلدة تركت مملكتا دادان ولحيان مقابر تحرسها الأسود في أعلى جرف أحمر، وتركتا في جبل عكمة شِعباً من النقوش أشبه بلوحة إعلانات من الألف الأول قبل الميلاد. أما البلدة القديمة، وهي متاهة من نحو تسعمئة بيت طيني، فظلّت مسكونة حتى ثمانينيات القرن الماضي.",
    },
    {
      en: "AlUla rewards an unhurried day. Mornings belong to the sites, while the stone is cool and the light rakes across the carving. The middle hours are for shade: the oasis trail, a plate of dates, cardamom coffee poured from a brass dallah. Then the rock turns copper, the temperature drops ten degrees in an hour, and the sky fills with more stars than most visitors have seen in years.",
      ar: "العُلا تكافئ من يمنحها يوماً بلا استعجال. الصباح للمواقع الأثرية، حين يكون الحجر بارداً والضوء مائلاً يُبرز النقش. وساعات الظهيرة للظل: درب الواحة، وطبق من التمر، وقهوة بالهيل تُصبّ من دلّة نحاسية. ثم يكتسي الصخر لون النحاس، وتهبط الحرارة عشر درجات في ساعة، وتمتلئ السماء بنجوم لم يرَ أكثر الزوار مثلها منذ سنين.",
    },
  ],
  bestSeasons: { en: "October – March", ar: "أكتوبر – مارس" },
  bestMonths: [10, 11, 12, 1, 2, 3],
  climateNote: {
    en: "A high desert climate: warm, clear winter days with cold nights that call for a jacket, and summers above 40°C when sightseeing shrinks to dawn and dusk. Rain is rare and brief.",
    ar: "مناخ صحراوي مرتفع: نهارات شتوية دافئة صافية وليالٍ باردة تستدعي سترة، وصيف يتجاوز 40 درجة مئوية تنحصر فيه الجولات في الفجر والغروب. المطر نادر وعابر.",
  },
  climateData: [
    { month: 1, highC: 21, lowC: 7, rainMm: 6 },
    { month: 2, highC: 24, lowC: 9, rainMm: 3 },
    { month: 3, highC: 28, lowC: 13, rainMm: 5 },
    { month: 4, highC: 33, lowC: 17, rainMm: 6 },
    { month: 5, highC: 37, lowC: 22, rainMm: 3 },
    { month: 6, highC: 40, lowC: 24, rainMm: 0 },
    { month: 7, highC: 41, lowC: 25, rainMm: 0 },
    { month: 8, highC: 41, lowC: 26, rainMm: 1 },
    { month: 9, highC: 39, lowC: 23, rainMm: 0 },
    { month: 10, highC: 34, lowC: 18, rainMm: 4 },
    { month: 11, highC: 27, lowC: 13, rainMm: 10 },
    { month: 12, highC: 22, lowC: 8, rainMm: 5 },
  ],
  priceFrom: 420,
  priceTo: 900,
  cover: {
    src: "/images/destinations/alula/cover.webp",
    alt: {
      en: "Qasr al-Farid, a Nabataean tomb facade carved into a single rounded sandstone outcrop standing alone on the desert plain at Hegra",
      ar: "قصر الفريد، واجهة مقبرة نبطية منحوتة في كتلة مستديرة منفردة من الحجر الرملي تقف وحدها على السهل الصحراوي في الحِجر",
    },
    caption: {
      en: "Qasr al-Farid, the Lonely Castle: begun from the top down in the first century CE and never finished.",
      ar: "قصر الفريد: بدأ نحته من الأعلى إلى الأسفل في القرن الأول الميلادي ولم يكتمل قط.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/alula/01.webp",
      alt: {
        en: "Roofless mudbrick houses of AlUla Old Town packed tightly together, seen from above",
        ar: "بيوت البلدة القديمة في العُلا الطينية بلا سقوف، متراصّة بعضها إلى بعض كما تُرى من الأعلى",
      },
      caption: {
        en: "The Old Town from above: some nine hundred houses sharing walls, lanes and shade.",
        ar: "البلدة القديمة من علٍ: نحو تسعمئة بيت تتقاسم الجدران والأزقة والظل.",
      },
    },
    {
      src: "/images/destinations/alula/02.webp",
      alt: {
        en: "Elephant Rock, a sandstone outcrop with a natural arch shaped like the trunk of an elephant, standing on flat sand under a clear sky",
        ar: "جبل الفيل، كتلة من الحجر الرملي فيها قوس طبيعي على هيئة خرطوم فيل، قائمة على رمل منبسط تحت سماء صافية",
      },
      caption: {
        en: "Jabal AlFil, shaped by wind and water over millions of years and by no human hand.",
        ar: "جبل الفيل، نحتته الريح والماء على مدى ملايين السنين ولم تمسسه يد.",
      },
    },
    {
      src: "/images/destinations/alula/03.webp",
      alt: {
        en: "Tall date palms and young banana plants along an earthen irrigation channel in the AlUla oasis, with sandstone cliffs visible beyond",
        ar: "نخيل باسق وشتلات موز على امتداد ساقية ترابية في واحة العُلا، ومن ورائها تلوح جروف الحجر الرملي",
      },
      caption: {
        en: "Inside the oasis, where palms shade the fruit trees and channels carry water from plot to plot.",
        ar: "في قلب الواحة، حيث يظلّل النخيل أشجار الفاكهة وتحمل السواقي الماء من حوض إلى حوض.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk among the tombs of Hegra", ar: "تجوّل بين مقابر الحِجر" },
      body: {
        en: "Saudi Arabia's first UNESCO World Heritage Site is visited with a guide, moving between outcrops by vehicle. Ask for the earliest slot: the facade of Qasr al-Farid, carved from a single boulder and never finished, faces the morning sun.",
        ar: "أول موقع سعودي على قائمة التراث العالمي لليونسكو يُزار برفقة مرشد، وتتنقل فيه بين الكتل الصخرية بالمركبة. اطلب أبكر موعد متاح، فواجهة قصر الفريد، المنحوتة في صخرة واحدة والتي لم تكتمل قط، تستقبل شمس الصباح.",
      },
    },
    {
      title: { en: "Read the canyon at Jabal Ikmah", ar: "اقرأ الشِّعب في جبل عكمة" },
      body: {
        en: "Hundreds of inscriptions in Dadanitic and other early Arabian scripts cover the walls of a narrow gorge: offerings, names, records of pilgrimage. It is ten quiet minutes on foot, and the lettering is clearest in late afternoon shade.",
        ar: "مئات النقوش بالخط الداداني وخطوط عربية قديمة أخرى تغطي جدران شِعب ضيق: قرابين وأسماء وتدوين لرحلات حج. عشر دقائق هادئة سيراً على الأقدام، والحروف أوضح ما تكون في ظل العصر.",
      },
    },
    {
      title: { en: "Lose an hour in the Old Town", ar: "أضِع ساعة في البلدة القديمة" },
      body: {
        en: "Roofless mudbrick houses lean together along lanes barely wider than a loaded donkey. Climb to the tenth-century fort for the view over the palms, then come down to the restored market street for dates and citrus from the oasis.",
        ar: "بيوت طينية بلا سقوف تتساند على أزقة لا تكاد تتسع لحمار محمَّل. اصعد إلى القلعة التي تعود إلى القرن العاشر لتطلّ على النخيل، ثم انزل إلى سوق البلدة المرمَّم لتذوق تمر الواحة وحمضياتها.",
      },
    },
    {
      title: { en: "Follow the oasis on foot", ar: "اتبع الواحة سيراً" },
      body: {
        en: "A shaded trail runs between mud walls and irrigation channels, under date palms planted over orange, lemon and moringa. In the heat of the day it is several degrees cooler than the road beside it.",
        ar: "درب ظليل يمضي بين جدران الطين وسواقي الري، تحت نخيل زُرعت في ظله أشجار البرتقال والليمون والمورينغا. في حرّ النهار يكون أبرد من الطريق المجاور بدرجات.",
      },
    },
    {
      title: { en: "Stay out for the stars", ar: "ابقَ في الخارج حتى تظهر النجوم" },
      body: {
        en: "Begin at Elephant Rock as the sandstone goes from amber to violet, then drive out beyond the last lights. With no city for hundreds of kilometres, the Milky Way is plain to the naked eye on moonless nights.",
        ar: "ابدأ عند جبل الفيل حين يتحول الحجر الرملي من الكهرماني إلى البنفسجي، ثم امضِ بالسيارة إلى ما بعد آخر الأضواء. لا مدينة على مدى مئات الكيلومترات، ودرب التبّانة يُرى بالعين المجردة في الليالي التي يغيب فيها القمر.",
      },
    },
  ],
  highlights: [
    {
      id: "hegra",
      name: { en: "Hegra (Mada'in Salih)", ar: "الحِجر (مدائن صالح)" },
      kind: "landmark",
      description: {
        en: "The southern city of the Nabataean kingdom: more than 110 rock-cut tombs from the first centuries BCE and CE, spread across a sandy plain.",
        ar: "حاضرة الأنباط الجنوبية: أكثر من 110 مقابر منحوتة في الصخر تعود إلى القرن الأول قبل الميلاد والقرن الأول الميلادي، موزعة على سهل رملي.",
      },
      coords: { lat: 26.791, lng: 37.953 },
    },
    {
      id: "dadan",
      name: { en: "Dadan", ar: "دادان" },
      kind: "culture",
      description: {
        en: "Capital of the Dadanite and Lihyanite kingdoms, with square tombs cut into the cliff above the excavations, two of them guarded by carved lions.",
        ar: "عاصمة مملكتي دادان ولحيان، بمقابرها المربعة المنحوتة في الجرف فوق موقع التنقيب، واثنتان منها تحرسهما أسود منقوشة.",
      },
      coords: { lat: 26.655, lng: 37.915 },
    },
    {
      id: "jabal-ikmah",
      name: { en: "Jabal Ikmah", ar: "جبل عكمة" },
      kind: "culture",
      description: {
        en: "A gorge often called an open-air library for its hundreds of ancient inscriptions and petroglyphs, listed on UNESCO's Memory of the World register.",
        ar: "شِعب يوصف بالمكتبة المفتوحة لما فيه من مئات النقوش والرسوم الصخرية القديمة، وهو مدرج في سجل ذاكرة العالم لدى اليونسكو.",
      },
      coords: { lat: 26.688, lng: 37.898 },
    },
    {
      id: "alula-old-town",
      name: { en: "AlUla Old Town", ar: "البلدة القديمة في العُلا" },
      kind: "landmark",
      description: {
        en: "A dense settlement of mudbrick and stone houses below a small fort, a stop for pilgrims travelling from Damascus to Makkah and inhabited into the 1980s.",
        ar: "تجمّع متراصّ من بيوت الطين والحجر عند سفح قلعة صغيرة، كان محطة للحجاج القادمين من دمشق إلى مكة المكرمة وبقي مأهولاً حتى الثمانينيات.",
      },
      coords: { lat: 26.624, lng: 37.915 },
    },
    {
      id: "elephant-rock",
      name: { en: "Elephant Rock (Jabal AlFil)", ar: "جبل الفيل" },
      kind: "viewpoint",
      description: {
        en: "A sandstone monolith some fifty metres high, weathered into a trunk and body, best seen in the hour either side of sunset.",
        ar: "كتلة من الحجر الرملي بارتفاع نحو خمسين متراً نحتتها الرياح على هيئة خرطوم وجسد، وأجمل ما تكون في الساعة التي تسبق الغروب والتي تليه.",
      },
      coords: { lat: 26.676, lng: 38.0 },
    },
    {
      id: "alula-oasis",
      name: { en: "AlUla Oasis", ar: "واحة العُلا" },
      kind: "nature",
      description: {
        en: "The palm groves that fed the valley for millennia, threaded by walking trails between mud walls, citrus orchards and old farmsteads.",
        ar: "بساتين النخيل التي أطعمت الوادي آلاف السنين، تتخللها دروب للمشي بين جدران الطين وبساتين الحمضيات والمزارع القديمة.",
      },
      coords: { lat: 26.63, lng: 37.918 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Three days on the incense road", ar: "ثلاثة أيام على درب البخور" },
      days: 3,
      summary: {
        en: "The essential sites at the right hours of the day, with long shaded middles and one night kept for the sky.",
        ar: "أهم المواقع في ساعاتها المناسبة من النهار، مع ظهيرات طويلة في الظل وليلة مخصصة للسماء.",
      },
      outline: [
        {
          en: "Day 1 — Arrive, settle in, and walk the Old Town and oasis trail as the afternoon cools; dinner under the palms.",
          ar: "اليوم 1 — الوصول والاستقرار، ثم جولة في البلدة القديمة ودرب الواحة مع انكسار حرّ العصر، وعشاء تحت النخيل.",
        },
        {
          en: "Day 2 — Hegra at first light; rest through midday; Elephant Rock at sunset and stargazing in the open desert.",
          ar: "اليوم 2 — الحِجر مع أول الضوء، ثم راحة في الظهيرة، فجبل الفيل عند الغروب ورصد النجوم في الصحراء المفتوحة.",
        },
        {
          en: "Day 3 — Dadan and Jabal Ikmah in the morning, a last coffee in the market street, and departure.",
          ar: "اليوم 3 — دادان وجبل عكمة صباحاً، وقهوة أخيرة في سوق البلدة، ثم المغادرة.",
        },
      ],
    },
    {
      title: { en: "Five days of stone and stillness", ar: "خمسة أيام بين الحجر والسكون" },
      days: 5,
      summary: {
        en: "A slower reading of the valley that adds the volcanic plateau, a canyon walk and a full day with nothing scheduled.",
        ar: "قراءة أهدأ للوادي تضيف الحرّة البركانية ومسيراً في أحد الأودية ويوماً كاملاً بلا برنامج.",
      },
      outline: [
        {
          en: "Day 1 — Arrive and take the oasis trail on foot before dinner.",
          ar: "اليوم 1 — الوصول، ثم المشي في درب الواحة قبل العشاء.",
        },
        {
          en: "Day 2 — Hegra in the morning with a guide; the Old Town and its fort at dusk.",
          ar: "اليوم 2 — الحِجر صباحاً مع مرشد، ثم البلدة القديمة وقلعتها عند الغسق.",
        },
        {
          en: "Day 3 — Dadan and Jabal Ikmah; drive up to the basalt plateau of Harrat Uwayrid for the view down the valley at sunset.",
          ar: "اليوم 3 — دادان وجبل عكمة، ثم الصعود إلى حرّة عويرض البازلتية لمشاهدة الوادي من الأعلى عند الغروب.",
        },
        {
          en: "Day 4 — A guided canyon walk among the sandstone formations; nothing planned for the afternoon.",
          ar: "اليوم 4 — مسير برفقة مرشد بين تكوينات الحجر الرملي، وعصر بلا مواعيد.",
        },
        {
          en: "Day 5 — Sunrise at Elephant Rock, a slow breakfast, and departure.",
          ar: "اليوم 5 — شروق الشمس عند جبل الفيل، ففطور على مهل، ثم المغادرة.",
        },
      ],
    },
  ],
  language: { en: "Arabic", ar: "العربية" },
  timezone: "Asia/Riyadh",
  idealNights: 3,
};

export default alula;
