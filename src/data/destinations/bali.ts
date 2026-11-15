import type { Destination } from "@/lib/types";

const bali: Destination = {
  slug: "bali",
  name: { en: "Bali", ar: "بالي" },
  countryCode: "ID",
  region: { en: "Lesser Sunda Islands", ar: "جزر سوندا الصغرى" },
  continent: "asia",
  group: "far-east",
  theme: "coastal",
  climate: "tropical",
  styles: ["wellness", "slow", "family", "adventure"],
  interests: ["beaches", "wellness", "nature", "culture"],
  feelings: ["sun", "nature", "stillness"],
  budgetTier: 1,
  adventureLevel: 2,
  featured: true,
  coords: { lat: -8.507, lng: 115.263 },
  tagline: {
    en: "Where every morning begins with an offering",
    ar: "حيث يبدأ كل صباح بقربان",
  },
  summary: {
    en: "A volcanic island of water temples, stepped rice fields and surf-beaten cliffs, where ritual is woven into the working day.",
    ar: "جزيرة بركانية من معابد الماء وحقول الأرز المدرّجة والأجراف التي يضربها الموج، تتداخل فيها الطقوس مع تفاصيل اليوم العادي.",
  },
  intro: [
    {
      en: "Before the shops open in Ubud, women in sarongs set small palm-leaf trays on the pavement: a few petals, a pinch of rice, a stick of incense. These are canang sari, and by mid-morning they are everywhere, on doorsteps, dashboards and the prows of fishing boats. Bali is the one Hindu island in the Indonesian archipelago, and its faith is not kept for temples. It decides when rice is planted, how a house is laid out, and why the whole island falls dark and silent for a day each year at Nyepi.",
      ar: "قبل أن تفتح المتاجر أبوابها في أوبود، تضع نساء يلففن «السارونغ» صواني صغيرة من سعف النخيل على الرصيف: بضع بتلات، ورشّة أرز، وعود بخور. إنها «تشانانغ ساري»، وما إن ينتصف الصباح حتى تكون في كل مكان: على العتبات، وعلى لوحات السيارات، وفي مقدّمات قوارب الصيد. بالي هي الجزيرة الهندوسية الوحيدة في الأرخبيل الإندونيسي، وعقيدتها لا تنحصر في المعابد؛ فهي التي تحدد موعد زراعة الأرز، وطريقة تخطيط البيت، وسبب غرق الجزيرة كلها في الظلام والصمت يومًا واحدًا كل عام في عيد «نيبي».",
    },
    {
      en: "The land explains the rest. A chain of volcanoes runs across the north, Agung the highest and holiest at just over 3,000 metres, and their lakes feed the subak, a thousand-year-old system of canals and water temples by which farmers share irrigation, terrace by terrace. You see it at Jatiluwih and Tegallalang, where the fields follow the contours like the lines of a fingerprint, and you hear it everywhere: water moving under the road, in the garden, behind the wall.",
      ar: "أما البقية فتفسّرها الأرض. سلسلة من البراكين تعبر شمال الجزيرة، أعلاها وأقدسها «أغونغ» بارتفاع يتجاوز 3000 متر بقليل، وبحيراتها تغذّي «السوباك»: نظام عمره ألف عام من القنوات ومعابد الماء يتقاسم به الفلاحون الريّ مدرّجًا بعد مدرّج. تراه في جاتيلويه وتيغالالانغ، حيث تتبع الحقول خطوط التضاريس كخطوط بصمة الإصبع، وتسمعه في كل مكان: ماء يجري تحت الطريق، وفي الحديقة، وخلف الجدار.",
    },
    {
      en: "The south is another island again. The Bukit peninsula ends in limestone cliffs and reef breaks; Uluwatu's temple sits on the edge of one, seventy metres above the swell. Between the two worlds lie the black-sand beaches of the west coast and the quiet valleys of Sidemen in the east. Give Bali a week at least, split between the hills and the sea, and travel in the dry months when the mornings are clear enough to see the volcanoes.",
      ar: "والجنوب جزيرة أخرى تمامًا. شبه جزيرة بوكيت تنتهي بأجراف من الحجر الجيري وأمواج تتكسر على الشعاب؛ ومعبد أولواتو يقف على حافة أحدها، سبعين مترًا فوق الموج. وبين العالمين تمتد شواطئ الساحل الغربي برمالها السوداء، ووديان سيدِمِن الهادئة في الشرق. امنح بالي أسبوعًا على الأقل، موزّعًا بين التلال والبحر، وسافر في الأشهر الجافة حين تصفو الصباحات فتظهر البراكين.",
    },
  ],
  bestSeasons: {
    en: "May – September (dry season)",
    ar: "مايو – سبتمبر (الموسم الجاف)",
  },
  bestMonths: [5, 6, 7, 8, 9],
  climateNote: {
    en: "Warm all year, with a dry season from about May to September and a wet one from November to March, when rain arrives in short, heavy afternoon bursts. The hills around Ubud and the lakes are several degrees cooler than the coast.",
    ar: "دافئة طوال العام، بموسم جاف يمتد تقريبًا من مايو إلى سبتمبر وموسم ماطر من نوفمبر إلى مارس، تهطل فيه الأمطار زخّات قصيرة غزيرة بعد الظهر. والتلال المحيطة بأوبود ومنطقة البحيرات أبرد من الساحل ببضع درجات.",
  },
  climateData: [
    { month: 1, highC: 31, lowC: 24, rainMm: 345 },
    { month: 2, highC: 31, lowC: 24, rainMm: 275 },
    { month: 3, highC: 31, lowC: 24, rainMm: 235 },
    { month: 4, highC: 32, lowC: 24, rainMm: 90 },
    { month: 5, highC: 31, lowC: 24, rainMm: 75 },
    { month: 6, highC: 30, lowC: 23, rainMm: 70 },
    { month: 7, highC: 30, lowC: 22, rainMm: 55 },
    { month: 8, highC: 30, lowC: 22, rainMm: 25 },
    { month: 9, highC: 31, lowC: 23, rainMm: 45 },
    { month: 10, highC: 32, lowC: 24, rainMm: 65 },
    { month: 11, highC: 32, lowC: 24, rainMm: 180 },
    { month: 12, highC: 31, lowC: 24, rainMm: 275 },
  ],
  priceFrom: 180,
  priceTo: 520,
  cover: {
    src: "/images/destinations/bali/cover.webp",
    alt: {
      en: "Thatched, many-tiered temple shrines on small islets in a still lake, with cloud lying on the forested hills behind",
      ar: "أضرحة معبد بأسقف قشّية متعددة الطبقات على جزر صغيرة في بحيرة ساكنة، والغيم يغطي التلال المشجّرة خلفها",
    },
    caption: {
      en: "Pura Ulun Danu Bratan, the lake temple that watches over the island's irrigation water.",
      ar: "معبد أولون دانو براتان، معبد البحيرة الساهر على مياه الريّ في الجزيرة.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/bali/01.webp",
      alt: {
        en: "Steep green rice terraces curving around a hillside, with coconut palms rising among them",
        ar: "مدرّجات أرز خضراء شديدة الانحدار تلتف حول سفح تل، وبينها ترتفع أشجار جوز الهند",
      },
      caption: {
        en: "Tegallalang, north of Ubud: terraces cut by hand and watered by the subak.",
        ar: "تيغالالانغ شمال أوبود: مدرّجات شُقّت باليد ويرويها نظام السوباك.",
      },
    },
    {
      src: "/images/destinations/bali/02.webp",
      alt: {
        en: "A sheer limestone headland topped with green scrub, long lines of white surf breaking at its foot",
        ar: "رأس صخري قائم من الحجر الجيري يكسو قمته غطاء أخضر، وخطوط طويلة من الزبد الأبيض تتكسر عند قدمه",
      },
      caption: {
        en: "The cliffs at Uluwatu, seventy metres above the Indian Ocean swell.",
        ar: "أجراف أولواتو، سبعون مترًا فوق أمواج المحيط الهندي.",
      },
    },
    {
      src: "/images/destinations/bali/03.webp",
      alt: {
        en: "Small palm-leaf trays filled with bright flower petals, shredded leaves and incense sticks, set out on the ground",
        ar: "صوانٍ صغيرة من سعف النخيل مملوءة ببتلات زهور زاهية وأوراق مقطّعة وأعواد بخور، موضوعة على الأرض",
      },
      caption: {
        en: "Canang sari, the daily offering: made each morning, gone by evening.",
        ar: "«تشانانغ ساري»، قربان كل يوم: يُصنع في الصباح ويزول مع المساء.",
      },
    },
    {
      src: "/images/destinations/bali/04.webp",
      alt: {
        en: "Dark volcanic peaks in silhouette above a crater lake and low cloud, under a sky turning gold and violet at dawn",
        ar: "قمم بركانية داكنة تظهر ظلالًا فوق بحيرة الفوهة وغيوم منخفضة، تحت سماء تتلوّن بالذهبي والبنفسجي عند الفجر",
      },
      caption: {
        en: "First light from the rim of Mount Batur, looking across the lake to Abang and Agung.",
        ar: "أول الضوء من حافة جبل باتور، والنظر يمتد عبر البحيرة إلى جبلَي أبانغ وأغونغ.",
      },
    },
    {
      src: "/images/destinations/bali/05.webp",
      alt: {
        en: "A tall tiered stone fountain surrounded by carved statues in a formal garden backed by rainforest",
        ar: "نافورة حجرية عالية متعددة الطبقات تحيط بها تماثيل منحوتة في حديقة منسّقة ومن خلفها غابة مطيرة",
      },
      caption: {
        en: "Tirta Gangga, the water palace built by the last raja of Karangasem in 1946.",
        ar: "تيرتا غانغا، قصر الماء الذي شيّده آخر راجا لكارانغاسِم عام 1946.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the rice terraces early", ar: "تمشَّ بين مدرّجات الأرز باكرًا" },
      body: {
        en: "Jatiluwih has marked trails through 600 hectares of subak fields and far fewer visitors than Tegallalang. Be there by seven, when the farmers are and the coaches are not.",
        ar: "في جاتيلويه مسارات مُعلَّمة عبر 600 هكتار من حقول «السوباك»، وزوار أقل بكثير من تيغالالانغ. كن هناك في السابعة، حين يكون الفلاحون قد وصلوا والحافلات لم تصل بعد.",
      },
    },
    {
      title: { en: "Join a purification at a water temple", ar: "شارك في طقس التطهّر بمعبد الماء" },
      body: {
        en: "At Tirta Empul, spring water pours from a row of carved spouts into a stone pool where Balinese come to bathe and pray. Go with a local guide, wear the sarong, and follow the order of the spouts.",
        ar: "في «تيرتا إمبول» ينسكب ماء الينبوع من صف من الميازيب المنحوتة إلى حوض حجري يقصده البالينيون للاغتسال والصلاة. اذهب برفقة مرشد محلي، والبس السارونغ، واتبع ترتيب الميازيب.",
      },
    },
    {
      title: { en: "Climb Mount Batur for sunrise", ar: "اصعد جبل باتور للشروق" },
      body: {
        en: "A two-hour ascent by torchlight to the crater rim at 1,717 metres, with the lake below and Agung and Lombok's Rinjani on the horizon. Steep in places, but within reach of most walkers.",
        ar: "صعود يستغرق ساعتين على ضوء المصابيح إلى حافة الفوهة على ارتفاع 1717 مترًا، والبحيرة في الأسفل، وأغونغ وجبل رينجاني في لومبوك على الأفق. شديد الانحدار في مواضع، لكنه في متناول معظم المشاة.",
      },
    },
    {
      title: { en: "Watch the day end at Uluwatu", ar: "شاهد نهاية النهار في أولواتو" },
      body: {
        en: "Walk the cliff path beside the temple an hour before sunset, then stay for the kecak, a chorus of seventy men chanting the Ramayana as the sky goes red. Mind the monkeys and your sunglasses.",
        ar: "امشِ على ممر الجرف بجوار المعبد قبل الغروب بساعة، ثم ابقَ لعرض «الكيتشاك»: جوقة من سبعين رجلًا ينشدون ملحمة الرامايانا والسماء تحمرّ. واحذر القردة على نظارتك الشمسية.",
      },
    },
    {
      title: { en: "Eat at a warung", ar: "كُل في «وارونغ»" },
      body: {
        en: "Family-run and often open to the street. Order nasi campur, rice with a little of everything, sate lilit of minced fish on lemongrass, and slow-cooked bebek betutu, with sambal matah on the side.",
        ar: "مطاعم عائلية صغيرة مفتوحة غالبًا على الشارع. اطلب «ناسي تشامبور»، أي أرز مع قليل من كل شيء، و«ساتيه ليليت» من السمك المفروم على أعواد عشب الليمون، وبطّ «بيبيك بيتوتو» المطهو على مهل، ومعها صلصة «سامبال ماتاه».",
      },
    },
  ],
  highlights: [
    {
      id: "tegallalang",
      name: { en: "Tegallalang Rice Terraces", ar: "مدرّجات الأرز في تيغالالانغ" },
      kind: "nature",
      description: {
        en: "A steep, palm-fringed valley of terraces twenty minutes north of Ubud.",
        ar: "وادٍ شديد الانحدار من المدرّجات تحفّه أشجار النخيل، على بعد عشرين دقيقة شمال أوبود.",
      },
      coords: { lat: -8.434, lng: 115.279 },
    },
    {
      id: "tirta-empul",
      name: { en: "Pura Tirta Empul", ar: "معبد تيرتا إمبول" },
      kind: "culture",
      description: {
        en: "A tenth-century spring temple at Tampaksiring, used daily for ritual bathing.",
        ar: "معبد ينبوع من القرن العاشر في تامباكسيرينغ، يُقصد كل يوم للاغتسال الطقسي.",
      },
      coords: { lat: -8.416, lng: 115.315 },
    },
    {
      id: "ulun-danu-bratan",
      name: { en: "Pura Ulun Danu Bratan", ar: "معبد أولون دانو براتان" },
      kind: "landmark",
      description: {
        en: "Tiered shrines to the lake goddess, seeming to float on Lake Bratan at 1,200 metres.",
        ar: "أضرحة متعددة الطبقات لإلهة البحيرة، تبدو كأنها تطفو على بحيرة براتان على ارتفاع 1200 متر.",
      },
      coords: { lat: -8.275, lng: 115.167 },
    },
    {
      id: "uluwatu-temple",
      name: { en: "Uluwatu Temple", ar: "معبد أولواتو" },
      kind: "viewpoint",
      description: {
        en: "A sea temple on a seventy-metre cliff at the island's south-western tip.",
        ar: "معبد بحري على جرف ارتفاعه سبعون مترًا في الطرف الجنوبي الغربي للجزيرة.",
      },
      coords: { lat: -8.829, lng: 115.085 },
    },
    {
      id: "jatiluwih",
      name: { en: "Jatiluwih", ar: "جاتيلويه" },
      kind: "nature",
      description: {
        en: "The broadest subak landscape on Bali, under the slopes of Mount Batukaru.",
        ar: "أوسع مشاهد «السوباك» في بالي، عند سفوح جبل باتوكارو.",
      },
      coords: { lat: -8.37, lng: 115.131 },
    },
    {
      id: "mount-batur",
      name: { en: "Mount Batur", ar: "جبل باتور" },
      kind: "nature",
      description: {
        en: "An active volcano inside a vast older caldera, with a crescent lake at its foot.",
        ar: "بركان نشط داخل فوهة قديمة شاسعة، وعند قدمه بحيرة على هيئة هلال.",
      },
      coords: { lat: -8.242, lng: 115.375 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Five days in the green heart", ar: "خمسة أيام في القلب الأخضر" },
      days: 5,
      summary: {
        en: "Ubud and the highlands: temples, terraces and one early start for a volcano.",
        ar: "أوبود والمرتفعات: معابد ومدرّجات واستيقاظ مبكر واحد من أجل بركان.",
      },
      outline: [
        {
          en: "Day 1 — Ubud: the Campuhan ridge walk, the market, a dance performance at the palace.",
          ar: "اليوم 1 — أوبود: مسار حافة تشامبوهان، فالسوق، ثم عرض راقص في القصر.",
        },
        {
          en: "Day 2 — Tegallalang at dawn, Tirta Empul and the rock shrines of Gunung Kawi.",
          ar: "اليوم 2 — تيغالالانغ عند الفجر، ثم تيرتا إمبول والأضرحة الصخرية في غونونغ كاوي.",
        },
        {
          en: "Day 3 — Sunrise climb of Mount Batur, hot springs by the lake, a slow afternoon.",
          ar: "اليوم 3 — صعود جبل باتور للشروق، فينابيع حارّة عند البحيرة، ثم ظهيرة هادئة.",
        },
        {
          en: "Day 4 — Jatiluwih's trails and the lake temple of Ulun Danu Bratan.",
          ar: "اليوم 4 — مسارات جاتيلويه ومعبد البحيرة أولون دانو براتان.",
        },
        {
          en: "Day 5 — A cooking class from market to table; evening massage and an early night.",
          ar: "اليوم 5 — درس طهي من السوق إلى المائدة؛ ثم جلسة تدليك مسائية ونوم مبكر.",
        },
      ],
    },
    {
      title: { en: "Nine days from the hills to the sea", ar: "تسعة أيام من التلال إلى البحر" },
      days: 9,
      summary: {
        en: "The highlands, the quiet east, then the cliffs and beaches of the Bukit peninsula.",
        ar: "المرتفعات، فالشرق الهادئ، ثم أجراف شبه جزيرة بوكيت وشواطئها.",
      },
      outline: [
        {
          en: "Days 1–2 — Ubud: ridge walks, galleries, Tegallalang and Tirta Empul.",
          ar: "اليومان 1–2 — أوبود: مسارات التلال والمعارض الفنية وتيغالالانغ وتيرتا إمبول.",
        },
        {
          en: "Day 3 — North to Jatiluwih and Lake Bratan; overnight in the cool of Munduk.",
          ar: "اليوم 3 — شمالًا إلى جاتيلويه وبحيرة براتان؛ والمبيت في برودة موندوك.",
        },
        {
          en: "Day 4 — Munduk's waterfalls and clove gardens, then east towards Batur.",
          ar: "اليوم 4 — شلالات موندوك وبساتين القرنفل، ثم شرقًا نحو باتور.",
        },
        {
          en: "Day 5 — Batur at sunrise; on to the rice valley of Sidemen under Mount Agung.",
          ar: "اليوم 5 — باتور عند الشروق؛ ثم إلى وادي الأرز في سيدِمِن تحت جبل أغونغ.",
        },
        {
          en: "Day 6 — Sidemen on foot, the water palace of Tirta Gangga, weaving villages.",
          ar: "اليوم 6 — سيدِمِن سيرًا، فقصر الماء في تيرتا غانغا، وقرى النسيج.",
        },
        {
          en: "Days 7–8 — The Bukit: beach mornings, Uluwatu's cliff temple and kecak at sunset.",
          ar: "اليومان 7–8 — بوكيت: صباحات على الشاطئ، ومعبد أولواتو على الجرف وعرض الكيتشاك عند الغروب.",
        },
        {
          en: "Day 9 — A last swim, grilled fish on the sand at Jimbaran, and the flight home.",
          ar: "اليوم 9 — سباحة أخيرة، وسمك مشوي على رمال جيمباران، ثم رحلة العودة.",
        },
      ],
    },
  ],
  language: { en: "Indonesian and Balinese", ar: "الإندونيسية والبالينية" },
  timezone: "Asia/Makassar",
  idealNights: 7,
};

export default bali;
