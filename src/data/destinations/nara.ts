import type { Destination } from "@/lib/types";

const nara: Destination = {
  slug: "nara",
  name: { en: "Nara", ar: "نارا" },
  countryCode: "JP",
  region: { en: "Kansai", ar: "كانساي" },
  continent: "asia",
  group: "far-east",
  theme: "cultural",
  climate: "temperate",
  styles: ["culture", "slow", "family", "food"],
  interests: ["culture", "architecture", "food"],
  feelings: ["culture", "stillness"],
  budgetTier: 1,
  adventureLevel: 1,
  featured: false,
  coords: { lat: 34.685, lng: 135.805 },
  tagline: {
    en: "Japan's first capital, kept by deer",
    ar: "عاصمة اليابان الأولى، في حراسة الغزلان",
  },
  summary: {
    en: "Thirteen centuries of temples, lantern-lined forest paths and more than a thousand free-roaming deer, forty minutes from Kyoto and a good deal quieter. Stay the night and you get it to yourself.",
    ar: "ثلاثة عشر قرنًا من المعابد، ودروب غابات تصطف على جانبيها الفوانيس، وأكثر من ألف غزال طليق، على بعد أربعين دقيقة من كيوتو لكنها أهدأ منها بكثير. بِت فيها ليلةً تكن لك وحدك.",
  },
  intro: [
    {
      en: "In 710, before Kyoto existed, the Japanese court laid out its first permanent capital here on a Chinese grid and filled it with monasteries. The court moved on after seventy-four years. The temples stayed, and so did the deer, held sacred as messengers of the god of Kasuga, who is said to have arrived riding a white stag. Today some twelve hundred of them wander the park, the temple steps and occasionally the pedestrian crossings, and bow, more or less politely, for a rice cracker.",
      ar: "في عام 710، قبل أن توجد كيوتو، خطّط البلاط الياباني هنا أول عاصمة دائمة له على شبكة صينية الطراز وملأها بالأديرة. رحل البلاط بعد أربعة وسبعين عامًا. بقيت المعابد، وبقيت الغزلان التي تُعدّ مقدّسة لأنها رُسُل إله كاسوغا، الذي يُروى أنه وصل ممتطيًا أيلًا أبيض. واليوم يتجوّل نحو ألف ومئتين منها في الحديقة وعلى درجات المعابد وأحيانًا عند معابر المشاة، وتنحني، بقدرٍ من التهذيب، طلبًا لقطعة بسكويت من الأرز.",
    },
    {
      en: "Scale is the surprise. The Great Buddha Hall of Tōdai-ji is one of the largest wooden buildings on earth, and the bronze figure seated inside, cast in the eighth century, is fifteen metres tall; you hear visitors go quiet as they step over the threshold. Ten minutes east the mood changes entirely: the path to Kasuga Taisha climbs through old cedar forest between two thousand stone lanterns, soft with moss, each given by a worshipper over the centuries.",
      ar: "المفاجأة في الحجم. قاعة بوذا العظيم في معبد تودايجي من أكبر المباني الخشبية على وجه الأرض، والتمثال البرونزي الجالس داخلها، وقد صُبّ في القرن الثامن، يرتفع خمسة عشر مترًا؛ تسمع الزوار يصمتون وهم يتخطّون العتبة. وعلى بعد عشر دقائق شرقًا يتبدّل المزاج تمامًا: يصعد الدرب إلى ضريح كاسوغا تايشا عبر غابة أرز قديمة بين ألفي فانوس حجري كساها الطحلب، أهدى كلَّ واحد منها متعبّدٌ على مرّ القرون.",
    },
    {
      en: "Most people come for a day from Kyoto or Osaka and leave by five. The better Nara begins after that, when the day-trippers have gone, the deer settle under the pines, and the lanes of Naramachi, the old merchant quarter, smell of roasting tea. Give it two nights and an early morning.",
      ar: "يأتي معظم الناس ليومٍ واحد من كيوتو أو أوساكا ويغادرون عند الخامسة. ونارا الأجمل تبدأ بعد ذلك، حين ينصرف زوّار النهار، وتستقرّ الغزلان تحت أشجار الصنوبر، وتفوح من أزقة ناراماتشي، حيّ التجار القديم، رائحة الشاي المحمّص. امنحها ليلتين وصباحًا باكرًا.",
    },
  ],
  bestSeasons: { en: "March – May · October – November", ar: "مارس – مايو · أكتوبر – نوفمبر" },
  bestMonths: [3, 4, 5, 10, 11],
  climateNote: {
    en: "Nara sits in an inland basin: summers are hot and humid, winters crisp with frosty mornings. Cherry blossom comes in early April, the maples turn in mid to late November, and June brings the rainy season.",
    ar: "تقع نارا في حوضٍ داخلي: صيفها حارّ رطب، وشتاؤها قارس صباحاته يكسوها الصقيع. تزهر أشجار الكرز في أوائل أبريل، ويحمرّ القيقب في النصف الثاني من نوفمبر، ويحلّ موسم الأمطار في يونيو.",
  },
  climateData: [
    { month: 1, highC: 9, lowC: 0, rainMm: 50 },
    { month: 2, highC: 10, lowC: 0, rainMm: 60 },
    { month: 3, highC: 14, lowC: 3, rainMm: 105 },
    { month: 4, highC: 20, lowC: 8, rainMm: 100 },
    { month: 5, highC: 24, lowC: 13, rainMm: 140 },
    { month: 6, highC: 27, lowC: 18, rainMm: 190 },
    { month: 7, highC: 31, lowC: 22, rainMm: 170 },
    { month: 8, highC: 33, lowC: 23, rainMm: 130 },
    { month: 9, highC: 28, lowC: 19, rainMm: 160 },
    { month: 10, highC: 22, lowC: 12, rainMm: 130 },
    { month: 11, highC: 16, lowC: 6, rainMm: 70 },
    { month: 12, highC: 11, lowC: 2, rainMm: 50 },
  ],
  priceFrom: 200,
  priceTo: 420,
  cover: {
    src: "/images/destinations/nara/cover.webp",
    alt: {
      en: "A young sika deer standing on mossy tree roots in front of tall moss-covered stone lanterns in the forest of Nara Park",
      ar: "غزال سيكا صغير يقف على جذور شجرة يكسوها الطحلب أمام فوانيس حجرية عالية مكسوّة بالطحلب في غابة حديقة نارا",
    },
    caption: {
      en: "On the lantern path to Kasuga Taisha, the residents have right of way.",
      ar: "على درب الفوانيس المؤدي إلى كاسوغا تايشا، الأولوية لأهل المكان.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/nara/01.webp",
      alt: {
        en: "The broad two-tiered wooden facade of the Great Buddha Hall of Tōdai-ji, with golden roof finials, seen across its lawn",
        ar: "الواجهة الخشبية العريضة ذات الطابقين لقاعة بوذا العظيم في معبد تودايجي، بزينة سقفها الذهبية، كما تُرى عبر ساحتها العشبية",
      },
      caption: {
        en: "The Daibutsuden: rebuilt in 1709 at two-thirds of its original width, and still immense.",
        ar: "قاعة دايبوتسودن: أُعيد بناؤها عام 1709 بثلثي عرضها الأصلي، وما زالت هائلة.",
      },
    },
    {
      src: "/images/destinations/nara/02.webp",
      alt: {
        en: "The hexagonal Ukimidō pavilion and its wooden bridge reflected in a still pond at sunset",
        ar: "جناح أوكيميدو السداسي وجسره الخشبي منعكسَين على بركة ساكنة عند الغروب",
      },
      caption: {
        en: "Ukimidō, the floating pavilion, at the hour the park empties.",
        ar: "أوكيميدو، الجناح العائم، في الساعة التي تخلو فيها الحديقة.",
      },
    },
    {
      src: "/images/destinations/nara/03.webp",
      alt: {
        en: "A row of bronze hanging lanterns beneath the vermilion beams and green lattice windows of Kasuga Taisha",
        ar: "صفٌّ من الفوانيس البرونزية المعلّقة تحت العوارض القرمزية والنوافذ الخضراء المشبّكة في ضريح كاسوغا تايشا",
      },
      caption: {
        en: "A thousand bronze lanterns hang at Kasuga, all lit together twice a year.",
        ar: "ألف فانوس برونزي معلّق في كاسوغا، تُضاء كلها معًا مرتين في السنة.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Reach the Great Buddha at opening time", ar: "ابلغ بوذا العظيم ساعة فتح الأبواب" },
      body: {
        en: "Walk through the Nandaimon gate and its two fierce guardian statues as the doors of Tōdai-ji open at 7:30 in summer, 8:00 in winter. For half an hour the hall holds only incense, sweeping monks and the sound of your own steps.",
        ar: "اعبر بوابة ناندايمون بين تمثالَي حارسَيها الغاضبَين لحظة تُفتح أبواب تودايجي، في السابعة والنصف صيفًا والثامنة شتاءً. لنصف ساعة لا يكون في القاعة سوى البخور ورهبانٍ يكنسون ووقع خطواتك.",
      },
    },
    {
      title: { en: "Follow the lanterns to Kasuga Taisha", ar: "اتبع الفوانيس إلى كاسوغا تايشا" },
      body: {
        en: "Take the long forest approach rather than the bus. The stone lanterns thicken as you climb, deer step out between them, and the shrine appears in vermilion at the top. Continue into the primeval forest behind, protected since the ninth century.",
        ar: "اسلك درب الغابة الطويل بدلًا من الحافلة. تتكاثف الفوانيس الحجرية كلما صعدت، وتخرج الغزلان من بينها، ثم يظهر الضريح بلونه القرمزي في الأعلى. واصل إلى الغابة البكر خلفه، وهي محمية منذ القرن التاسع.",
      },
    },
    {
      title: { en: "Watch dusk from Nigatsu-dō", ar: "راقب الغسق من نيغاتسودو" },
      body: {
        en: "The wooden balcony of this hillside hall is open at all hours and free. Come at sunset, when the lanterns are lit and the tiled roofs of the city go gold and then grey below you.",
        ar: "الشرفة الخشبية لهذه القاعة القائمة على سفح التل مفتوحة في كل ساعة وبلا رسوم. تعال عند الغروب، حين تُضاء الفوانيس وتتحوّل أسطح المدينة القرميدية تحتك إلى الذهبي ثم الرمادي.",
      },
    },
    {
      title: { en: "Wander Naramachi", ar: "تجوّل في ناراماتشي" },
      body: {
        en: "The old merchant quarter is a grid of narrow machiya townhouses, some open as small museums, others turned into cafés, sake counters and workshops for ink and brushes, crafts Nara has practised since the capital years.",
        ar: "حيّ التجار القديم شبكة من بيوت «ماتشيا» الضيقة؛ بعضها مفتوح كمتاحف صغيرة، وبعضها صار مقاهي ومناضد لتذوّق الساكي وورشًا للحبر والفُرَش، وهي حِرَف تمارسها نارا منذ سنوات العاصمة.",
      },
    },
    {
      title: { en: "Eat the old capital's food", ar: "تذوّق طعام العاصمة القديمة" },
      body: {
        en: "Try kakinoha-zushi, pressed mackerel or salmon sushi wrapped in a persimmon leaf; chagayu, rice porridge simmered in roasted tea; and warm yomogi mochi pounded at speed in front of you near the station.",
        ar: "جرّب «كاكينوها زوشي»، سوشي مضغوط من الماكريل أو السلمون ملفوف في ورقة كاكي؛ و«تشاغايو»، عصيدة أرز تُطهى على مهل في شاي محمّص؛ وكعك «يوموغي موتشي» الدافئ الذي يُدقّ أمامك بسرعة مدهشة قرب المحطة.",
      },
    },
  ],
  highlights: [
    {
      id: "todai-ji",
      name: { en: "Tōdai-ji", ar: "معبد تودايجي" },
      kind: "landmark",
      description: {
        en: "The eighth-century temple whose Great Buddha Hall houses a 15-metre bronze Buddha, consecrated in 752.",
        ar: "معبد من القرن الثامن تضم قاعته الكبرى تمثال بوذا البرونزي بارتفاع 15 مترًا، وقد كُرّس عام 752.",
      },
      coords: { lat: 34.689, lng: 135.84 },
    },
    {
      id: "kasuga-taisha",
      name: { en: "Kasuga Taisha", ar: "ضريح كاسوغا تايشا" },
      kind: "culture",
      description: {
        en: "Nara's great Shinto shrine, founded in 768 and known for some three thousand stone and bronze lanterns.",
        ar: "ضريح الشنتو الأكبر في نارا، أُسس عام 768 ويُعرف بنحو ثلاثة آلاف فانوس من الحجر والبرونز.",
      },
      coords: { lat: 34.681, lng: 135.848 },
    },
    {
      id: "nara-park",
      name: { en: "Nara Park", ar: "حديقة نارا" },
      kind: "nature",
      description: {
        en: "Open lawns and pine groves between the temples, home to the city's protected sika deer.",
        ar: "مروج مفتوحة وبساتين صنوبر بين المعابد، وهي موطن غزلان السيكا المحمية في المدينة.",
      },
      coords: { lat: 34.685, lng: 135.843 },
    },
    {
      id: "kofuku-ji",
      name: { en: "Kōfuku-ji", ar: "معبد كوفوكوجي" },
      kind: "culture",
      description: {
        en: "Family temple of the Fujiwara clan, with a five-storey pagoda and a treasure hall of Nara-period sculpture including the three-faced Ashura.",
        ar: "معبد أسرة فوجيوارا، وفيه باغودا من خمسة طوابق وقاعة كنوز تضم منحوتات من عصر نارا، منها تمثال أشورا ذو الوجوه الثلاثة.",
      },
      coords: { lat: 34.683, lng: 135.831 },
    },
    {
      id: "naramachi",
      name: { en: "Naramachi", ar: "ناراماتشي" },
      kind: "market",
      description: {
        en: "The preserved merchant district south of Sarusawa Pond, with latticed townhouses, craft shops and small restaurants.",
        ar: "حيّ التجار المحفوظ جنوب بركة ساروساوا، ببيوته ذات الواجهات المشبّكة ومتاجر الحِرَف والمطاعم الصغيرة.",
      },
      coords: { lat: 34.677, lng: 135.829 },
    },
    {
      id: "horyu-ji",
      name: { en: "Hōryū-ji", ar: "معبد هوريوجي" },
      kind: "landmark",
      description: {
        en: "A seventh-century temple south-west of the city whose pagoda and main hall are the oldest surviving wooden buildings in the world.",
        ar: "معبد من القرن السابع جنوب غرب المدينة، وتُعدّ باغوداه وقاعته الرئيسة أقدم المباني الخشبية الباقية في العالم.",
      },
      coords: { lat: 34.614, lng: 135.734 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Two days in the old capital", ar: "يومان في العاصمة القديمة" },
      days: 2,
      summary: {
        en: "The great monuments at their quietest, with a night in a townhouse inn in between.",
        ar: "المعالم الكبرى في أهدأ ساعاتها، وبينهما ليلة في نُزُل داخل بيت تقليدي.",
      },
      outline: [
        {
          en: "Arrive by mid-morning; Kōfuku-ji, Nara Park and the lantern path to Kasuga Taisha, then sunset at Nigatsu-dō and dinner in Naramachi.",
          ar: "الوصول قبيل الظهر؛ كوفوكوجي وحديقة نارا ودرب الفوانيس إلى كاسوغا تايشا، ثم الغروب في نيغاتسودو والعشاء في ناراماتشي.",
        },
        {
          en: "Tōdai-ji at opening, the Isuien garden, lunch of kakinoha-zushi and a slow afternoon among the machiya before the train.",
          ar: "تودايجي ساعة فتح الأبواب، ثم حديقة إيسوين، وغداء من كاكينوها زوشي، وعصرٌ متمهّل بين بيوت الماتشيا قبل القطار.",
        },
      ],
    },
    {
      title: { en: "Four days: Nara and the Yamato plain", ar: "أربعة أيام: نارا وسهل ياماتو" },
      days: 4,
      summary: {
        en: "The city, then outward to the temples and tomb mounds where the Japanese state began.",
        ar: "المدينة أولًا، ثم ما حولها من معابد وتلال مدافن حيث بدأت الدولة اليابانية.",
      },
      outline: [
        {
          en: "Nara Park, Kōfuku-ji's treasure hall and Kasuga Taisha; evening at Ukimidō.",
          ar: "حديقة نارا وقاعة كنوز كوفوكوجي وكاسوغا تايشا؛ والمساء عند أوكيميدو.",
        },
        {
          en: "Tōdai-ji early, Nigatsu-dō and the climb up grassy Mount Wakakusa for the view over the basin.",
          ar: "تودايجي باكرًا، ثم نيغاتسودو وصعود جبل واكاكوسا العشبي لإطلالة على الحوض كله.",
        },
        {
          en: "Train to Hōryū-ji; return by way of the west-side temples of Yakushi-ji and Tōshōdai-ji.",
          ar: "القطار إلى هوريوجي؛ والعودة عبر معبدَي ياكوشيجي وتوشودايجي في الجانب الغربي.",
        },
        {
          en: "Bicycle among the rice fields and stone tombs of Asuka, then onward to Kyoto or Osaka.",
          ar: "جولة بالدراجة بين حقول الأرز والمدافن الحجرية في أسوكا، ثم المتابعة إلى كيوتو أو أوساكا.",
        },
      ],
    },
  ],
  language: { en: "Japanese", ar: "اليابانية" },
  timezone: "Asia/Tokyo",
  idealNights: 2,
};

export default nara;
