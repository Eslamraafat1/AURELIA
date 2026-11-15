import type { Destination } from "@/lib/types";

const iceland: Destination = {
  slug: "iceland",
  name: { en: "Iceland", ar: "آيسلندا" },
  countryCode: "IS",
  region: { en: "The South Coast and the Golden Circle", ar: "الساحل الجنوبي والدائرة الذهبية" },
  continent: "europe",
  group: "wild",
  theme: "wild",
  climate: "subarctic",
  styles: ["adventure", "luxury", "wellness"],
  interests: ["nature", "wellness"],
  feelings: ["nature", "adventure", "stillness"],
  budgetTier: 3,
  adventureLevel: 3,
  featured: true,
  coords: { lat: 63.419, lng: -19.006 },
  tagline: {
    en: "The earth, still being made",
    ar: "أرض ما زالت قيد التكوين",
  },
  summary: {
    en: "Black beaches, blue ice and waterfalls that drop straight off the old sea cliffs: Iceland's south coast is a week-long lesson in what weather and volcanoes can do.",
    ar: "شواطئ سوداء وجليد أزرق وشلالات تهوي مباشرة من أجراف البحر القديمة: الساحل الجنوبي لآيسلندا درس مدته أسبوع في ما تستطيع أن تصنعه البراكين والطقس.",
  },
  intro: [
    {
      en: "Iceland sits on the Mid-Atlantic Ridge, where the North American and Eurasian plates pull apart by about two centimetres a year, and almost nothing here is old. Lava fields from the last few centuries are still only furred with moss; new craters open on the Reykjanes peninsula; the island's largest ice cap, Vatnajökull, covers some eight per cent of the country and sits on top of active volcanoes. The result is a landscape with very few trees and no soft edges, where you can see the weather coming from an hour away.",
      ar: "تقع آيسلندا على حيد وسط الأطلسي، حيث تتباعد الصفيحتان الأمريكية الشمالية والأوراسية نحو سنتيمترين كل عام، ولا شيء هنا قديم تقريبًا. حقول الحمم التي سالت في القرون الأخيرة لم يكسُها بعدُ إلا زغب من الطحالب؛ وفوهات جديدة تنفتح في شبه جزيرة ريكيانيس؛ وأكبر القلنسوات الجليدية في الجزيرة، فاتنايوكول، تغطي نحو ثمانية في المئة من مساحة البلاد وتجثم فوق براكين نشطة. والنتيجة مشهد قليل الشجر لا ليونة في حوافه، ترى فيه الطقس مقبلًا عليك من مسيرة ساعة.",
    },
    {
      en: "The south coast strings the best of it along a single road. East of Reykjavík, Route 1 runs under a line of former sea cliffs from which Seljalandsfoss and Skógafoss fall sixty metres to the plain. At Vík the sand is black and the basalt stands in organ-pipe columns above a surf that deserves real caution. Further on, glacier tongues come down almost to the tarmac at Skaftafell, and at Jökulsárlón icebergs a thousand years old calve into a lagoon, turn over, and drift out to sea, where the tide leaves them glittering on the beach.",
      ar: "والساحل الجنوبي يجمع أجمل ما فيها على طريق واحد. شرق ريكيافيك يمتد الطريق رقم 1 تحت خط من أجراف بحرية قديمة يهوي منها شلالا سيليالاندسفوس وسكوغافوس ستين مترًا إلى السهل. وعند بلدة فيك يسودّ الرمل وينتصب البازلت أعمدةً كأنابيب الأرغن فوق موج يستحق حذرًا حقيقيًا. وأبعد من ذلك تنحدر ألسنة الأنهار الجليدية حتى تكاد تلامس الإسفلت في سكافتافيل، وفي يوكولسارلون تنفصل جبال جليدية عمرها ألف عام وتسقط في بحيرة، ثم تنقلب وتنجرف إلى البحر، فيتركها المدّ تتلألأ على الشاطئ.",
    },
    {
      en: "There are two Icelands, and you choose by the calendar. From June to August the sun barely sets, the highland roads open and puffins nest on the cliffs at Dyrhólaey. From September to March the days are short and the driving is serious, but the dark brings the aurora, ice caves under the glaciers, and the particular pleasure of a geothermal pool at minus five. In any season: wool, waterproofs, and a plan loose enough to change with the forecast.",
      ar: "ثمة آيسلندتان، والتقويم هو الذي يختار لك. من يونيو إلى أغسطس لا تكاد الشمس تغيب، وتُفتح طرق المرتفعات، وتعشّش طيور البفن على أجراف ديرهولاي. ومن سبتمبر إلى مارس يقصر النهار وتصير القيادة أمرًا جادًّا، لكن الظلام يجيء بالشفق القطبي، وبكهوف الجليد تحت الأنهار الجليدية، وبتلك المتعة الخاصة: حوض مياه حارّة جوفية والحرارة خمس درجات تحت الصفر. وفي كل الفصول: صوف، وثياب واقية من المطر، وخطة مرنة تتبدل مع النشرة الجوية.",
    },
  ],
  bestSeasons: {
    en: "June – August · February – March for the aurora",
    ar: "يونيو – أغسطس · فبراير – مارس لمشاهدة الشفق القطبي",
  },
  bestMonths: [2, 3, 6, 7, 8, 9],
  climateNote: {
    en: "Cool, windy and changeable all year, milder than the latitude suggests thanks to the Gulf Stream. Summer days reach the low teens with near-constant daylight; winter hovers around freezing with only four or five hours of light in December.",
    ar: "باردة عاصفة متقلبة طوال العام، لكنها ألطف مما يوحي به خط العرض بفضل تيار الخليج. نهارات الصيف تبلغ بضع عشرة درجة مع ضوء شبه دائم؛ والشتاء يحوم حول الصفر، ولا يزيد ضوء النهار في ديسمبر على أربع ساعات أو خمس.",
  },
  climateData: [
    { month: 1, highC: 3, lowC: -2, rainMm: 85 },
    { month: 2, highC: 3, lowC: -2, rainMm: 85 },
    { month: 3, highC: 4, lowC: -1, rainMm: 80 },
    { month: 4, highC: 7, lowC: 1, rainMm: 60 },
    { month: 5, highC: 10, lowC: 4, rainMm: 50 },
    { month: 6, highC: 13, lowC: 8, rainMm: 50 },
    { month: 7, highC: 15, lowC: 9, rainMm: 55 },
    { month: 8, highC: 14, lowC: 9, rainMm: 65 },
    { month: 9, highC: 11, lowC: 6, rainMm: 80 },
    { month: 10, highC: 7, lowC: 3, rainMm: 95 },
    { month: 11, highC: 4, lowC: 0, rainMm: 85 },
    { month: 12, highC: 3, lowC: -2, rainMm: 90 },
  ],
  priceFrom: 380,
  priceTo: 900,
  cover: {
    src: "/images/destinations/iceland/cover.webp",
    alt: {
      en: "A jagged grey mountain ridge above black sand dunes tufted with golden grass, under a sky streaked pink at daybreak",
      ar: "سلسلة جبلية رمادية مسنّنة فوق كثبان من الرمل الأسود تعلوها خصل من العشب الذهبي، تحت سماء تخطّطها حمرة الفجر",
    },
    caption: {
      en: "Vestrahorn from the black dunes of Stokksnes, where the south-coast road finally turns north.",
      ar: "جبل فيسترهورن من كثبان ستوكسنيس السوداء، حيث ينعطف طريق الساحل الجنوبي أخيرًا نحو الشمال.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/iceland/01.webp",
      alt: {
        en: "A broad waterfall dropping in a single white sheet from a green cliff into a cloud of spray",
        ar: "شلال عريض يهوي ستارةً بيضاء واحدة من جرف أخضر إلى سحابة من الرذاذ",
      },
      caption: {
        en: "Skógafoss in July, falling off what was once the island's coastline.",
        ar: "سكوغافوس في يوليو، يهوي من حافة كانت ذات يوم ساحل الجزيرة.",
      },
    },
    {
      src: "/images/destinations/iceland/02.webp",
      alt: {
        en: "Pale blue icebergs floating on a calm lagoon with a glacier and mountains in the haze behind",
        ar: "جبال جليدية بأزرق شاحب تطفو على بحيرة ساكنة، ومن خلفها نهر جليدي وجبال يلفّها الضباب",
      },
      caption: {
        en: "Jökulsárlón: a freshly rolled iceberg shows its blue underside before the air turns it white.",
        ar: "يوكولسارلون: جبل جليدي انقلب للتوّ يكشف باطنه الأزرق قبل أن يبيّضه الهواء.",
      },
    },
    {
      src: "/images/destinations/iceland/03.webp",
      alt: {
        en: "Two dark sea stacks standing in rough surf off a black sand beach under a pale sky",
        ar: "صخرتان بحريتان داكنتان تنتصبان وسط موج هائج قبالة شاطئ من الرمل الأسود تحت سماء شاحبة",
      },
      caption: {
        en: "The Reynisdrangar stacks off Reynisfjara; folklore says they are trolls caught by the sunrise.",
        ar: "صخور رينيسدرانغار قبالة رينيسفيارا؛ تقول الحكايات الشعبية إنها غيلان أدركها الشروق فتحجّرت.",
      },
    },
    {
      src: "/images/destinations/iceland/04.webp",
      alt: {
        en: "A small white church with a red roof on a snowy hill beneath green curtains of northern lights",
        ar: "كنيسة بيضاء صغيرة بسقف أحمر على تلة يكسوها الثلج، تحت ستائر خضراء من الشفق القطبي",
      },
      caption: {
        en: "The aurora over the church at Vík, on a clear and very cold night.",
        ar: "الشفق القطبي فوق كنيسة فيك، في ليلة صافية شديدة البرودة.",
      },
    },
    {
      src: "/images/destinations/iceland/05.webp",
      alt: {
        en: "A low turf-roofed church with a white cross, half sunk into the grass behind a stone wall, with trees and a mountainside beyond",
        ar: "كنيسة منخفضة بسقف من العشب يعلوها صليب أبيض، تكاد تغوص في المرج خلف جدار حجري، ومن ورائها أشجار وسفح جبل",
      },
      caption: {
        en: "The turf church at Hof, built in the 1880s and insulated the old way, with earth and grass.",
        ar: "كنيسة هوف المسقوفة بالعشب، بُنيت في ثمانينيات القرن التاسع عشر وعُزلت على الطريقة القديمة: بالتراب والعشب.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk on a glacier", ar: "امشِ على نهر جليدي" },
      body: {
        en: "With crampons, an ice axe and a certified guide, a half-day on Sólheimajökull or the outlet glaciers of Skaftafell takes you among crevasses, moulins and bands of volcanic ash frozen into the ice.",
        ar: "بمسامير الجليد والفأس ومرشد معتمد، يأخذك نصف يوم على سولهايمايوكول أو على الألسنة الجليدية في سكافتافيل بين الشقوق والآبار الجليدية وأشرطة من الرماد البركاني المتجمد في قلب الجليد.",
      },
    },
    {
      title: { en: "Stand behind a waterfall", ar: "قف خلف شلال" },
      body: {
        en: "A path runs right around the back of Seljalandsfoss; expect to get soaked. At Skógafoss, climb the 500-odd steps beside the falls and keep walking upriver, where the crowds vanish after ten minutes.",
        ar: "ثمة ممر يدور خلف شلال سيليالاندسفوس تمامًا؛ وستبتلّ لا محالة. وعند سكوغافوس اصعد الدرجات الخمسمئة ونيّفًا بمحاذاة الشلال وواصل السير عكس مجرى النهر، حيث يختفي الزحام بعد عشر دقائق.",
      },
    },
    {
      title: { en: "Watch ice go out to sea", ar: "راقب الجليد يمضي إلى البحر" },
      body: {
        en: "Take a boat among the icebergs of Jökulsárlón, then cross the road to the black beach where the fragments wash up. Seals fish in the channel between the two.",
        ar: "اركب قاربًا بين الجبال الجليدية في يوكولسارلون، ثم اعبر الطريق إلى الشاطئ الأسود حيث تقذف الأمواج شظاياها. والفقمات تصطاد في القناة الواصلة بينهما.",
      },
    },
    {
      title: { en: "Soak like a local", ar: "استرخِ في الماء كأهل البلد" },
      body: {
        en: "Every Icelandic town has a geothermal pool, and it is where people actually meet. Shower first, choose a hot pot by its temperature, and stay until your shoulders drop.",
        ar: "في كل بلدة آيسلندية مسبح تدفّئه حرارة الأرض، وفيه يلتقي الناس فعلًا. استحمّ أولًا، واختر الحوض الساخن بحسب حرارته، وابقَ حتى يرتخي كتفاك.",
      },
    },
    {
      title: { en: "Wait for the lights", ar: "انتظر الأضواء" },
      body: {
        en: "From September to March, on a clear night away from town, the aurora can appear any time after dark. Check the cloud forecast, bring a flask, and give your eyes twenty minutes to adjust.",
        ar: "من سبتمبر إلى مارس، في ليلة صافية بعيدًا عن أضواء البلدات، قد يظهر الشفق القطبي في أي لحظة بعد حلول الظلام. راجع توقعات الغيوم، واحمل ترمسًا من شراب ساخن، وامنح عينيك عشرين دقيقة لتعتادا العتمة.",
      },
    },
  ],
  highlights: [
    {
      id: "skogafoss",
      name: { en: "Skógafoss", ar: "شلال سكوغافوس" },
      kind: "nature",
      description: {
        en: "A sixty-metre curtain of water, twenty-five metres wide, with rainbows on any sunny afternoon.",
        ar: "ستارة ماء بارتفاع ستين مترًا وعرض خمسة وعشرين، وقوس قزح في كل عصر مشمس.",
      },
      coords: { lat: 63.532, lng: -19.511 },
    },
    {
      id: "reynisfjara",
      name: { en: "Reynisfjara", ar: "شاطئ رينيسفيارا" },
      kind: "nature",
      description: {
        en: "A black-sand beach beneath basalt columns, facing the Reynisdrangar sea stacks.",
        ar: "شاطئ من الرمل الأسود تحت أعمدة بازلتية، قبالة صخور رينيسدرانغار الناتئة من البحر.",
      },
      coords: { lat: 63.404, lng: -19.045 },
    },
    {
      id: "seljalandsfoss",
      name: { en: "Seljalandsfoss", ar: "شلال سيليالاندسفوس" },
      kind: "nature",
      description: {
        en: "The waterfall you can walk behind, fed by meltwater from Eyjafjallajökull.",
        ar: "الشلال الذي يمكنك السير خلفه، تغذّيه مياه ذوبان الجليد من إيافيالايوكول.",
      },
      coords: { lat: 63.616, lng: -19.989 },
    },
    {
      id: "skaftafell",
      name: { en: "Skaftafell", ar: "سكافتافيل" },
      kind: "nature",
      description: {
        en: "Trailhead for glacier walks and for Svartifoss, a waterfall framed in dark basalt columns.",
        ar: "نقطة انطلاق مسارات الأنهار الجليدية وشلال سفارتيفوس الذي تؤطّره أعمدة بازلتية داكنة.",
      },
      coords: { lat: 64.016, lng: -16.966 },
    },
    {
      id: "jokulsarlon",
      name: { en: "Jökulsárlón", ar: "بحيرة يوكولسارلون الجليدية" },
      kind: "landmark",
      description: {
        en: "A deep glacial lagoon filled with icebergs from Breiðamerkurjökull.",
        ar: "بحيرة جليدية عميقة تملؤها جبال جليد انفصلت عن نهر بريدامركوريوكول.",
      },
      coords: { lat: 64.048, lng: -16.179 },
    },
    {
      id: "dyrholaey",
      name: { en: "Dyrhólaey", ar: "رأس ديرهولاي" },
      kind: "viewpoint",
      description: {
        en: "A headland with a great rock arch and a lighthouse; puffins nest here from May to August.",
        ar: "رأس بحري فيه قوس صخري عظيم ومنارة؛ وتعشّش فيه طيور البفن من مايو إلى أغسطس.",
      },
      coords: { lat: 63.402, lng: -19.13 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Five days on the south coast", ar: "خمسة أيام على الساحل الجنوبي" },
      days: 5,
      summary: {
        en: "Reykjavík to the glacier lagoon and back, with short driving days and time to walk.",
        ar: "من ريكيافيك إلى البحيرة الجليدية والعودة، بمسافات قيادة قصيرة ووقت كافٍ للمشي.",
      },
      outline: [
        {
          en: "Day 1 — The Golden Circle: the rift at Þingvellir, Geysir's hot springs, Gullfoss.",
          ar: "اليوم 1 — الدائرة الذهبية: الصدع في ثينغفيلير، فينابيع غيسير الحارّة، فشلال غولفوس.",
        },
        {
          en: "Day 2 — Seljalandsfoss and Skógafoss, the arch at Dyrhólaey, evening on the beach at Vík.",
          ar: "اليوم 2 — سيليالاندسفوس وسكوغافوس، فالقوس الصخري في ديرهولاي، ثم المساء على شاطئ فيك.",
        },
        {
          en: "Day 3 — Across the moss-covered Eldhraun lava field to Skaftafell; glacier hike in the afternoon.",
          ar: "اليوم 3 — عبر حقل حمم إلدهراون المكسو بالطحالب إلى سكافتافيل؛ ومسير على النهر الجليدي بعد الظهر.",
        },
        {
          en: "Day 4 — Jökulsárlón by boat, the ice-strewn beach, Fjallsárlón's quieter lagoon.",
          ar: "اليوم 4 — يوكولسارلون بالقارب، فالشاطئ المنثور بالجليد، فبحيرة فيالسارلون الأهدأ.",
        },
        {
          en: "Day 5 — Back west along the coast, a long soak in a geothermal pool, Reykjavík for dinner.",
          ar: "اليوم 5 — العودة غربًا بمحاذاة الساحل، واسترخاء طويل في حوض حراري، ثم العشاء في ريكيافيك.",
        },
      ],
    },
    {
      title: { en: "Eight days from fire to ice", ar: "ثمانية أيام من النار إلى الجليد" },
      days: 8,
      summary: {
        en: "The same road taken slowly, with a day in the highlands and two nights under Vatnajökull.",
        ar: "الطريق نفسه على مهل، مع يوم في المرتفعات وليلتين عند سفح فاتنايوكول.",
      },
      outline: [
        {
          en: "Day 1 — Reykjavík: the harbour, Hallgrímskirkja's tower, a neighbourhood pool.",
          ar: "اليوم 1 — ريكيافيك: الميناء، وبرج كنيسة هاتلغريمسكيركيا، ومسبح الحيّ.",
        },
        {
          en: "Day 2 — Þingvellir, Geysir and Gullfoss; rye bread baked in hot sand at Laugarvatn.",
          ar: "اليوم 2 — ثينغفيلير وغيسير وغولفوس؛ وخبز الجاودار المخبوز في الرمل الساخن عند لوغارفاتن.",
        },
        {
          en: "Day 3 — By 4×4 into the highlands: the rhyolite hills and hot river of Landmannalaugar (summer).",
          ar: "اليوم 3 — بسيارة دفع رباعي إلى المرتفعات: تلال الريوليت الملوّنة والنهر الحارّ في لاندمانالوغار (صيفًا).",
        },
        {
          en: "Day 4 — Seljalandsfoss, Skógafoss and the walk upriver above the falls.",
          ar: "اليوم 4 — سيليالاندسفوس وسكوغافوس، ثم المسير عكس مجرى النهر فوق الشلال.",
        },
        {
          en: "Day 5 — Sólheimajökull glacier hike; Dyrhólaey and Reynisfjara at low light.",
          ar: "اليوم 5 — مسير على نهر سولهايمايوكول الجليدي؛ ثم ديرهولاي ورينيسفيارا في ضوء المساء.",
        },
        {
          en: "Day 6 — East to Skaftafell: the trail to Svartifoss and the glacier viewpoint at Sjónarnípa.",
          ar: "اليوم 6 — شرقًا إلى سكافتافيل: الدرب إلى سفارتيفوس ونقطة المشاهدة في سيونارنيبا.",
        },
        {
          en: "Day 7 — Jökulsárlón and the ice beach; langoustine in the harbour town of Höfn.",
          ar: "اليوم 7 — يوكولسارلون وشاطئ الجليد؛ ثم جراد البحر في بلدة الميناء هوفن.",
        },
        {
          en: "Day 8 — The long drive back west, breaking at Vík and at a last hot pool.",
          ar: "اليوم 8 — طريق العودة الطويل غربًا، مع استراحة في فيك وعند آخر حوض ساخن.",
        },
      ],
    },
  ],
  language: { en: "Icelandic", ar: "الآيسلندية" },
  timezone: "Atlantic/Reykjavik",
  idealNights: 7,
};

export default iceland;
