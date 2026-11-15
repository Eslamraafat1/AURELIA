import type { Destination } from "@/lib/types";

const cairo: Destination = {
  slug: "cairo",
  name: { en: "Cairo", ar: "القاهرة" },
  countryCode: "EG",
  region: { en: "Greater Cairo, on the Nile", ar: "القاهرة الكبرى، على ضفاف النيل" },
  continent: "africa",
  group: "desert",
  theme: "cultural",
  climate: "desert",
  styles: ["culture", "food", "family"],
  interests: ["culture", "architecture", "food"],
  feelings: ["culture", "adventure"],
  budgetTier: 1,
  adventureLevel: 1,
  featured: true,
  coords: { lat: 30.044, lng: 31.236 },
  tagline: {
    en: "Forty-five centuries, one long conversation",
    ar: "خمسة وأربعون قرنًا في حديث واحد طويل",
  },
  summary: {
    en: "The largest city in the Arab world: pyramids on its western edge, a medieval core of domes and minarets, and a street life that runs on tea, argument and generosity.",
    ar: "كبرى مدن العالم العربي: أهرامات على حافتها الغربية، وقلب من العصور الوسطى تزدحم فيه القباب والمآذن، وحياة شارع وقودها الشاي والجدل والكرم.",
  },
  intro: [
    {
      en: "Cairo does not ease you in. Twenty million people live along this stretch of the Nile, and the first impression is of horns, dust and a sky the colour of pale sand. Then the city starts to sort itself into layers. On the desert plateau at Giza stand the pyramids of Khufu, Khafre and Menkaure, built around 2500 BC and already ancient when Herodotus came to see them. Beside the river is Old Cairo, with its Coptic churches inside a Roman fortress. And to the east lies al-Qahira proper, the walled city the Fatimids founded in 969, whose name means the Victorious.",
      ar: "القاهرة لا تمهّد لك الطريق. عشرون مليون إنسان يعيشون على هذا الامتداد من النيل، والانطباع الأول أبواق سيارات وغبار وسماء بلون الرمل الشاحب. ثم تبدأ المدينة تنتظم أمامك طبقةً فوق طبقة. على هضبة الجيزة الصحراوية تقف أهرامات خوفو وخفرع ومنقرع، شُيّدت نحو عام 2500 قبل الميلاد وكانت عتيقة أصلًا حين جاء هيرودوت ليراها. وعند النهر مصر القديمة بكنائسها القبطية داخل حصن روماني. وإلى الشرق القاهرة نفسها، المدينة المسوَّرة التي أسّسها الفاطميون عام 969 وسمّوها «القاهرة».",
    },
    {
      en: "That medieval city is one of the great intact townscapes of the Islamic world, and far fewer visitors walk it than climb onto camels at Giza. Follow al-Mu'izz Street from Bab al-Futuh south to Bab Zuweila and you pass eight centuries of building: Fatimid mosques with keel-arched façades, the striped stone of Mamluk complexes, Ottoman fountains with schoolrooms above. A little further stand the two giants: Ibn Tulun, a ninth-century mosque of brick and silence around a vast court, and Sultan Hassan, whose walls rise thirty-six metres sheer from the street.",
      ar: "تلك المدينة الوسيطة من أكمل ما بقي من عمران العالم الإسلامي، ومن يمشون فيها أقل بكثير ممن يعتلون الجِمال في الجيزة. اسلك شارع المعز لدين الله من باب الفتوح جنوبًا إلى باب زويلة تمرّ بثمانية قرون من البناء: مساجد فاطمية بواجهات ذات عقود منكسرة، وحجر «أبلق» مخطط في المجموعات المملوكية، وأسبلة عثمانية تعلوها كتاتيب. وعلى مسافة قريبة يقف العملاقان: جامع ابن طولون، مسجد من الطوب والسكون يعود إلى القرن التاسع ويلتف حول صحن فسيح، ومسجد السلطان حسن الذي ترتفع جدرانه ستة وثلاثين مترًا قائمةً من أرض الشارع.",
    },
    {
      en: "Between monuments, the city feeds and entertains you. Breakfast is ful and ta'ameya from a cart; lunch is koshari, a bowl of rice, lentils, pasta and fried onions under tomato and garlic vinegar; the evening belongs to the ahwa, the street café, with its backgammon boards and glasses of mint tea. Come between October and April, when the light is soft and the nights are cool, and end at least one day on the river, in a felucca, as the call to prayer crosses the water from both banks.",
      ar: "وبين أثر وآخر تتكفّل المدينة بإطعامك وتسليتك. الفطور فول وطعمية من عربة على الناصية؛ والغداء كشري: طبق من الأرز والعدس والمكرونة والبصل المقلي تعلوه الصلصة و«الدقّة» بالثوم والخل؛ أما المساء فللقهوة البلدي بطاولات النرد وأكواب الشاي بالنعناع. تعالَ بين أكتوبر وأبريل، حين يلين الضوء وتبرد الليالي، واختم يومًا واحدًا على الأقل في النهر، على ظهر فلوكة، والأذان يعبر الماء من الضفتين.",
    },
  ],
  bestSeasons: {
    en: "October – April",
    ar: "أكتوبر – أبريل",
  },
  bestMonths: [10, 11, 12, 1, 2, 3, 4],
  climateNote: {
    en: "A desert climate with almost no rain. Winter days are mild and sunny with cool evenings; from May to September the heat is fierce by midday, so sightseeing moves to early morning. Spring can bring a few days of hot, dusty khamsin wind.",
    ar: "مناخ صحراوي يكاد لا يعرف المطر. نهارات الشتاء معتدلة مشمسة وأمسياته باردة؛ ومن مايو إلى سبتمبر يشتد الحرّ عند الظهيرة فتنتقل الجولات إلى الصباح الباكر. وقد يحمل الربيع أيامًا قليلة من رياح الخماسين الحارّة المحمّلة بالغبار.",
  },
  climateData: [
    { month: 1, highC: 19, lowC: 9, rainMm: 5 },
    { month: 2, highC: 21, lowC: 10, rainMm: 4 },
    { month: 3, highC: 24, lowC: 12, rainMm: 4 },
    { month: 4, highC: 28, lowC: 15, rainMm: 1 },
    { month: 5, highC: 32, lowC: 18, rainMm: 1 },
    { month: 6, highC: 34, lowC: 21, rainMm: 0 },
    { month: 7, highC: 35, lowC: 22, rainMm: 0 },
    { month: 8, highC: 34, lowC: 22, rainMm: 0 },
    { month: 9, highC: 33, lowC: 21, rainMm: 0 },
    { month: 10, highC: 30, lowC: 18, rainMm: 1 },
    { month: 11, highC: 25, lowC: 14, rainMm: 4 },
    { month: 12, highC: 20, lowC: 10, rainMm: 6 },
  ],
  priceFrom: 180,
  priceTo: 480,
  cover: {
    src: "/images/destinations/cairo/cover.webp",
    alt: {
      en: "A string of three camels with riders, led on foot across golden desert sand below the pyramids of Giza",
      ar: "قافلة من ثلاثة جِمال براكبيها يقودها رجل سيرًا على رمال الصحراء الذهبية أسفل أهرامات الجيزة",
    },
    caption: {
      en: "The Giza plateau from the desert side, where the scale of the pyramids finally registers.",
      ar: "هضبة الجيزة من جهة الصحراء، حيث يدرك المرء أخيرًا حجم الأهرامات الحقيقي.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/cairo/01.webp",
      alt: {
        en: "A vast sunlit courtyard ringed by pointed brick arcades, with a domed ablution fountain at its centre and a spiral minaret behind",
        ar: "صحن فسيح تغمره الشمس تحيط به أروقة من عقود مدبّبة، تتوسطه ميضأة تعلوها قبة ومن خلفها مئذنة ملوية",
      },
      caption: {
        en: "The court of Ibn Tulun, almost unchanged since 879 and usually this empty.",
        ar: "صحن جامع ابن طولون، لم يكد يتغير منذ عام 879، وغالبًا ما يكون خاليًا هكذا.",
      },
    },
    {
      src: "/images/destinations/cairo/02.webp",
      alt: {
        en: "Looking up into a lofty domed chamber with carved wooden pendentives, round windows and a band of monumental Arabic calligraphy",
        ar: "نظرة إلى أعلى داخل قاعة شاهقة تعلوها قبة، بمقرنصات خشبية منحوتة ونوافذ مستديرة وشريط من الخط العربي الكبير",
      },
      caption: {
        en: "Inside the mausoleum of Sultan Hassan, the dome set on wooden stalactites.",
        ar: "داخل قبة ضريح السلطان حسن، وهي ترتكز على مقرنصات من الخشب.",
      },
    },
    {
      src: "/images/destinations/cairo/03.webp",
      alt: {
        en: "A stone-arched bazaar lane at night, its stalls hung with glowing pierced-metal and coloured glass lamps, a few shoppers browsing",
        ar: "زقاق بازار تعلوه عقود حجرية ليلًا، تتدلى في دكاكينه فوانيس مضيئة من المعدن المخرّم والزجاج الملوّن، وبضعة متسوّقين يتفرجون",
      },
      caption: {
        en: "Khan el-Khalili after dark, when the lamp sellers do their own advertising.",
        ar: "خان الخليلي بعد حلول الليل، حين يتولى باعة الفوانيس الدعاية لأنفسهم.",
      },
    },
    {
      src: "/images/destinations/cairo/04.webp",
      alt: {
        en: "Stone minarets and crenellated walls seen from below against a blue sky, with the edge of a painted wooden canopy overhead",
        ar: "مآذن حجرية وجدران ذات شرفات مسنّنة كما تُرى من الأسفل قبالة سماء زرقاء، وفي الأعلى طرف مظلة خشبية مزخرفة",
      },
      caption: {
        en: "On al-Mu'izz Street: the minarets of Qalawun and al-Nasir Muhammad, a few steps apart.",
        ar: "في شارع المعز: مئذنتا قلاوون والناصر محمد، لا تفصل بينهما سوى خطوات.",
      },
    },
    {
      src: "/images/destinations/cairo/05.webp",
      alt: {
        en: "The sun setting between riverside tower blocks in silhouette, its light on the Nile and the masts of small sailing boats to one side",
        ar: "الشمس تغرب بين أبراج سكنية على ضفة النهر تظهر ظلالًا داكنة، وضوؤها على صفحة النيل، وإلى الجانب صواري مراكب شراعية صغيرة",
      },
      caption: {
        en: "Sunset on the Nile near Cairo University, the feluccas heading back to the bank.",
        ar: "الغروب على النيل قرب جامعة القاهرة، والفلايك عائدة إلى الضفة.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Be at Giza when the gates open", ar: "كن في الجيزة لحظة فتح الأبواب" },
      body: {
        en: "In the first hour the plateau is cool and nearly empty. Walk the base of the Great Pyramid, then out to the southern viewpoint where all three line up against the desert.",
        ar: "في الساعة الأولى تكون الهضبة باردة وشبه خالية. طُف حول قاعدة الهرم الأكبر، ثم امضِ إلى نقطة المشاهدة الجنوبية حيث تصطف الأهرامات الثلاثة أمام الصحراء.",
      },
    },
    {
      title: { en: "Walk al-Mu'izz Street end to end", ar: "اقطع شارع المعز من أوله إلى آخره" },
      body: {
        en: "A kilometre of Fatimid, Mamluk and Ottoman façades, best in late afternoon and after dark, when the stonework is lit. Step into the Qalawun complex for its mausoleum of coloured marble.",
        ar: "كيلومتر من الواجهات الفاطمية والمملوكية والعثمانية، وأجمل أوقاته آخر العصر وبعد حلول الليل حين يُضاء الحجر. ادخل مجموعة السلطان قلاوون لترى ضريحها المكسو بالرخام الملوّن.",
      },
    },
    {
      title: { en: "Climb the minaret of Ibn Tulun", ar: "اصعد مئذنة ابن طولون" },
      body: {
        en: "The outer spiral staircase leads to a view across the rooftops to the Citadel. Next door, the Gayer-Anderson house shows how a wealthy Cairene family lived behind its mashrabiya screens.",
        ar: "الدرج الحلزوني الخارجي يفضي إلى مشهد يمتد فوق الأسطح حتى القلعة. وبجوارها بيت الكريتلية، يريك كيف عاشت أسرة قاهرية ميسورة خلف مشربياتها.",
      },
    },
    {
      title: { en: "Give a day to the museums", ar: "خصّص يومًا للمتاحف" },
      body: {
        en: "The Grand Egyptian Museum, beside the Giza plateau, brings Tutankhamun's treasures together under one roof; the Museum of Islamic Art downtown holds lamps, woodwork and manuscripts from the city you have been walking through.",
        ar: "المتحف المصري الكبير، بجوار هضبة الجيزة، يجمع كنوز توت عنخ آمون تحت سقف واحد؛ ومتحف الفن الإسلامي في وسط البلد يحفظ مشكاوات وأخشابًا ومخطوطات من المدينة التي كنت تمشي فيها.",
      },
    },
    {
      title: { en: "Eat koshari, then sail at sunset", ar: "كُل الكشري ثم أبحر عند الغروب" },
      body: {
        en: "Have lunch standing up at a downtown koshari counter, then hire a felucca from the Corniche for an hour under sail while the towers of Zamalek catch the last light.",
        ar: "تغدَّ واقفًا عند أحد محال الكشري في وسط البلد، ثم استأجر فلوكة من الكورنيش لساعة تحت الشراع، وأبراج الزمالك تلتقط آخر الضوء.",
      },
    },
  ],
  highlights: [
    {
      id: "giza-pyramids",
      name: { en: "Pyramids of Giza", ar: "أهرامات الجيزة" },
      kind: "landmark",
      description: {
        en: "The last surviving wonder of the ancient world, with the Sphinx at the foot of the plateau.",
        ar: "آخر ما بقي من عجائب الدنيا القديمة، وأبو الهول رابض عند قدم الهضبة.",
      },
      coords: { lat: 29.979, lng: 31.134 },
    },
    {
      id: "ibn-tulun-mosque",
      name: { en: "Mosque of Ibn Tulun", ar: "جامع أحمد بن طولون" },
      kind: "landmark",
      description: {
        en: "Completed in 879, the oldest mosque in Cairo to survive in its original form, with a spiral minaret.",
        ar: "اكتمل بناؤه عام 879، وهو أقدم مساجد القاهرة الباقية على هيئتها الأصلية، بمئذنة ملوية.",
      },
      coords: { lat: 30.029, lng: 31.249 },
    },
    {
      id: "sultan-hassan",
      name: { en: "Mosque-Madrasa of Sultan Hassan", ar: "مسجد ومدرسة السلطان حسن" },
      kind: "culture",
      description: {
        en: "A fourteenth-century Mamluk masterpiece of four soaring iwans below the Citadel.",
        ar: "تحفة مملوكية من القرن الرابع عشر بأربعة إيوانات شاهقة عند سفح القلعة.",
      },
      coords: { lat: 30.032, lng: 31.256 },
    },
    {
      id: "khan-el-khalili",
      name: { en: "Khan el-Khalili", ar: "خان الخليلي" },
      kind: "market",
      description: {
        en: "The old bazaar quarter: brass lamps, spices, perfume oils and cafés that never seem to close.",
        ar: "حيّ البازار العتيق: فوانيس نحاسية وعطارة وزيوت عطرية ومقاهٍ تكاد لا تغلق أبوابها.",
      },
      coords: { lat: 30.048, lng: 31.262 },
    },
    {
      id: "al-azhar-park",
      name: { en: "Al-Azhar Park", ar: "حديقة الأزهر" },
      kind: "viewpoint",
      description: {
        en: "Thirty hectares of gardens on a former rubbish mound, with the best skyline of minarets in the city.",
        ar: "ثلاثون هكتارًا من الحدائق فوق ما كان تلًّا من الردم، وأجمل إطلالة على أفق المآذن في المدينة.",
      },
      coords: { lat: 30.04, lng: 31.265 },
    },
    {
      id: "coptic-cairo",
      name: { en: "Coptic Cairo", ar: "مجمع الأديان بمصر القديمة" },
      kind: "culture",
      description: {
        en: "The Hanging Church, Ben Ezra Synagogue and the Coptic Museum within the Roman fortress of Babylon.",
        ar: "الكنيسة المعلّقة ومعبد بن عزرا والمتحف القبطي داخل حصن بابليون الروماني.",
      },
      coords: { lat: 30.005, lng: 31.23 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days, pharaohs to Fatimids", ar: "أربعة أيام من الفراعنة إلى الفاطميين" },
      days: 4,
      summary: {
        en: "The essential Cairo: Giza, the medieval city, the museums and an evening on the Nile.",
        ar: "القاهرة في خلاصتها: الجيزة، والمدينة الوسيطة، والمتاحف، وأمسية على النيل.",
      },
      outline: [
        {
          en: "Day 1 — Giza at opening, the Sphinx, then the Grand Egyptian Museum through the afternoon.",
          ar: "اليوم 1 — الجيزة لحظة الافتتاح وأبو الهول، ثم المتحف المصري الكبير حتى آخر النهار.",
        },
        {
          en: "Day 2 — Ibn Tulun, the Gayer-Anderson house and Sultan Hassan; sunset in Al-Azhar Park.",
          ar: "اليوم 2 — ابن طولون وبيت الكريتلية والسلطان حسن؛ ثم الغروب في حديقة الأزهر.",
        },
        {
          en: "Day 3 — Al-Azhar Mosque, Khan el-Khalili and al-Mu'izz Street from Bab Zuweila to Bab al-Futuh.",
          ar: "اليوم 3 — الجامع الأزهر وخان الخليلي وشارع المعز من باب زويلة إلى باب الفتوح.",
        },
        {
          en: "Day 4 — Coptic Cairo in the morning, downtown's belle époque streets, a felucca at dusk.",
          ar: "اليوم 4 — مصر القديمة صباحًا، فشوارع وسط البلد وعمارتها الخديوية، ثم فلوكة عند الغسق.",
        },
      ],
    },
    {
      title: { en: "Six days along the pyramid fields", ar: "ستة أيام على امتداد حقول الأهرامات" },
      days: 6,
      summary: {
        en: "Adds the older pyramids of Saqqara and Dahshur and more time in the lanes of Islamic Cairo.",
        ar: "رحلة تضيف أهرامات سقارة ودهشور الأقدم، ووقتًا أطول في حارات القاهرة الإسلامية.",
      },
      outline: [
        {
          en: "Day 1 — Arrive; an evening walk across Qasr al-Nil Bridge and dinner in Zamalek.",
          ar: "اليوم 1 — الوصول؛ نزهة مسائية على كوبري قصر النيل وعشاء في الزمالك.",
        },
        {
          en: "Day 2 — The Giza plateau at dawn and the Grand Egyptian Museum.",
          ar: "اليوم 2 — هضبة الجيزة عند الفجر، ثم المتحف المصري الكبير.",
        },
        {
          en: "Day 3 — Saqqara's Step Pyramid and painted tombs; Dahshur's Bent and Red Pyramids.",
          ar: "اليوم 3 — هرم سقارة المدرّج ومقابرها الملوّنة؛ ثم الهرم المنحني والهرم الأحمر في دهشور.",
        },
        {
          en: "Day 4 — Ibn Tulun, Sultan Hassan, the Citadel and the Museum of Islamic Art.",
          ar: "اليوم 4 — ابن طولون والسلطان حسن والقلعة ومتحف الفن الإسلامي.",
        },
        {
          en: "Day 5 — Al-Mu'izz Street, Bayt al-Suhaymi, the tentmakers' market; night in Khan el-Khalili.",
          ar: "اليوم 5 — شارع المعز وبيت السحيمي وسوق الخيامية؛ والسهرة في خان الخليلي.",
        },
        {
          en: "Day 6 — Coptic Cairo, lunch of koshari downtown, a last sail on the Nile.",
          ar: "اليوم 6 — مصر القديمة، فغداء من الكشري في وسط البلد، ثم إبحار أخير في النيل.",
        },
      ],
    },
  ],
  language: { en: "Arabic", ar: "العربية" },
  timezone: "Africa/Cairo",
  idealNights: 4,
};

export default cairo;
