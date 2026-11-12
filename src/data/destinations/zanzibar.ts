import type { Destination } from "@/lib/types";

const zanzibar: Destination = {
  slug: "zanzibar",
  name: { en: "Zanzibar", ar: "زنجبار" },
  countryCode: "TZ",
  region: { en: "Unguja Island, Zanzibar Archipelago", ar: "جزيرة أنغوجا، أرخبيل زنجبار" },
  continent: "africa",
  group: "hidden",
  theme: "coastal",
  climate: "tropical",
  styles: ["slow", "romantic", "food", "culture"],
  interests: ["beaches", "culture", "food"],
  feelings: ["sun", "stillness", "culture"],
  budgetTier: 2,
  adventureLevel: 1,
  featured: true,
  coords: { lat: -6.165, lng: 39.199 },
  tagline: { en: "Cloves on the wind, dhows on the tide", ar: "قرنفل في الريح ومراكب شراعية على المدّ" },
  summary: {
    en: "A Swahili island of coral-stone alleys, carved doors and spice gardens, ringed by lagoons that empty and refill twice a day.",
    ar: "جزيرة سواحلية بأزقة من الحجر المرجاني وأبواب منقوشة وبساتين توابل، تحيط بها بحيرات شاطئية تفرغ وتمتلئ مرتين في اليوم.",
  },
  intro: [
    {
      en: "Zanzibar announces itself by smell. Step off the ferry in Stone Town and there is clove in the air, and woodsmoke, and the low-tide tang of the harbour where wooden dhows still unload under lateen sails. For centuries the monsoon carried traders here from Arabia, Persia and India and carried them home again six months later. What they left behind is a town unlike any other on the African coast.",
      ar: "زنجبار تعرّف بنفسها بالرائحة. انزل من العبّارة في المدينة الحجرية فإذا في الهواء قرنفل ودخان حطب، ورائحة الميناء ساعة الجزر حيث ما زالت المراكب الخشبية تفرغ حمولتها تحت أشرعتها المثلثة. قروناً طويلة حملت الرياح الموسمية التجار إلى هنا من جزيرة العرب وفارس والهند، ثم أعادتهم إلى ديارهم بعد ستة أشهر. وما خلّفوه وراءهم مدينة لا شبيه لها على الساحل الأفريقي.",
    },
    {
      en: "The lanes of Stone Town are too narrow for cars and just wide enough for a bicycle and a conversation. Houses of coral rag and lime lean over them, shuttered against the heat, and their doors tell you who built them: brass-studded and arched for the Gujarati merchants, square-framed and carved with chains and verses for the Omani families who ruled from here after the sultan moved his court from Muscat in 1840. At dusk the call to prayer crosses the rooftops and the whole town drifts down to the seafront to eat.",
      ar: "أزقة المدينة الحجرية أضيق من أن تمرّ فيها سيارة، وتتسع بالكاد لدراجة وحديث عابر. تميل عليها بيوت من الحجر المرجاني والجير موصدة النوافذ اتقاءً للحر، وأبوابها تخبرك بمن بناها: مقوّسة مرصّعة بالنحاس لتجار غوجارات، ومستطيلة الإطار منقوشة بالسلاسل والآيات للأسر العُمانية التي حكمت من هنا بعدما نقل السلطان بلاطه من مسقط عام 1840. وعند الغسق يعبر الأذان فوق السطوح، وتنحدر المدينة كلها إلى الواجهة البحرية لتتعشى.",
    },
    {
      en: "Beyond town the island slows further. Red-earth roads run through clove and coconut plantations to an east coast where the sea withdraws for a kilometre at low tide, leaving women in bright kangas to tend their seaweed lines on the sand flats. In the north, at Nungwi, the water stays deep and boatbuilders still shape dhow hulls by eye on the beach. Wherever you are, the instruction is the same: pole pole, slowly, slowly.",
      ar: "خارج المدينة يزداد إيقاع الجزيرة هدوءاً. طرق من تراب أحمر تخترق مزارع القرنفل وجوز الهند إلى ساحل شرقي ينحسر عنه البحر كيلومتراً كاملاً عند الجزر، فتخرج النساء بأثواب الكانغا الزاهية ليتعهدن حبال الطحالب البحرية على المسطحات الرملية. وفي الشمال، عند نونغوي، يبقى الماء عميقاً، وما زال صنّاع القوارب يشكّلون هياكل المراكب على الشاطئ بالنظر وحده. وأينما كنت فالوصية واحدة: «بولي بولي»، على مهلك.",
    },
  ],
  bestSeasons: { en: "June – October · January – February", ar: "يونيو – أكتوبر · يناير – فبراير" },
  bestMonths: [1, 2, 6, 7, 8, 9, 10],
  climateNote: {
    en: "Warm all year, with two rainy seasons: the long rains of late March to May, when some lodges close, and shorter showers in November and December. June to October is dry, breezy and a few degrees cooler.",
    ar: "دافئة طوال العام، ولها موسمان ماطران: الأمطار الطويلة من أواخر مارس إلى مايو، وفيها تغلق بعض النُّزل أبوابها، وزخّات أقصر في نوفمبر وديسمبر. ومن يونيو إلى أكتوبر يكون الطقس جافاً عليل النسيم وأبرد بدرجات قليلة.",
  },
  climateData: [
    { month: 1, highC: 32, lowC: 24, rainMm: 75 },
    { month: 2, highC: 33, lowC: 24, rainMm: 65 },
    { month: 3, highC: 33, lowC: 25, rainMm: 150 },
    { month: 4, highC: 30, lowC: 25, rainMm: 320 },
    { month: 5, highC: 29, lowC: 23, rainMm: 280 },
    { month: 6, highC: 29, lowC: 22, rainMm: 55 },
    { month: 7, highC: 28, lowC: 21, rainMm: 30 },
    { month: 8, highC: 29, lowC: 21, rainMm: 30 },
    { month: 9, highC: 30, lowC: 21, rainMm: 40 },
    { month: 10, highC: 31, lowC: 22, rainMm: 90 },
    { month: 11, highC: 31, lowC: 23, rainMm: 200 },
    { month: 12, highC: 32, lowC: 24, rainMm: 150 },
  ],
  priceFrom: 220,
  priceTo: 620,
  cover: {
    src: "/images/destinations/zanzibar/cover.webp",
    alt: {
      en: "A dhow under a lateen sail silhouetted against an orange sunset off Zanzibar, with small wooden boats moored in the foreground",
      ar: "مركب شراعي بشراعه المثلث يرتسم ظلّه على غروب برتقالي قبالة زنجبار، وفي المقدمة قوارب خشبية صغيرة راسية",
    },
    caption: {
      en: "A dhow heads home on the evening breeze, as they have on this coast for a thousand years.",
      ar: "مركب شراعي يعود مع نسيم المساء، كما تعود المراكب على هذا الساحل منذ ألف عام.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/zanzibar/01.webp",
      alt: {
        en: "A carved wooden door in Stone Town with brass studs and an arched lintel of leaves and flowers bearing an Arabic inscription",
        ar: "باب خشبي منقوش في المدينة الحجرية بمسامير نحاسية وعتبة عليا مقوّسة من أوراق وأزهار تتوسطها كتابة عربية",
      },
      caption: {
        en: "A Stone Town door: brass studs, dark hardwood, and a lintel carved as fine as lace.",
        ar: "باب من أبواب المدينة الحجرية: مسامير نحاس وخشب صلب داكن وعتبة منقوشة برقّة الدانتيل.",
      },
    },
    {
      src: "/images/destinations/zanzibar/02.webp",
      alt: {
        en: "White sand and clear turquoise water at Nungwi with a wooden dhow anchored offshore under a cloudless sky",
        ar: "رمل أبيض ومياه فيروزية صافية في نونغوي، ومركب خشبي راسٍ قبالة الشاطئ تحت سماء بلا غيوم",
      },
      caption: {
        en: "Nungwi, at the island's northern tip, where the water stays deep at every tide.",
        ar: "نونغوي عند الطرف الشمالي للجزيرة، حيث يبقى الماء عميقاً في المدّ والجزر.",
      },
    },
    {
      src: "/images/destinations/zanzibar/03.webp",
      alt: {
        en: "A Zanzibar red colobus monkey with a russet back and dark shoulders sitting on a branch among green leaves in Jozani forest",
        ar: "قرد كولوبوس أحمر زنجباري بظهر خمري وكتفين داكنتين يجلس على غصن بين أوراق خضراء في غابة جوزاني",
      },
      caption: {
        en: "The Zanzibar red colobus lives only on this island; Jozani is the place to meet one.",
        ar: "الكولوبوس الأحمر الزنجباري لا يعيش إلا في هذه الجزيرة، وجوزاني هي المكان الأمثل للقائه.",
      },
    },
    {
      src: "/images/destinations/zanzibar/04.webp",
      alt: {
        en: "A girl in a purple dress holds a blue and white kanga cloth billowing in the wind on the tidal flats at Paje, with rows of seaweed stakes behind her",
        ar: "فتاة بثوب بنفسجي تمسك قماش كانغا أزرق وأبيض ينتفخ في الريح على المسطحات المدّية في باجي، ومن خلفها صفوف أوتاد مزارع الطحالب",
      },
      caption: {
        en: "Low tide at Paje, where the trade wind never quite stops and the seaweed farms stand clear of the water.",
        ar: "الجزر في باجي، حيث لا تكاد الرياح التجارية تهدأ وتبرز مزارع الطحالب من الماء.",
      },
    },
    {
      src: "/images/destinations/zanzibar/05.webp",
      alt: {
        en: "Metal bowls of rice, beans, lentils and chickpeas on a market stall in Zanzibar, each with a handwritten price card in Swahili",
        ar: "أوعية معدنية من الأرز والفاصولياء والعدس والحمّص على بسطة في سوق بزنجبار، ولكل منها بطاقة سعر مكتوبة باليد بالسواحلية",
      },
      caption: {
        en: "Rice and pulses sold by the kilo in the old town market, priced in Swahili and shillings.",
        ar: "أرز وبقول تُباع بالكيلو في سوق البلدة القديمة، والأسعار بالسواحلية وبالشلن.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Get lost in Stone Town on purpose", ar: "تُه في المدينة الحجرية عن قصد" },
      body: {
        en: "Start at the Old Fort and let the lanes take you: past the Anglican cathedral built over the last slave market, past coffee sellers pouring cardamom-laced kahawa from brass pots, to a carved door you will want to photograph and then another, better one.",
        ar: "ابدأ من الحصن القديم ودع الأزقة تقودك: بمحاذاة الكاتدرائية الأنغليكانية المقامة على موضع آخر سوق للرقيق، وبباعة القهوة وهم يصبّون «الكهاوا» المعطّرة بالهيل من أباريق نحاسية، إلى باب منقوش تودّ تصويره، ثم إلى باب آخر أجمل منه.",
      },
    },
    {
      title: { en: "Eat at Forodhani after dark", ar: "تعشَّ في فروضاني بعد المغيب" },
      body: {
        en: "Each evening the seafront gardens fill with charcoal grills and paraffin lamps. Try urojo, the tangy turmeric soup known as Zanzibar mix, grilled octopus, and sugarcane juice pressed with lime and ginger.",
        ar: "كل مساء تمتلئ حدائق الواجهة البحرية بمشاوي الفحم ومصابيح الكيروسين. جرّب «الأوروجو»، حساء الكركم الحامض المعروف بخليط زنجبار، والأخطبوط المشوي، وعصير قصب السكر المعصور مع الليمون والزنجبيل.",
      },
    },
    {
      title: { en: "Walk a spice farm with a grower", ar: "تجوّل في مزرعة توابل مع صاحبها" },
      body: {
        en: "In the plantations north of town you taste before you are told: a curl of cinnamon bark, a green peppercorn, nutmeg split open to show its red lace of mace. Cloves, once the island's fortune, dry on mats by the roadside.",
        ar: "في المزارع شمال المدينة تتذوق قبل أن يُقال لك ما هو: لفافة من لحاء القرفة، حبة فلفل خضراء، جوزة طيب تُشقّ فتظهر شبكتها الحمراء من البسباسة. والقرنفل، ثروة الجزيرة في ما مضى، يجفّ على حُصر عند حافة الطريق.",
      },
    },
    {
      title: { en: "Sail a dhow to the reef", ar: "أبحر بمركب شراعي إلى الشعاب" },
      body: {
        en: "From the north-east coast a wooden dhow reaches the coral gardens around Mnemba Atoll in under an hour. Snorkel over parrotfish and green turtles, then come back under sail with the afternoon wind behind you.",
        ar: "من الساحل الشمالي الشرقي يبلغ المركب الخشبي حدائق المرجان حول جزيرة منيمبا في أقل من ساعة. اغطس بين أسماك الببغاء والسلاحف الخضراء، ثم عُد والشراع مرفوع ورياح العصر من خلفك.",
      },
    },
    {
      title: { en: "Look for red colobus in Jozani", ar: "ابحث عن قرود الكولوبوس الأحمر في جوزاني" },
      body: {
        en: "The island's only national park protects a monkey found nowhere else. A boardwalk continues through mangroves where the tide comes and goes among the roots.",
        ar: "المتنزه الوطني الوحيد في الجزيرة يحمي قرداً لا يوجد في أي مكان آخر. ويمتد بعده ممشى خشبي بين أشجار المنغروف حيث يروح المدّ ويجيء بين الجذور.",
      },
    },
  ],
  highlights: [
    {
      id: "stone-town",
      name: { en: "Stone Town", ar: "المدينة الحجرية (ستون تاون)" },
      kind: "landmark",
      description: {
        en: "The old quarter of Zanzibar City, a UNESCO World Heritage Site of coral-stone houses, mosques, courtyards and more than five hundred carved doors.",
        ar: "الحي القديم من مدينة زنجبار، وهو موقع تراث عالمي لدى اليونسكو يضم بيوتاً من الحجر المرجاني ومساجد وأفنية وأكثر من خمسمئة باب منقوش.",
      },
      coords: { lat: -6.162, lng: 39.189 },
    },
    {
      id: "darajani-market",
      name: { en: "Darajani Market", ar: "سوق دراجاني" },
      kind: "market",
      description: {
        en: "The town's main market since 1904: a fish hall busy from dawn, pyramids of mangoes and jackfruit, and stalls of loose spices sold by the scoop.",
        ar: "سوق المدينة الرئيسي منذ عام 1904: قاعة للسمك تضج بالحركة من الفجر، وأهرامات من المانجو والجاك فروت، وبسطات توابل تُباع بالمغرفة.",
      },
      coords: { lat: -6.163, lng: 39.194 },
    },
    {
      id: "jozani-forest",
      name: { en: "Jozani Chwaka Bay National Park", ar: "متنزه جوزاني وخليج تشواكا الوطني" },
      kind: "nature",
      description: {
        en: "Groundwater forest and mangrove in the island's narrow waist, home to the endemic Zanzibar red colobus monkey.",
        ar: "غابة رطبة ومنغروف في خاصرة الجزيرة الضيقة، وموطن قرد الكولوبوس الأحمر الزنجباري الذي لا يعيش في سواها.",
      },
      coords: { lat: -6.233, lng: 39.404 },
    },
    {
      id: "nungwi",
      name: { en: "Nungwi", ar: "نونغوي" },
      kind: "nature",
      description: {
        en: "A fishing village at the northern tip where the tide barely moves, dhows are still built on the sand and the sun sets over open water.",
        ar: "قرية صيادين عند الطرف الشمالي للجزيرة، لا يكاد المدّ يتغيّر فيها، وما زالت المراكب تُبنى على رملها، والشمس تغرب أمامها في عرض البحر.",
      },
      coords: { lat: -5.726, lng: 39.297 },
    },
    {
      id: "mnemba-atoll",
      name: { en: "Mnemba Atoll", ar: "جزيرة منيمبا المرجانية" },
      kind: "nature",
      description: {
        en: "A protected reef off the north-east coast with clear, shallow coral gardens, visiting dolphins and nesting green turtles.",
        ar: "شعاب محمية قبالة الساحل الشمالي الشرقي، فيها حدائق مرجانية ضحلة صافية الماء، تزورها الدلافين وتعشّش على رمالها السلاحف الخضراء.",
      },
      coords: { lat: -5.82, lng: 39.383 },
    },
    {
      id: "paje",
      name: { en: "Paje", ar: "باجي" },
      kind: "nature",
      description: {
        en: "A long white beach on the south-east coast with a wide tidal lagoon, seaweed farms at low water and steady trade winds for kitesurfing.",
        ar: "شاطئ أبيض طويل على الساحل الجنوبي الشرقي، له بحيرة مدّية واسعة ومزارع طحالب تظهر عند الجزر، ورياح تجارية منتظمة يقصدها هواة التزلج الشراعي.",
      },
      coords: { lat: -6.265, lng: 39.535 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days of town and tide", ar: "أربعة أيام بين المدينة والمدّ" },
      days: 4,
      summary: {
        en: "Two nights among Stone Town's alleys and two on the sand, with the spice country in between.",
        ar: "ليلتان بين أزقة المدينة الحجرية وليلتان على الرمل، وبينهما ريف التوابل.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in Stone Town; walk the lanes to the Old Fort and eat at Forodhani Gardens.",
          ar: "اليوم 1 — الوصول إلى المدينة الحجرية، ثم جولة في الأزقة حتى الحصن القديم وعشاء في حدائق فروضاني.",
        },
        {
          en: "Day 2 — Darajani Market at dawn, the carved doors by daylight, and a sunset dhow from the harbour.",
          ar: "اليوم 2 — سوق دراجاني مع الفجر، والأبواب المنقوشة في ضوء النهار، ثم رحلة غروب بمركب شراعي من الميناء.",
        },
        {
          en: "Day 3 — A spice farm on the way north to Nungwi; swim and watch the boatbuilders at work.",
          ar: "اليوم 3 — مزرعة توابل في الطريق شمالاً إلى نونغوي، ثم سباحة ومشاهدة صنّاع القوارب في عملهم.",
        },
        {
          en: "Day 4 — Morning snorkel off Mnemba Atoll, lunch on the beach, and the drive back for departure.",
          ar: "اليوم 4 — غطس صباحي عند جزيرة منيمبا، وغداء على الشاطئ، ثم العودة بالسيارة للمغادرة.",
        },
      ],
    },
    {
      title: { en: "A slow week on the Swahili coast", ar: "أسبوع على مهل في الساحل السواحلي" },
      days: 7,
      summary: {
        en: "Town, forest, the quiet east coast and the north, at the island's own unhurried pace.",
        ar: "المدينة والغابة والساحل الشرقي الهادئ والشمال، على إيقاع الجزيرة المتمهل.",
      },
      outline: [
        {
          en: "Day 1 — Arrive and settle into a courtyard house in Stone Town.",
          ar: "اليوم 1 — الوصول والاستقرار في بيت ذي فناء في المدينة الحجرية.",
        },
        {
          en: "Day 2 — A guided walk through the old quarter's history; taarab music after dinner.",
          ar: "اليوم 2 — جولة مع مرشد في تاريخ الحي القديم، وموسيقى الطرب الزنجباري بعد العشاء.",
        },
        {
          en: "Day 3 — Spice farm and a home-cooked Swahili lunch; continue to the south-east coast.",
          ar: "اليوم 3 — مزرعة توابل وغداء سواحلي منزلي، ثم المتابعة إلى الساحل الجنوبي الشرقي.",
        },
        {
          en: "Day 4 — Low-tide walk with the seaweed farmers at Paje; afternoon in a hammock.",
          ar: "اليوم 4 — مشي عند الجزر مع مزارِعات الطحالب في باجي، وعصر في أرجوحة شبكية.",
        },
        {
          en: "Day 5 — Jozani's red colobus and mangrove boardwalk, then north to Nungwi.",
          ar: "اليوم 5 — قرود الكولوبوس الأحمر وممشى المنغروف في جوزاني، ثم شمالاً إلى نونغوي.",
        },
        {
          en: "Day 6 — By dhow to the reefs of Mnemba Atoll; grilled fish on the sand.",
          ar: "اليوم 6 — بالمركب الشراعي إلى شعاب منيمبا، وسمك مشوي على الرمل.",
        },
        {
          en: "Day 7 — A last swim at high tide and the road back to the airport.",
          ar: "اليوم 7 — سباحة أخيرة عند المدّ ثم طريق العودة إلى المطار.",
        },
      ],
    },
  ],
  language: { en: "Swahili · English widely spoken", ar: "السواحلية · الإنجليزية شائعة" },
  timezone: "Africa/Dar_es_Salaam",
  idealNights: 6,
};

export default zanzibar;
