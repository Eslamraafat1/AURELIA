import type { Destination } from "@/lib/types";

const santorini: Destination = {
  slug: "santorini",
  name: { en: "Santorini", ar: "سانتوريني" },
  countryCode: "GR",
  region: { en: "Cyclades, South Aegean", ar: "جزر كيكلادس، جنوب بحر إيجه" },
  continent: "europe",
  group: "mediterranean",
  theme: "coastal",
  climate: "mediterranean",
  styles: ["romantic", "luxury", "food"],
  interests: ["architecture", "food", "beaches"],
  feelings: ["sun", "stillness"],
  budgetTier: 3,
  adventureLevel: 1,
  featured: false,
  coords: { lat: 36.417, lng: 25.432 },
  tagline: { en: "White villages on a volcano's rim", ar: "قرى بيضاء على حافة بركان" },
  summary: {
    en: "The surviving rim of a drowned volcano, with whitewashed villages strung along 300-metre cliffs and vineyards rooted in ash.",
    ar: "ما بقي من حافة بركان غمره البحر: قرى مطلية بالجير تصطفّ على جروف بارتفاع 300 متر، وكروم تضرب جذورها في الرماد.",
  },
  intro: [
    {
      en: "Around 1600 BCE the centre of this island blew out and the sea poured in. What is left is a crescent of cliff banded in red, black and grey, facing a flooded crater eleven kilometres across. Along the top, like snow on a ridge, run the villages: Fira, Firostefani, Imerovigli and Oia, their houses dug back into the volcanic ash and limewashed until they glare.",
      ar: "نحو عام 1600 قبل الميلاد انفجر قلب هذه الجزيرة واندفع البحر إلى مكانه. وما بقي هلال من الجروف المخططة بالأحمر والأسود والرمادي، يواجه فوّهة غمرتها المياه قطرها أحد عشر كيلومتراً. وعلى القمة، كالثلج على حافة جبل، تمتد القرى: فيرا وفيروستيفاني وإيميروفيغلي وإيا، بيوتها محفورة في الرماد البركاني ومطلية بالجير حتى تكاد تبهر العين.",
    },
    {
      en: "The caldera edge is the famous Santorini, and at seven in the morning, before the cruise tenders land, it is as good as its photographs: church bells, a mule's hooves on marble steps, the smell of bread from a bakery below street level. But turn your back on the view and the island changes. The eastern slope falls gently to black-sand beaches through vineyards where the vines are woven into low baskets against the wind, and villages like Pyrgos and Megalochori keep their own slower hours.",
      ar: "حافة الفوّهة هي سانتوريني التي يعرفها الجميع، وفي السابعة صباحاً، قبل أن ترسو قوارب السفن السياحية، تكون بجمال صورها حقاً: أجراس كنائس، ووقع حوافر بغل على درج من رخام، ورائحة خبز من مخبز تحت مستوى الزقاق. لكن أدِر ظهرك للمشهد فتتبدل الجزيرة. المنحدر الشرقي يهبط برفق إلى شواطئ رملها أسود، عبر كروم تُجدل دواليها سلالاً منخفضة اتقاءً للريح، وقرى مثل بيرغوس وميغالوخوري تحتفظ بإيقاعها الأهدأ.",
    },
    {
      en: "Under the pumice at Akrotiri lies a Bronze Age town with three-storey houses and painted walls, sealed by the same eruption that made the view. Above it grows Assyrtiko, a white grape that tastes of salt and lemon peel, and the island's kitchens turn the little the soil gives, split peas, capers, thick-skinned tomatoes, into dishes worth crossing the Aegean for.",
      ar: "تحت الخفّاف في أكروتيري ترقد مدينة من العصر البرونزي ببيوت من ثلاثة طوابق وجدران مرسومة، طمرها الثوران نفسه الذي صنع المشهد. وفوقها ينمو «الأسيرتيكو»، عنب أبيض فيه طعم الملح وقشر الليمون، ومطابخ الجزيرة تحوّل القليل الذي تجود به التربة، من بازلاء صفراء مجروشة وكبَر وطماطم سميكة القشرة، إلى أطباق تستحق أن يُعبر لأجلها بحر إيجه.",
    },
  ],
  bestSeasons: { en: "May – June · September – October", ar: "مايو – يونيو · سبتمبر – أكتوبر" },
  bestMonths: [5, 6, 9, 10],
  climateNote: {
    en: "Dry, bright and breezy from May to October. July and August are hottest and most crowded, with the meltemi wind blowing hard from the north; winters are mild, damp and very quiet, and many hotels close.",
    ar: "جافة مشرقة عليلة النسيم من مايو إلى أكتوبر. يوليو وأغسطس أشدّ الشهور حراً وازدحاماً، وفيهما تهبّ رياح «الملتمي» قوية من الشمال؛ أما الشتاء فمعتدل رطب شديد الهدوء، وتغلق فيه فنادق كثيرة.",
  },
  climateData: [
    { month: 1, highC: 14, lowC: 10, rainMm: 70 },
    { month: 2, highC: 14, lowC: 10, rainMm: 50 },
    { month: 3, highC: 16, lowC: 11, rainMm: 40 },
    { month: 4, highC: 19, lowC: 13, rainMm: 20 },
    { month: 5, highC: 23, lowC: 17, rainMm: 10 },
    { month: 6, highC: 27, lowC: 21, rainMm: 2 },
    { month: 7, highC: 29, lowC: 23, rainMm: 1 },
    { month: 8, highC: 29, lowC: 23, rainMm: 1 },
    { month: 9, highC: 26, lowC: 21, rainMm: 10 },
    { month: 10, highC: 22, lowC: 18, rainMm: 30 },
    { month: 11, highC: 19, lowC: 14, rainMm: 55 },
    { month: 12, highC: 16, lowC: 11, rainMm: 70 },
  ],
  priceFrom: 320,
  priceTo: 900,
  cover: {
    src: "/images/destinations/santorini/cover.webp",
    alt: {
      en: "Blue-domed whitewashed churches and a bell tower in Oia above the dark blue water of the Santorini caldera, with cliffs curving away into the distance",
      ar: "كنائس مطلية بالجير بقباب زرقاء وبرج أجراس في إيا فوق المياه الزرقاء الداكنة لفوّهة سانتوريني، والجروف تنحني مبتعدة في الأفق",
    },
    caption: {
      en: "The blue domes of Oia, with the caldera wall running south towards Imerovigli and Fira.",
      ar: "قباب إيا الزرقاء، وجدار الفوّهة يمتد جنوباً نحو إيميروفيغلي وفيرا.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/santorini/01.webp",
      alt: {
        en: "The white houses, windmill and church domes of Oia stepping down the cliff in warm light just before sunset",
        ar: "بيوت إيا البيضاء وطاحونتها وقباب كنائسها تنحدر على الجرف في ضوء دافئ قبيل الغروب",
      },
      caption: {
        en: "Oia in the last hour of daylight, when the limewash turns from white to apricot.",
        ar: "إيا في ساعة النهار الأخيرة، حين يتحول الجير من الأبيض إلى لون المشمش.",
      },
    },
    {
      src: "/images/destinations/santorini/02.webp",
      alt: {
        en: "Old Assyrtiko vines trained into low basket shapes on volcanic soil, with a dry-stone wall and a hillside village behind",
        ar: "دوالي أسيرتيكو معمّرة مجدولة على هيئة سلال منخفضة فوق تربة بركانية، ومن خلفها جدار من حجر جاف وقرية على السفح",
      },
      caption: {
        en: "The vines of Santorini are woven into baskets close to the ground, sheltering the grapes from wind and sun.",
        ar: "دوالي سانتوريني تُجدل سلالاً ملاصقة للأرض تحمي العناقيد من الريح والشمس.",
      },
    },
    {
      src: "/images/destinations/santorini/03.webp",
      alt: {
        en: "The rust-red cliffs of Red Beach dropping into clear blue-green water, with a catamaran anchored in the bay",
        ar: "جروف الشاطئ الأحمر بلونها الصدئي تهبط إلى مياه صافية بين الأزرق والأخضر، وقارب كاتاماران راسٍ في الخليج",
      },
      caption: {
        en: "Red Beach near Akrotiri, where oxidised lava colours both the cliff and the sand.",
        ar: "الشاطئ الأحمر قرب أكروتيري، حيث تصبغ الحمم المتأكسدة الجرف والرمل معاً.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the rim from Fira to Oia", ar: "امشِ على الحافة من فيرا إلى إيا" },
      body: {
        en: "Ten kilometres of path and cobbled lane follow the caldera edge through Imerovigli and past the rock of Skaros. Allow three hours, start by eight, and arrive in Oia in time for a late breakfast.",
        ar: "عشرة كيلومترات من الدروب والأزقة المرصوفة تتبع حافة الفوّهة عبر إيميروفيغلي وبمحاذاة صخرة سكاروس. خصّص لها ثلاث ساعات، وابدأ قبل الثامنة، لتصل إلى إيا في موعد فطور متأخر.",
      },
    },
    {
      title: { en: "Taste Assyrtiko where it grows", ar: "تذوّق نبيذ الأسيرتيكو في أرضه" },
      body: {
        en: "Some of the island's vines have roots centuries old, trained into ground-hugging coils called kouloura. Visit a small estate near Pyrgos or Megalochori and finish with Vinsanto, the amber dessert wine made from sun-dried grapes.",
        ar: "بعض دوالي الجزيرة لها جذور عمرها قرون، تُلفّ في حلقات ملاصقة للأرض تسمى «كولورا». زُر كرماً صغيراً قرب بيرغوس أو ميغالوخوري، واختم بـ«فينسانتو»، نبيذ التحلية الكهرماني المصنوع من عنب مجفف تحت الشمس.",
      },
    },
    {
      title: { en: "Step into Bronze Age Akrotiri", ar: "ادخل أكروتيري العصر البرونزي" },
      body: {
        en: "Raised walkways cross a town buried in ash some 3,600 years ago: streets, drains, storage jars still in place. Then see the swallows and the saffron gatherers of its frescoes at the Museum of Prehistoric Thera in Fira.",
        ar: "ممرات مرتفعة تعبر مدينة طمرها الرماد قبل نحو 3600 عام: شوارع ومجارٍ وجرار تخزين ما زالت في مواضعها. ثم شاهد طيور السنونو وجامعات الزعفران في جدارياتها بمتحف ثيرا لعصور ما قبل التاريخ في فيرا.",
      },
    },
    {
      title: { en: "Cross the caldera by boat", ar: "اعبر الفوّهة بالقارب" },
      body: {
        en: "Sail out to Nea Kameni, climb twenty minutes over black lava to the crater where sulphur still vents, and swim in the rust-coloured warm springs off Palea Kameni before the sun goes down behind Thirasia.",
        ar: "أبحر إلى نيا كاميني، واصعد عشرين دقيقة فوق حمم سوداء إلى الفوّهة حيث ما زال الكبريت يتصاعد، ثم اسبح في الينابيع الدافئة بلون الصدأ قبالة باليا كاميني قبل أن تغيب الشمس خلف ثيراسيا.",
      },
    },
    {
      title: { en: "Eat by the water at Amoudi", ar: "تناول طعامك عند الماء في أمودي" },
      body: {
        en: "Some three hundred steps below Oia, a handful of tavernas line a tiny harbour under red cliffs. Order grilled octopus, fava with capers and tomato fritters, and swim from the rocks around the headland first.",
        ar: "على مسافة نحو ثلاثمئة درجة أسفل إيا، تصطفّ بضع حانات على مرفأ صغير تحت جروف حمراء. اطلب أخطبوطاً مشوياً وفافا بالكبَر وأقراص الطماطم المقلية، واسبح أولاً من الصخور خلف الرأس البحري.",
      },
    },
  ],
  highlights: [
    {
      id: "oia",
      name: { en: "Oia", ar: "إيا" },
      kind: "landmark",
      description: {
        en: "The village at the island's northern tip, with captains' mansions, cave houses, blue-domed chapels and a ruined Venetian castle that draws the sunset crowd.",
        ar: "القرية عند الطرف الشمالي للجزيرة، ببيوت القباطنة والبيوت المحفورة في الصخر وكنائسها الصغيرة ذات القباب الزرقاء، وقلعة بندقية متهدمة يتوافد إليها الناس عند الغروب.",
      },
      coords: { lat: 36.461, lng: 25.376 },
    },
    {
      id: "skaros-rock",
      name: { en: "Skaros Rock", ar: "صخرة سكاروس" },
      kind: "viewpoint",
      description: {
        en: "A headland below Imerovigli that carried the island's medieval capital; a stepped path leads out to it with the caldera on three sides.",
        ar: "رأس صخري أسفل إيميروفيغلي قامت عليه عاصمة الجزيرة في العصور الوسطى؛ يفضي إليه درب مدرّج والفوّهة تحيط به من ثلاث جهات.",
      },
      coords: { lat: 36.433, lng: 25.418 },
    },
    {
      id: "nea-kameni",
      name: { en: "Nea Kameni", ar: "نيا كاميني" },
      kind: "nature",
      description: {
        en: "The young volcanic island in the middle of the caldera, built by eruptions over the last five centuries and still warm underfoot.",
        ar: "الجزيرة البركانية الفتية وسط الفوّهة، كوّنتها ثورانات القرون الخمسة الأخيرة وما زالت أرضها دافئة تحت القدمين.",
      },
      coords: { lat: 36.404, lng: 25.396 },
    },
    {
      id: "pyrgos",
      name: { en: "Pyrgos Kallistis", ar: "بيرغوس كاليستيس" },
      kind: "culture",
      description: {
        en: "A hill village wound around a Venetian fortress, once the island's capital, with views to both coasts and far fewer visitors than the rim.",
        ar: "قرية على تلّ تلتفّ حول حصن بندقي، كانت يوماً عاصمة الجزيرة، تطل على الساحلين معاً وزوّارها أقل كثيراً من زوّار الحافة.",
      },
      coords: { lat: 36.383, lng: 25.449 },
    },
    {
      id: "akrotiri",
      name: { en: "Akrotiri Archaeological Site", ar: "موقع أكروتيري الأثري" },
      kind: "culture",
      description: {
        en: "A Cycladic Bronze Age settlement preserved under volcanic ash, excavated since 1967 and sheltered beneath a bioclimatic roof.",
        ar: "مستوطنة كيكلادية من العصر البرونزي حفظها الرماد البركاني، يجري التنقيب فيها منذ عام 1967 وتظلّلها سقيفة حديثة.",
      },
      coords: { lat: 36.351, lng: 25.404 },
    },
    {
      id: "ancient-thera",
      name: { en: "Ancient Thera", ar: "ثيرا القديمة" },
      kind: "landmark",
      description: {
        en: "The ruins of a Dorian and later Hellenistic city on the ridge of Mesa Vouno, 360 metres above the black beaches of Kamari and Perissa.",
        ar: "أطلال مدينة دورية ثم هلنستية على حافة جبل ميسا فونو، على علوّ 360 متراً فوق شاطئي كاماري وبيريسا الأسودين.",
      },
      coords: { lat: 36.364, lng: 25.478 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Three days on the caldera", ar: "ثلاثة أيام على الفوّهة" },
      days: 3,
      summary: {
        en: "A long weekend that balances the rim's great views with the island's quieter interior.",
        ar: "عطلة قصيرة توازن بين مشاهد الحافة الكبرى وداخل الجزيرة الأهدأ.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in Fira; walk to Firostefani and Imerovigli and out to Skaros Rock for sunset.",
          ar: "اليوم 1 — الوصول إلى فيرا، ثم المشي إلى فيروستيفاني وإيميروفيغلي حتى صخرة سكاروس عند الغروب.",
        },
        {
          en: "Day 2 — The rim path to Oia in the morning; lunch at Amoudi Bay; evening in Oia's back lanes.",
          ar: "اليوم 2 — درب الحافة إلى إيا صباحاً، وغداء في خليج أمودي، ومساء في أزقة إيا الخلفية.",
        },
        {
          en: "Day 3 — Akrotiri, a vineyard tasting near Pyrgos, and a last swim at a black-sand beach.",
          ar: "اليوم 3 — أكروتيري، ثم تذوق في كرم قرب بيرغوس، وسباحة أخيرة عند شاطئ أسود الرمل.",
        },
      ],
    },
    {
      title: { en: "Five days from rim to shore", ar: "خمسة أيام من الحافة إلى الشاطئ" },
      days: 5,
      summary: {
        en: "Time to see the island beyond its postcard: villages, ruins, the volcano itself and a day at sea.",
        ar: "متسع لرؤية الجزيرة خارج بطاقتها البريدية: قرى وأطلال والبركان نفسه ويوم في البحر.",
      },
      outline: [
        {
          en: "Day 1 — Arrive and settle on the caldera edge; dinner facing the volcano.",
          ar: "اليوم 1 — الوصول والاستقرار على حافة الفوّهة، وعشاء قبالة البركان.",
        },
        {
          en: "Day 2 — Fira's Museum of Prehistoric Thera, then the rim walk to Oia.",
          ar: "اليوم 2 — متحف ثيرا لعصور ما قبل التاريخ في فيرا، ثم مسير الحافة إلى إيا.",
        },
        {
          en: "Day 3 — By boat to Nea Kameni and the warm springs; sunset under sail.",
          ar: "اليوم 3 — بالقارب إلى نيا كاميني والينابيع الدافئة، والغروب تحت الشراع.",
        },
        {
          en: "Day 4 — Akrotiri and the Red Beach; an afternoon among the vines and lanes of Megalochori and Pyrgos.",
          ar: "اليوم 4 — أكروتيري والشاطئ الأحمر، ثم عصر بين كروم ميغالوخوري وبيرغوس وأزقتهما.",
        },
        {
          en: "Day 5 — Up to Ancient Thera in the cool of the morning; swim at Perissa before departure.",
          ar: "اليوم 5 — الصعود إلى ثيرا القديمة في برودة الصباح، ثم سباحة في بيريسا قبل المغادرة.",
        },
      ],
    },
  ],
  language: { en: "Greek", ar: "اليونانية" },
  timezone: "Europe/Athens",
  idealNights: 4,
};

export default santorini;
