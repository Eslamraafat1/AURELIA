import type { Destination } from "@/lib/types";

const serengeti: Destination = {
  slug: "serengeti",
  name: { en: "Serengeti", ar: "سيرينغيتي" },
  countryCode: "TZ",
  region: { en: "Northern Tanzania", ar: "شمال تنزانيا" },
  continent: "africa",
  group: "wild",
  theme: "wild",
  climate: "tropical",
  styles: ["luxury", "adventure", "family", "romantic"],
  interests: ["nature"],
  feelings: ["adventure", "nature"],
  budgetTier: 3,
  adventureLevel: 2,
  featured: false,
  coords: { lat: -2.44, lng: 34.82 },
  tagline: {
    en: "The plain that runs on forever",
    ar: "السهل الذي لا ينتهي",
  },
  summary: {
    en: "Nearly fifteen thousand square kilometres of grassland, granite outcrops and acacia woodland, crossed each year by more than a million wildebeest and the predators that follow them.",
    ar: "نحو خمسة عشر ألف كيلومتر مربع من المراعي ونتوءات الغرانيت وغابات السنط، يعبرها كل عام أكثر من مليون من حيوانات النو والمفترسات التي تتبعها.",
  },
  intro: [
    {
      en: "The Maasai called it siringet, the place where the land runs on forever, and the first morning proves them right. You drive out of camp in the dark, the air cold and smelling of dust and wild sage, and when the sun comes up there is nothing in any direction to stop the eye: grass, a single flat-topped acacia, the far blue line of an escarpment. Then the grass moves, and it is a cheetah.",
      ar: "سمّاها الماساي «سيرينغيت»، أي الأرض التي تمتد بلا نهاية، والصباح الأول يثبت أنهم على حق. تغادر المخيم في العتمة، والهواء بارد تفوح منه رائحة الغبار والمريمية البرّية، وحين تشرق الشمس لا تجد في أي اتجاه ما يوقف النظر: عشب، وشجرة سنط وحيدة مسطّحة القمة، وخط أزرق بعيد لجرفٍ في الأفق. ثم يتحرك العشب، فإذا هو فهد صيّاد.",
    },
    {
      en: "The park is driven by one great clockwise movement. Around 1.3 million wildebeest, with zebra and gazelle among them, follow the rains: calving on the short-grass plains of the south in January and February, pushing north-west through the long grass by June, and massing in the far north from July to October, where the Mara River and its crocodiles stand between them and fresh pasture. There is no single place to see the migration, only a right place for each month.",
      ar: "تحرّك المحميةَ دورةٌ عظيمة واحدة في اتجاه عقارب الساعة. نحو مليون وثلاثمئة ألف من حيوانات النو، ومعها الحمر الوحشية والغزلان، تتبع المطر: تلد صغارها في سهول العشب القصير جنوبًا في يناير وفبراير، وتندفع نحو الشمال الغربي عبر العشب الطويل مع حلول يونيو، ثم تحتشد في أقصى الشمال من يوليو إلى أكتوبر، حيث يقف نهر مارا وتماسيحه بينها وبين المرعى الجديد. ليس للهجرة موضع واحد تُرى فيه، بل لكل شهر موضعه الصحيح.",
    },
    {
      en: "And when the herds are elsewhere, the Serengeti is still full. Lions sleep on the warm granite of the kopjes, leopards drape themselves in the sausage trees along the Seronera River, elephants file through the woodland in the north. Evenings end the same way everywhere: a fire, a canvas chair, and the long, descending whoop of a hyena somewhere out in the dark.",
      ar: "وحين تكون القطعان في مكان آخر، تبقى سيرينغيتي عامرة. تنام الأسود على غرانيت التلال الصخرية الدافئ، وتتمدّد النمور على أغصان أشجار السجق عند نهر سيرونيرا، وتمضي الفيلة صفًّا عبر الغابات في الشمال. وتنتهي الأمسيات في كل مكان على النحو نفسه: نار، وكرسي من قماش، وعواء ضبعٍ طويل متهادٍ في مكانٍ ما من العتمة.",
    },
  ],
  bestSeasons: { en: "June – October · January – February", ar: "يونيو – أكتوبر · يناير – فبراير" },
  bestMonths: [1, 2, 6, 7, 8, 9, 10],
  climateNote: {
    en: "At around 1,500 metres the plains are warm rather than hot, with cool dawns that call for a fleece on the morning drive. The long rains fall in March to May and the short rains in November and December; June to October is dry.",
    ar: "على ارتفاع نحو 1500 متر تكون السهول دافئة لا حارّة، وفجرها بارد يستدعي سترة صوفية في جولة الصباح. تهطل الأمطار الطويلة من مارس إلى مايو والقصيرة في نوفمبر وديسمبر، أما الفترة من يونيو إلى أكتوبر فجافة.",
  },
  climateData: [
    { month: 1, highC: 28, lowC: 16, rainMm: 80 },
    { month: 2, highC: 29, lowC: 16, rainMm: 90 },
    { month: 3, highC: 28, lowC: 16, rainMm: 130 },
    { month: 4, highC: 27, lowC: 16, rainMm: 160 },
    { month: 5, highC: 26, lowC: 15, rainMm: 80 },
    { month: 6, highC: 26, lowC: 14, rainMm: 30 },
    { month: 7, highC: 26, lowC: 13, rainMm: 15 },
    { month: 8, highC: 27, lowC: 14, rainMm: 25 },
    { month: 9, highC: 28, lowC: 15, rainMm: 40 },
    { month: 10, highC: 29, lowC: 16, rainMm: 60 },
    { month: 11, highC: 28, lowC: 16, rainMm: 110 },
    { month: 12, highC: 27, lowC: 16, rainMm: 100 },
  ],
  priceFrom: 550,
  priceTo: 900,
  cover: {
    src: "/images/destinations/serengeti/cover.webp",
    alt: {
      en: "Elephants with calves walking through tall golden grass beneath a flat-topped acacia tree in the Serengeti",
      ar: "فيلة مع صغارها تمشي في عشب ذهبي طويل تحت شجرة سنط مسطّحة القمة في سيرينغيتي",
    },
    caption: {
      en: "Dry season in the Serengeti: gold grass, grey sky, slow traffic.",
      ar: "موسم الجفاف في سيرينغيتي: عشب ذهبي، وسماء رمادية، وحركة سير متمهّلة.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/serengeti/01.webp",
      alt: {
        en: "Wildebeest plunging down a steep earth bank and splashing through a shallow river during the migration",
        ar: "حيوانات النو تندفع هابطةً ضفة ترابية شديدة الانحدار وتخوض نهرًا ضحلًا وسط رذاذ الماء في أثناء الهجرة",
      },
      caption: {
        en: "A crossing begins with one animal's nerve and ends in thunder.",
        ar: "يبدأ العبور بجرأة حيوان واحد وينتهي كالرعد.",
      },
    },
    {
      src: "/images/destinations/serengeti/02.webp",
      alt: {
        en: "A lioness resting on a granite kopje, looking out over acacia-dotted plains and distant hills",
        ar: "لبؤة تستريح فوق تلّة غرانيتية وتطلّ على سهول تتناثر فيها أشجار السنط وتلال بعيدة",
      },
      caption: {
        en: "The kopjes are the lions' watchtowers, and their afternoon beds.",
        ar: "التلال الصخرية أبراج مراقبة للأسود، وأسرّة قيلولتها.",
      },
    },
    {
      src: "/images/destinations/serengeti/03.webp",
      alt: {
        en: "A zebra standing in green grass with hundreds of wildebeest scattered across the misty plain behind it",
        ar: "حمار وحشي يقف في عشب أخضر وخلفه مئات من حيوانات النو منتشرة على سهل يغشاه الضباب",
      },
      caption: {
        en: "Green season on the southern plains, the herds reaching to the edge of sight.",
        ar: "الموسم الأخضر في السهول الجنوبية، والقطعان تمتد حتى آخر ما تبلغه العين.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Be out at first light", ar: "اخرج مع أول الضوء" },
      body: {
        en: "The hour after dawn belongs to the cats. Leave camp with a flask of coffee before six, follow the Seronera River where leopards hunt the banks, and eat breakfast on the bonnet somewhere with a long view.",
        ar: "الساعة التي تلي الفجر ملكٌ للسنوريات. غادر المخيم قبل السادسة ومعك ترمس قهوة، واتبع نهر سيرونيرا حيث تصطاد النمور على الضفاف، وتناول فطورك على غطاء السيارة في موضعٍ يمتد منه النظر بعيدًا.",
      },
    },
    {
      title: { en: "Follow the migration", ar: "اتبع الهجرة" },
      body: {
        en: "Match your camp to the calendar: Ndutu and the south for calving in January and February, the western corridor in June, Kogatende and the Mara River from July to October. A crossing may take days of waiting and four minutes to happen.",
        ar: "اجعل مخيمك على مقاس التقويم: ندوتو والجنوب لموسم الولادة في يناير وفبراير، والممر الغربي في يونيو، وكوغاتيندي ونهر مارا من يوليو إلى أكتوبر. قد يستغرق انتظار العبور أيامًا، وقد يحدث كله في أربع دقائق.",
      },
    },
    {
      title: { en: "Rise over the plains by balloon", ar: "حلّق فوق السهول بالمنطاد" },
      body: {
        en: "Balloons lift off at sunrise and drift low over the river lines, close enough to hear hippos grunt and see the game trails written into the grass. The flight lasts about an hour and ends with breakfast in the bush.",
        ar: "تقلع المناطيد مع شروق الشمس وتنساب على ارتفاع منخفض فوق مجاري الأنهار، قريبةً بما يكفي لتسمع نخير أفراس النهر وترى دروب الحيوانات مرسومة في العشب. تستمر الرحلة نحو ساعة وتنتهي بفطور في البرّية.",
      },
    },
    {
      title: { en: "Climb among the Moru Kopjes", ar: "تسلّق بين تلال مورو الصخرية" },
      body: {
        en: "These granite islands shelter the park's few black rhinos and a rock face painted by Maasai warriors in red, white and black. Strike the Gong Rock nearby and it rings like a bell across the plain.",
        ar: "تؤوي هذه الجزر الغرانيتية وحيدات القرن السوداء القليلة في المحمية، وواجهة صخرية رسم عليها محاربو الماساي بالأحمر والأبيض والأسود. اطرق «صخرة الغونغ» القريبة فيرنّ صوتها كالجرس عبر السهل.",
      },
    },
    {
      title: { en: "Sit by the fire after dark", ar: "اجلس إلى النار بعد حلول الظلام" },
      body: {
        en: "Tented camps keep the old ritual: a drink at sundown, dinner under canvas, then the fire. Let your guide name what you hear, the lion that sounds close and is five kilometres away, the hyena that isn't.",
        ar: "تحافظ المخيمات على الطقس القديم: مشروب عند الغروب، وعشاء تحت الخيمة، ثم النار. دع مرشدك يسمّي لك ما تسمع: الأسد الذي يبدو قريبًا وهو على بعد خمسة كيلومترات، والضبع الذي ليس بعيدًا حقًّا.",
      },
    },
  ],
  highlights: [
    {
      id: "seronera-valley",
      name: { en: "Seronera Valley", ar: "وادي سيرونيرا" },
      kind: "nature",
      description: {
        en: "The park's central valley, where a permanent river supports resident lions, leopards and cheetahs all year.",
        ar: "الوادي الأوسط في المحمية، حيث يُبقي نهرٌ دائم الجريان على الأسود والنمور والفهود المقيمة طوال العام.",
      },
      coords: { lat: -2.44, lng: 34.82 },
    },
    {
      id: "moru-kopjes",
      name: { en: "Moru Kopjes", ar: "تلال مورو الصخرية" },
      kind: "landmark",
      description: {
        en: "A cluster of weathered granite outcrops south of Seronera with rhino country, Maasai rock paintings and the Gong Rock.",
        ar: "مجموعة من النتوءات الغرانيتية المتآكلة جنوب سيرونيرا، فيها موطن وحيد القرن ورسوم الماساي الصخرية وصخرة الغونغ.",
      },
      coords: { lat: -2.75, lng: 34.78 },
    },
    {
      id: "naabi-hill",
      name: { en: "Naabi Hill", ar: "تلّ نابي" },
      kind: "viewpoint",
      description: {
        en: "The acacia-covered hill at the south-eastern gate, with a short trail to a lookout over the short-grass plains.",
        ar: "التلّ المكسوّ بالسنط عند البوابة الجنوبية الشرقية، وفيه درب قصير إلى مطلّ على سهول العشب القصير.",
      },
      coords: { lat: -2.83, lng: 34.99 },
    },
    {
      id: "lake-ndutu",
      name: { en: "Lake Ndutu", ar: "بحيرة ندوتو" },
      kind: "nature",
      description: {
        en: "A soda lake on the park's southern edge, centre of the wildebeest calving grounds early in the year.",
        ar: "بحيرة قلوية على الطرف الجنوبي للمحمية، وهي مركز مناطق ولادة النو في مطلع العام.",
      },
      coords: { lat: -3.02, lng: 34.99 },
    },
    {
      id: "lobo-valley",
      name: { en: "Lobo Valley", ar: "وادي لوبو" },
      kind: "nature",
      description: {
        en: "Rolling woodland and big kopjes in the north-east, quiet, hilly and good for elephant and large lion prides.",
        ar: "غابات متموّجة وتلال صخرية كبيرة في الشمال الشرقي؛ منطقة هادئة كثيرة المرتفعات، غنية بالفيلة وبجماعات الأسود الكبيرة.",
      },
      coords: { lat: -1.99, lng: 35.17 },
    },
    {
      id: "mara-river-kogatende",
      name: { en: "Mara River at Kogatende", ar: "نهر مارا عند كوغاتيندي" },
      kind: "nature",
      description: {
        en: "The northern river where the herds cross between July and October, reached by light aircraft from Seronera.",
        ar: "النهر الشمالي الذي تعبره القطعان بين يوليو وأكتوبر، ويُوصل إليه بطائرة صغيرة من سيرونيرا.",
      },
      coords: { lat: -1.57, lng: 34.89 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days in the central Serengeti", ar: "أربعة أيام في وسط سيرينغيتي" },
      days: 4,
      summary: {
        en: "A fly-in safari based in the Seronera Valley, where the big cats are resident whatever the season.",
        ar: "رحلة سفاري جوية تتخذ من وادي سيرونيرا مقرًّا، حيث تقيم السنوريات الكبيرة في كل الفصول.",
      },
      outline: [
        {
          en: "Fly from Arusha to the Seronera airstrip; afternoon drive along the river and sundowner on the plain.",
          ar: "السفر جوًّا من أروشا إلى مهبط سيرونيرا؛ جولة عصرًا بمحاذاة النهر ومشروب الغروب في السهل.",
        },
        {
          en: "Dawn drive for leopard and lion, a rest through the heat, then the hippo pools north of Seronera.",
          ar: "جولة الفجر بحثًا عن النمور والأسود، واستراحة في ساعات الحرّ، ثم برك أفراس النهر شمال سيرونيرا.",
        },
        {
          en: "Full day south to the Moru Kopjes with a picnic among the rocks.",
          ar: "يومٌ كامل جنوبًا إلى تلال مورو الصخرية مع غداء في الهواء الطلق بين الصخور.",
        },
        {
          en: "Balloon flight at sunrise, bush breakfast, and the flight out.",
          ar: "رحلة بالمنطاد عند الشروق، وفطور في البرّية، ثم رحلة العودة.",
        },
      ],
    },
    {
      title: { en: "Seven days with the herds", ar: "سبعة أيام مع القطعان" },
      days: 7,
      summary: {
        en: "A dry-season route from the central valley to the Mara River, timed for July to October.",
        ar: "مسار لموسم الجفاف من الوادي الأوسط إلى نهر مارا، يُضبط توقيته بين يوليو وأكتوبر.",
      },
      outline: [
        {
          en: "Arrive at Seronera; first game drive on the way to camp.",
          ar: "الوصول إلى سيرونيرا؛ وأول جولة سفاري في الطريق إلى المخيم.",
        },
        {
          en: "The Seronera River at dawn and the open plains to Simba Kopjes in the afternoon.",
          ar: "نهر سيرونيرا عند الفجر، والسهول المفتوحة حتى تلال سيمبا الصخرية بعد الظهر.",
        },
        {
          en: "Moru Kopjes: rhino tracking by vehicle, rock paintings, Gong Rock.",
          ar: "تلال مورو: تتبّع وحيد القرن بالسيارة، والرسوم الصخرية، وصخرة الغونغ.",
        },
        {
          en: "Drive north through the Lobo Valley, game-viewing all the way, to a camp near Kogatende.",
          ar: "الطريق شمالًا عبر وادي لوبو، ومشاهدة الحيوانات طوال المسافة، حتى مخيم قرب كوغاتيندي.",
        },
        {
          en: "A day on the Mara River, waiting at the crossing points with a packed lunch.",
          ar: "يومٌ على نهر مارا في انتظار العبور عند نقاطه المعروفة، مع غداء محمول.",
        },
        {
          en: "Walking safari with an armed ranger in the morning; a last evening on the river.",
          ar: "سفاري على الأقدام صباحًا برفقة حارس مسلّح؛ وأمسية أخيرة على النهر.",
        },
        {
          en: "Morning drive, then the light aircraft from Kogatende back to Arusha.",
          ar: "جولة صباحية، ثم الطائرة الصغيرة من كوغاتيندي عائدةً إلى أروشا.",
        },
      ],
    },
  ],
  language: { en: "Swahili and English", ar: "السواحيلية والإنجليزية" },
  timezone: "Africa/Dar_es_Salaam",
  idealNights: 5,
};

export default serengeti;
