import type { Destination } from "@/lib/types";

const luangPrabang: Destination = {
  slug: "luang-prabang",
  name: { en: "Luang Prabang", ar: "لوانغ برابانغ" },
  countryCode: "LA",
  region: { en: "Northern Laos", ar: "شمال لاوس" },
  continent: "asia",
  group: "far-east",
  theme: "cultural",
  climate: "tropical",
  styles: ["slow", "culture", "wellness", "food", "romantic"],
  interests: ["culture", "architecture", "food", "nature"],
  feelings: ["stillness", "culture"],
  budgetTier: 1,
  adventureLevel: 1,
  featured: false,
  coords: { lat: 19.886, lng: 102.135 },
  tagline: {
    en: "Where the Mekong slows the day",
    ar: "حيث يُبطئ الميكونغ إيقاع النهار",
  },
  summary: {
    en: "A former royal capital on a finger of land between two rivers: gilded monasteries, French-era shophouses, saffron robes at dawn and turquoise waterfalls in the hills behind.",
    ar: "عاصمة ملكية سابقة على لسانٍ من الأرض بين نهرين: أديرة مذهّبة، وبيوت تجارية من العهد الفرنسي، وأردية زعفرانية عند الفجر، وشلالات فيروزية في التلال خلفها.",
  },
  intro: [
    {
      en: "Luang Prabang occupies a peninsula barely three hundred metres wide where the Nam Khan curls into the Mekong, ringed by forested limestone hills that hold the morning mist until nine. For centuries it was the seat of the kings of Lan Xang, the Land of a Million Elephants. It has some thirty monasteries in an old town you can cross on foot in twenty minutes, and no building taller than a palm tree.",
      ar: "تقوم لوانغ برابانغ على شبه جزيرة لا يكاد عرضها يبلغ ثلاثمئة متر، حيث يلتفّ نهر نام خان ليصبّ في الميكونغ، وتطوّقها تلال جيرية مكسوّة بالغابات تحتفظ بضباب الصباح حتى التاسعة. كانت قرونًا مقرّ ملوك «لان سانغ»، أرض المليون فيل. فيها نحو ثلاثين ديرًا في بلدة قديمة تقطعها مشيًا في عشرين دقيقة، وليس فيها بناء يعلو على نخلة.",
    },
    {
      en: "The texture of the town is a meeting of two worlds: sweeping temple roofs that almost touch the ground beside shuttered colonial villas with frangipani in the yard, which is what earned it a UNESCO listing in 1995. The day starts before light, when monks from every monastery file barefoot through the streets to receive sticky rice from residents kneeling on mats. By seven the morning market is selling river weed, buffalo sausage and live frogs, and the cafés are pulling strong Lao coffee over ice.",
      ar: "نسيج البلدة لقاءٌ بين عالمين: أسقف معابد منسابة تكاد تلامس الأرض، إلى جوار فيلات استعمارية بنوافذ خشبية وأشجار ياسمين هندي في أفنيتها، وهذا ما أدرجها في قائمة اليونسكو عام 1995. يبدأ النهار قبل الضوء، حين يخرج رهبان كل دير حفاةً في صفٍّ عبر الشوارع ليتلقّوا الأرز اللزج من أهل البلدة الجاثين على الحُصُر. وفي السابعة يكون سوق الصباح قد بسط طحالب النهر ونقانق الجاموس والضفادع الحيّة، والمقاهي تصبّ القهوة اللاوية الثقيلة فوق الثلج.",
    },
    {
      en: "After that, very little is required of you. Read on a veranda through the midday heat. Swim in the tiered pools of Kuang Si. Cross the Mekong in a narrow boat to the quiet bank where the temples are half overgrown, and come back as the river turns the colour of copper. The town keeps early hours; by ten it is dark, and the loudest thing is the geckos.",
      ar: "بعد ذلك لا يُطلب منك إلا القليل. اقرأ في شرفة حتى ينكسر حرّ الظهيرة. اسبح في أحواض كوانغ سي المتدرّجة. اعبر الميكونغ في قارب نحيل إلى الضفة الهادئة حيث المعابد نصف مغمورة بالخضرة، وعُد والنهر يتحوّل إلى لون النحاس. البلدة تنام باكرًا؛ في العاشرة يحلّ الظلام، ولا يعلو صوتٌ على صوت الوزغ.",
    },
  ],
  bestSeasons: { en: "November – February", ar: "نوفمبر – فبراير" },
  bestMonths: [11, 12, 1, 2],
  climateNote: {
    en: "The cool dry season from November to February brings clear days and fresh mornings. March and April are hot and hazy from field burning; the rains run from May to October, when the falls are at full force and the hills deep green.",
    ar: "يحمل الموسم الجاف المعتدل من نوفمبر إلى فبراير أيامًا صافية وصباحات منعشة. مارس وأبريل حارّان يغشاهما دخان حرق الحقول؛ وتمتد الأمطار من مايو إلى أكتوبر، حين تبلغ الشلالات أقصى قوّتها وتكتسي التلال خضرة داكنة.",
  },
  climateData: [
    { month: 1, highC: 28, lowC: 14, rainMm: 15 },
    { month: 2, highC: 31, lowC: 15, rainMm: 20 },
    { month: 3, highC: 33, lowC: 18, rainMm: 35 },
    { month: 4, highC: 34, lowC: 21, rainMm: 100 },
    { month: 5, highC: 33, lowC: 23, rainMm: 160 },
    { month: 6, highC: 32, lowC: 24, rainMm: 210 },
    { month: 7, highC: 31, lowC: 24, rainMm: 240 },
    { month: 8, highC: 31, lowC: 24, rainMm: 290 },
    { month: 9, highC: 31, lowC: 23, rainMm: 170 },
    { month: 10, highC: 30, lowC: 21, rainMm: 80 },
    { month: 11, highC: 28, lowC: 18, rainMm: 30 },
    { month: 12, highC: 26, lowC: 15, rainMm: 15 },
  ],
  priceFrom: 180,
  priceTo: 400,
  cover: {
    src: "/images/destinations/luang-prabang/cover.webp",
    alt: {
      en: "Luang Prabang at dusk seen across the Mekong, with lights along the riverbank, the wooded hill of Phou Si topped by a golden stupa, and blue mountains behind",
      ar: "لوانغ برابانغ عند الغسق كما تُرى عبر الميكونغ، بأضواء تمتد على ضفة النهر وتلّ فوسي المشجّر تعلوه قبة ذهبية وخلفه جبال زرقاء",
    },
    caption: {
      en: "Blue hour on the Mekong, seen from the far bank at Chomphet.",
      ar: "الساعة الزرقاء على الميكونغ، من الضفة المقابلة في تشومفيت.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/luang-prabang/01.webp",
      alt: {
        en: "The ordination hall of Wat Xieng Thong, with layered tiled roofs sweeping low over a gilded facade, among palms",
        ar: "قاعة الرسامة في معبد وات شيانغ تونغ، بأسقفها القرميدية المتراكبة المنسابة فوق واجهة مذهّبة، بين أشجار النخيل",
      },
      caption: {
        en: "Wat Xieng Thong, 1560: the roofline every other Lao temple is measured against.",
        ar: "وات شيانغ تونغ، 1560: خطّ السقف الذي يُقاس به كل معبد لاوي آخر.",
      },
    },
    {
      src: "/images/destinations/luang-prabang/02.webp",
      alt: {
        en: "Water spilling over tiered limestone ledges into milky turquoise pools shaded by forest at Kuang Si Falls",
        ar: "ماء ينسكب فوق مدرّجات من الحجر الجيري إلى أحواض فيروزية حليبية تظلّلها الغابة في شلالات كوانغ سي",
      },
      caption: {
        en: "Kuang Si: the limestone tints the water and builds the pools.",
        ar: "كوانغ سي: الحجر الجيري يلوّن الماء ويبني الأحواض.",
      },
    },
    {
      src: "/images/destinations/luang-prabang/03.webp",
      alt: {
        en: "Monks in orange robes receiving alms in their bowls from a woman kneeling at the roadside in the early morning",
        ar: "رهبان بأردية برتقالية يتلقّون الصدقات في أوعيتهم من امرأة جاثية على جانب الطريق في الصباح الباكر",
      },
      caption: {
        en: "Tak bat, the daily alms round. Watch from a distance, in silence.",
        ar: "«تاك بات»، جولة الصدقات اليومية. شاهدها من بعيد، وبصمت.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Rise for the alms round", ar: "استيقظ لجولة الصدقات" },
      body: {
        en: "Around half past five the monks begin to walk. This is a religious practice, not a show: stand back across the street, keep your camera low and your flash off, and take part only if a local host has shown you how.",
        ar: "قرابة الخامسة والنصف يبدأ الرهبان مسيرهم. هذه شعيرة دينية لا عرضٌ للزوار: قف في الجهة المقابلة من الشارع، واخفض كاميرتك وأطفئ وميضها، ولا تشارك إلا إذا علّمك مضيفٌ من أهل البلدة كيف تفعل.",
      },
    },
    {
      title: { en: "Climb Phou Si, then walk the peninsula", ar: "اصعد تلّ فوسي ثم تمشَّ في شبه الجزيرة" },
      body: {
        en: "Take the 328 steps up the hill in the early morning rather than at the crowded sunset, then wander down through the monastery lanes to Wat Xieng Thong at the tip, where a glass mosaic of the tree of life covers the rear wall.",
        ar: "اصعد الدرجات الثلاثمئة والثماني والعشرين في الصباح الباكر لا عند الغروب المزدحم، ثم انزل متمهّلًا عبر أزقة الأديرة إلى وات شيانغ تونغ عند طرف شبه الجزيرة، حيث تغطي فسيفساء زجاجية لشجرة الحياة جداره الخلفي.",
      },
    },
    {
      title: { en: "Swim at Kuang Si", ar: "اسبح في كوانغ سي" },
      body: {
        en: "Leave town by eight to reach the falls, 29 kilometres south, before the tour vans. Walk past the lower pools to the main cascade, then come back down and swim where the water is the colour of jade and cold enough to notice.",
        ar: "غادر البلدة قبل الثامنة لتبلغ الشلالات، على بعد 29 كيلومترًا جنوبًا، قبل حافلات الجولات. امشِ متجاوزًا الأحواض السفلى حتى الشلال الرئيس، ثم عُد واسبح حيث الماء بلون اليشم وبرودته لا تخفى.",
      },
    },
    {
      title: { en: "Take a slow boat up the Mekong", ar: "اركب قاربًا بطيئًا صعودًا في الميكونغ" },
      body: {
        en: "Two hours upstream, where the Nam Ou joins the main river, the Pak Ou caves hold thousands of small Buddha images left by pilgrims over hundreds of years. The journey, past sandbanks, fishermen and vegetable gardens, matters as much as the caves.",
        ar: "على بعد ساعتين عكس التيار، حيث يلتقي نهر نام أو بالمجرى الرئيس، تضم كهوف باك أو آلاف التماثيل الصغيرة لبوذا تركها الحجّاج على مدى مئات السنين. والرحلة نفسها، بين الضفاف الرملية والصيادين وحدائق الخضار، لا تقلّ شأنًا عن الكهوف.",
      },
    },
    {
      title: { en: "Eat like the old royal city", ar: "كُل على طريقة المدينة الملكية القديمة" },
      body: {
        en: "Order or lam, a peppery stew thickened with aubergine and scented with a local vine; kaipen, crisp sheets of river weed with sesame, dipped in jeow bong chilli paste; and a bowl of Luang Prabang khao soi for breakfast, with sticky rice alongside everything.",
        ar: "اطلب «أور لام»، يخنة حرّيفة تُثخَّن بالباذنجان وتُعطَّر بنبتة محلية متسلّقة؛ و«كايبن»، رقائق مقرمشة من طحالب النهر بالسمسم تُغمس في معجون الفلفل «جيو بونغ»؛ وطبقًا من «كاو سوي» لوانغ برابانغ على الفطور، ومع كل شيء أرزٌ لزج.",
      },
    },
  ],
  highlights: [
    {
      id: "wat-xieng-thong",
      name: { en: "Wat Xieng Thong", ar: "وات شيانغ تونغ" },
      kind: "landmark",
      description: {
        en: "The 16th-century royal monastery at the tip of the peninsula, the finest surviving example of Luang Prabang temple architecture.",
        ar: "الدير الملكي من القرن السادس عشر عند طرف شبه الجزيرة، وهو أبدع ما بقي من عمارة معابد لوانغ برابانغ.",
      },
      coords: { lat: 19.898, lng: 102.143 },
    },
    {
      id: "mount-phou-si",
      name: { en: "Mount Phou Si", ar: "تلّ فوسي" },
      kind: "viewpoint",
      description: {
        en: "The hundred-metre hill at the centre of town, crowned by the gilded That Chomsi stupa, with views over both rivers.",
        ar: "تلٌّ يرتفع مئة متر في وسط البلدة، تتوّجه قبة «تات تشومسي» المذهّبة، ويطلّ على النهرين معًا.",
      },
      coords: { lat: 19.89, lng: 102.137 },
    },
    {
      id: "royal-palace-museum",
      name: { en: "Royal Palace Museum", ar: "متحف القصر الملكي" },
      kind: "culture",
      description: {
        en: "The 1904 palace of the Lao kings, now a museum; its grounds hold the Haw Pha Bang, shrine of the Buddha image that gave the town its name.",
        ar: "قصر ملوك لاوس المشيّد عام 1904 وقد صار متحفًا؛ وفي حرمه «هو فا بانغ»، مزار تمثال بوذا الذي أعطى البلدة اسمها.",
      },
      coords: { lat: 19.892, lng: 102.136 },
    },
    {
      id: "night-market",
      name: { en: "Sisavangvong Road Night Market", ar: "السوق الليلي في شارع سيسافانغفونغ" },
      kind: "market",
      description: {
        en: "Each evening the main street closes to traffic for stalls of Hmong textiles, paper lanterns and grilled river fish.",
        ar: "في كل مساء يُغلق الشارع الرئيس أمام السيارات لتُنصب بسطات منسوجات الهمونغ والفوانيس الورقية وسمك النهر المشوي.",
      },
      coords: { lat: 19.891, lng: 102.135 },
    },
    {
      id: "kuang-si-falls",
      name: { en: "Kuang Si Falls", ar: "شلالات كوانغ سي" },
      kind: "nature",
      description: {
        en: "A 60-metre waterfall feeding a staircase of turquoise travertine pools in the forest south of town.",
        ar: "شلال بارتفاع 60 مترًا يغذّي سلسلة من أحواض الترافرتين الفيروزية في الغابة جنوب البلدة.",
      },
      coords: { lat: 19.749, lng: 101.992 },
    },
    {
      id: "pak-ou-caves",
      name: { en: "Pak Ou Caves", ar: "كهوف باك أو" },
      kind: "culture",
      description: {
        en: "Two limestone caves in a cliff above the Mekong, filled with thousands of Buddha figures and reached by boat.",
        ar: "كهفان في جرف جيري يعلو الميكونغ، تملؤهما آلاف من تماثيل بوذا، ويُوصل إليهما بالقارب.",
      },
      coords: { lat: 20.049, lng: 102.211 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days between two rivers", ar: "أربعة أيام بين نهرين" },
      days: 4,
      summary: {
        en: "The old town on foot, the falls and one long day on the Mekong, with afternoons left empty on purpose.",
        ar: "البلدة القديمة مشيًا، والشلالات، ويومٌ طويل على الميكونغ، مع فترات عصرٍ تُركت فارغة عن قصد.",
      },
      outline: [
        {
          en: "Arrive; walk the peninsula from the Royal Palace Museum to Wat Xieng Thong and watch sunset from the Mekong bank.",
          ar: "الوصول؛ المشي في شبه الجزيرة من متحف القصر الملكي إلى وات شيانغ تونغ، ومشاهدة الغروب من ضفة الميكونغ.",
        },
        {
          en: "Alms round at dawn, the morning market and Phou Si; a cooking class or a long lunch; the night market.",
          ar: "جولة الصدقات فجرًا، ثم سوق الصباح وتلّ فوسي؛ درسٌ في الطهي أو غداء طويل؛ ثم السوق الليلي.",
        },
        {
          en: "Kuang Si Falls early, with a swim; back by mid-afternoon for a traditional Lao massage.",
          ar: "شلالات كوانغ سي باكرًا مع سباحة؛ والعودة منتصف العصر لجلسة تدليك لاوي تقليدي.",
        },
        {
          en: "Boat across to Chomphet for the hillside temples, then coffee by the Nam Khan before leaving.",
          ar: "عبور بالقارب إلى تشومفيت لزيارة معابد سفح التل، ثم قهوة عند نام خان قبل المغادرة.",
        },
      ],
    },
    {
      title: { en: "Seven days in northern Laos", ar: "سبعة أيام في شمال لاوس" },
      days: 7,
      summary: {
        en: "Luang Prabang at full length, then two nights among the limestone peaks of the Nam Ou.",
        ar: "لوانغ برابانغ على مهلها الكامل، ثم ليلتان بين القمم الجيرية على نهر نام أو.",
      },
      outline: [
        {
          en: "Arrive and settle; evening on the peninsula.",
          ar: "الوصول والاستقرار؛ وأمسية في شبه الجزيرة.",
        },
        {
          en: "Temples, the Royal Palace Museum and Phou Si.",
          ar: "المعابد ومتحف القصر الملكي وتلّ فوسي.",
        },
        {
          en: "Kuang Si Falls and the villages along the road back.",
          ar: "شلالات كوانغ سي والقرى على طريق العودة.",
        },
        {
          en: "Slow boat to the Pak Ou caves, with lunch on the river.",
          ar: "قارب بطيء إلى كهوف باك أو، مع غداء على النهر.",
        },
        {
          en: "Drive north to Nong Khiaw, a village beneath karst cliffs on the Nam Ou.",
          ar: "الطريق شمالًا إلى نونغ خياو، قرية أسفل جروف كارستية على نهر نام أو.",
        },
        {
          en: "Hike to the viewpoint above the valley at sunrise; boat upriver to Muang Ngoi in the afternoon.",
          ar: "صعود إلى المطلّ المشرف على الوادي عند الشروق؛ وقارب عكس التيار إلى موانغ نغوي بعد الظهر.",
        },
        {
          en: "Return to Luang Prabang for a last riverside dinner.",
          ar: "العودة إلى لوانغ برابانغ لعشاء أخير على ضفة النهر.",
        },
      ],
    },
  ],
  language: { en: "Lao", ar: "اللاوية" },
  timezone: "Asia/Vientiane",
  idealNights: 4,
};

export default luangPrabang;
