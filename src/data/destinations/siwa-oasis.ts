import type { Destination } from "@/lib/types";

const siwaOasis: Destination = {
  slug: "siwa-oasis",
  name: { en: "Siwa Oasis", ar: "واحة سيوة" },
  countryCode: "EG",
  region: { en: "Western Desert, Matrouh", ar: "الصحراء الغربية، مطروح" },
  continent: "africa",
  group: "desert",
  theme: "desert",
  climate: "desert",
  styles: ["slow", "wellness", "culture"],
  interests: ["nature", "wellness", "culture"],
  feelings: ["stillness", "sun"],
  budgetTier: 1,
  adventureLevel: 2,
  featured: false,
  coords: { lat: 29.203, lng: 25.519 },
  tagline: {
    en: "Salt, palms and a very old silence",
    ar: "ملحٌ ونخيل وصمتٌ قديم",
  },
  summary: {
    en: "A depression of date palms, salt lakes and mud-brick ruins at the edge of the Great Sand Sea, where Siwi is still spoken and the evenings belong to tea and firelight.",
    ar: "منخفضٌ من النخيل والبحيرات المالحة وأطلال الطين على حافة بحر الرمال الأعظم، ما زالت السيوية لغة أهله، وما زالت أمسياته للشاي وضوء النار.",
  },
  intro: [
    {
      en: "The road from Marsa Matrouh runs south for three hundred kilometres with almost nothing on either side: gravel plain, a rest house, a line of pylons. Then the plateau breaks, the land drops below sea level, and a green lake of date palms opens under the windscreen. Siwa has always been reached this way, after a long emptiness. Alexander the Great crossed the same desert in 331 BC to put a question to the Oracle of Amun, and never told anyone the answer.",
      ar: "يمتد الطريق من مرسى مطروح جنوبًا ثلاثمئة كيلومتر لا يكاد يحفّ به شيء: سهلٌ من الحصى، واستراحة وحيدة، وصفٌّ من أعمدة الكهرباء. ثم تنكسر الهضبة فجأة، وتهبط الأرض إلى ما دون مستوى البحر، وتنفتح أمامك بحيرة خضراء من النخيل. هكذا كان الوصول إلى سيوة دائمًا: بعد فراغٍ طويل. قطع الإسكندر الأكبر هذه الصحراء نفسها عام 331 قبل الميلاد ليسأل وحي آمون سؤالًا، ثم لم يُخبر أحدًا بالجواب.",
    },
    {
      en: "What sets the oasis apart is that it stayed itself. Siwans speak Siwi, an Amazigh language closer to the Maghreb than to the Nile, and built for centuries in kershef, a mix of salt-lake mud and rock salt that hardens like stone and glows amber at dusk. The old fortress town of Shali, founded in 1203, slumped after three days of rain in 1926 and now stands above the market like a sandcastle the tide has reached. Around it are some three hundred thousand palms, olive groves, and more than two hundred springs, a few of them warm.",
      ar: "ما يميّز الواحة أنها بقيت على حالها. يتكلم أهلها السيوية، وهي لغة أمازيغية أقرب إلى المغرب منها إلى وادي النيل، وبنوا قرونًا بالكرشيف؛ خليطٍ من طين البحيرات المالحة وبلورات الملح يتصلّب كالحجر ويتوهّج بلون العنبر عند الغروب. أما شالي، البلدة الحصينة التي أُسست عام 1203، فقد تهاوت بعد ثلاثة أيام من المطر عام 1926، وتقف اليوم فوق السوق كقلعة رملٍ بلغها المدّ. وحولها نحو ثلاثمئة ألف نخلة، وبساتين زيتون، وأكثر من مئتي عين ماء، بعضها دافئ.",
    },
    {
      en: "Days here find a slow shape of their own. A bicycle through the gardens in the morning, a swim in a spring ringed with palms, a float in a salt pool so dense it holds you upright, then the dunes at the hour when the sand turns from white to rose. Nights are for dates, bitter-sweet Siwan tea brewed three times, and a sky with no competing light for a hundred kilometres.",
      ar: "تتّخذ الأيام هنا إيقاعها البطيء من تلقاء نفسها: جولة بالدراجة بين البساتين صباحًا، وسباحة في عينٍ تحيط بها النخيل، وطفوٌ في بركة ملحٍ يحملك ماؤها الكثيف حملًا، ثم الكثبان في الساعة التي يتحوّل فيها الرمل من الأبيض إلى الوردي. أما الليل فللتمر والشاي السيوي المرّ الحلو الذي يُغلى ثلاث مرات، ولسماءٍ لا ينازعها ضوءٌ على امتداد مئة كيلومتر.",
    },
  ],
  bestSeasons: { en: "October – April", ar: "أكتوبر – أبريل" },
  bestMonths: [10, 11, 12, 1, 2, 3, 4],
  climateNote: {
    en: "Winter days are bright and mild, but desert nights fall close to freezing, so pack a real jacket. From June to September the afternoons pass 38°C and the oasis sleeps through them.",
    ar: "نهار الشتاء مشمس معتدل، لكن ليل الصحراء يقترب من درجة التجمّد، فاحمل معطفًا حقيقيًا. ومن يونيو إلى سبتمبر تتجاوز حرارة الظهيرة 38 درجة، وتنام الواحة حتى تنكسر.",
  },
  climateData: [
    { month: 1, highC: 19, lowC: 5, rainMm: 2 },
    { month: 2, highC: 22, lowC: 7, rainMm: 1 },
    { month: 3, highC: 25, lowC: 10, rainMm: 1 },
    { month: 4, highC: 30, lowC: 14, rainMm: 1 },
    { month: 5, highC: 34, lowC: 18, rainMm: 1 },
    { month: 6, highC: 38, lowC: 20, rainMm: 0 },
    { month: 7, highC: 38, lowC: 22, rainMm: 0 },
    { month: 8, highC: 38, lowC: 21, rainMm: 0 },
    { month: 9, highC: 35, lowC: 19, rainMm: 0 },
    { month: 10, highC: 31, lowC: 15, rainMm: 0 },
    { month: 11, highC: 25, lowC: 10, rainMm: 2 },
    { month: 12, highC: 20, lowC: 6, rainMm: 1 },
  ],
  priceFrom: 180,
  priceTo: 340,
  cover: {
    src: "/images/destinations/siwa-oasis/cover.webp",
    alt: {
      en: "A sea of date palms stretching to flat-topped limestone hills under an orange sunset sky in Siwa",
      ar: "بحرٌ من النخيل يمتد حتى تلال جيرية مسطّحة القمم تحت سماء غروب برتقالية في سيوة",
    },
    caption: {
      en: "Three hundred thousand palms, and then the desert begins again.",
      ar: "ثلاثمئة ألف نخلة، ثم تبدأ الصحراء من جديد.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/siwa-oasis/01.webp",
      alt: {
        en: "The roofless mud-and-salt ruins of Shali fortress seen from above, with a rocky hill, the modern town, palm groves and a salt lake beyond",
        ar: "أطلال قلعة شالي من الطين والملح بلا أسقف كما تُرى من الأعلى، وخلفها تلّ صخري والبلدة الحديثة وبساتين النخيل وبحيرة مالحة",
      },
      caption: {
        en: "Shali from the top: a town built of salt, undone by rain.",
        ar: "شالي من أعلاها: بلدةٌ بُنيت من الملح وأذابها المطر.",
      },
    },
    {
      src: "/images/destinations/siwa-oasis/02.webp",
      alt: {
        en: "A turquoise salt pool with bare earthen banks under a wide, cloud-scattered desert sky, a lone figure at its edge",
        ar: "بركة ملحٍ فيروزية بضفافٍ ترابية عارية تحت سماء صحراوية واسعة تتناثر فيها الغيوم، وعلى حافتها شخصٌ وحيد",
      },
      caption: {
        en: "The salt pools east of town, where nobody has ever managed to sink.",
        ar: "برك الملح شرق البلدة، حيث لم ينجح أحدٌ قط في الغوص.",
      },
    },
    {
      src: "/images/destinations/siwa-oasis/03.webp",
      alt: {
        en: "Ruined mud-brick walls on the rock of Aghurmi, with palm groves and a pale salt lake in the distance",
        ar: "جدران طينية متهدّمة فوق صخرة أغورمي، وفي البعيد بساتين نخيل وبحيرة ملحية باهتة",
      },
      caption: {
        en: "Aghurmi, where the Oracle of Amun once answered kings.",
        ar: "أغورمي، حيث كان وحي آمون يجيب الملوك.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Climb Shali before sunset", ar: "اصعد شالي قبل الغروب" },
      body: {
        en: "Take the worn steps through the melted kershef houses to the top of the old fortress about forty minutes before dusk. The call to prayer rises from the market, donkey carts rattle home, and the palms go from green to black.",
        ar: "اصعد الدرجات البالية بين بيوت الكرشيف الذائبة إلى أعلى القلعة القديمة قبل المغيب بنحو أربعين دقيقة. يرتفع الأذان من السوق، وتعود عربات الحمير إلى بيوتها، ويتحوّل النخيل من الأخضر إلى السواد.",
      },
    },
    {
      title: { en: "Float in the salt pools", ar: "اطفُ في برك الملح" },
      body: {
        en: "The quarried pools along the salt lakes are a hard, improbable turquoise, and so saline you cannot sink. Go in the morning, keep the water out of your eyes, and rinse off afterwards in a freshwater spring.",
        ar: "البرك المحفورة على أطراف البحيرات المالحة فيروزية اللون على نحوٍ لا يُصدَّق، وماؤها من الملوحة بحيث يستحيل الغرق فيه. اذهب صباحًا، وأبعد الماء عن عينيك، ثم اغتسل بعدها في عينٍ عذبة.",
      },
    },
    {
      title: { en: "Cycle the palm gardens to Cleopatra's Spring", ar: "تجوّل بالدراجة بين البساتين حتى عين كليوباترا" },
      body: {
        en: "Rent a bicycle in the market square and follow the shaded lanes east past the Oracle temple to Ain Juba, a stone-rimmed pool where water rises clear from the bottom. The cafés beside it press dates into milkshakes.",
        ar: "استأجر دراجة من ساحة السوق واتبع الدروب الظليلة شرقًا، مرورًا بمعبد الوحي، حتى عين جوبا؛ حوضٌ دائري من الحجر يصعد الماء من قاعه صافيًا. وفي المقاهي المجاورة يُخفق التمر مع الحليب.",
      },
    },
    {
      title: { en: "Drive into the Great Sand Sea", ar: "توغّل في بحر الرمال الأعظم" },
      body: {
        en: "A 4x4 with a Siwan driver crosses the first dunes in half an hour. Stop at the hot and cold pools of Bir Wahed, look for fossil shells from the sea that once covered all of this, and take tea on a ridge as the light goes.",
        ar: "تعبر سيارة الدفع الرباعي مع سائقٍ سيوي أولى الكثبان في نصف ساعة. توقّف عند عيني بئر واحد الساخنة والباردة، وابحث عن أصدافٍ متحجّرة من البحر الذي غمر هذا كله يومًا، واشرب الشاي على حافة كثيب والضوء ينسحب.",
      },
    },
    {
      title: { en: "Eat what the oasis grows", ar: "كُل مما تُنبته الواحة" },
      body: {
        en: "Siwa's dates and olives are the best in Egypt. Order abu mardam, lamb or chicken sealed in a pot and buried for hours under hot sand, and finish with dates stuffed with almonds and tea scented with lemongrass.",
        ar: "تمر سيوة وزيتونها من أجود ما في مصر. اطلب «أبو مردم»، لحم ضأن أو دجاج يُحكم إغلاقه في قِدر ويُدفن ساعات تحت الرمل الساخن، واختم بتمرٍ محشوّ باللوز وشايٍ معطّر بحشيشة الليمون.",
      },
    },
  ],
  highlights: [
    {
      id: "shali-fortress",
      name: { en: "Shali Fortress", ar: "قلعة شالي" },
      kind: "landmark",
      description: {
        en: "The 13th-century walled town of kershef at the centre of Siwa, abandoned after the rains of 1926 and partly restored.",
        ar: "بلدة الكرشيف المسوّرة من القرن الثالث عشر في قلب سيوة، هُجرت بعد أمطار عام 1926 ورُمّم جزء منها.",
      },
      coords: { lat: 29.203, lng: 25.519 },
    },
    {
      id: "temple-of-the-oracle",
      name: { en: "Temple of the Oracle, Aghurmi", ar: "معبد الوحي، أغورمي" },
      kind: "culture",
      description: {
        en: "The 6th-century BC temple of Amun on a rock above the palms, visited by Alexander the Great in 331 BC.",
        ar: "معبد آمون من القرن السادس قبل الميلاد فوق صخرة تعلو النخيل، زاره الإسكندر الأكبر عام 331 قبل الميلاد.",
      },
      coords: { lat: 29.205, lng: 25.548 },
    },
    {
      id: "gebel-al-mawta",
      name: { en: "Gebel al-Mawta", ar: "جبل الموتى" },
      kind: "landmark",
      description: {
        en: "A conical hill honeycombed with rock-cut tombs; the tomb of Si-Amun keeps its painted ceiling of stars and vultures.",
        ar: "تلٌّ مخروطي تثقبه المقابر المنحوتة في الصخر؛ ومقبرة سي آمون ما زالت تحتفظ بسقفها المرسوم بالنجوم والنسور.",
      },
      coords: { lat: 29.212, lng: 25.523 },
    },
    {
      id: "cleopatras-spring",
      name: { en: "Cleopatra's Spring (Ain Juba)", ar: "عين كليوباترا (عين جوبا)" },
      kind: "nature",
      description: {
        en: "A deep, stone-walled natural pool among the gardens, fed from below and used by Siwans for centuries.",
        ar: "حوضٌ طبيعي عميق بجدارٍ حجري بين البساتين، يتغذّى من قاعه ويقصده أهل سيوة منذ قرون.",
      },
      coords: { lat: 29.196, lng: 25.553 },
    },
    {
      id: "fatnas-island",
      name: { en: "Fatnas Island", ar: "جزيرة فطناس" },
      kind: "viewpoint",
      description: {
        en: "A palm-covered spit on the edge of Birket Siwa with a spring and a simple café, the classic place for sunset over the salt lake.",
        ar: "لسانٌ تكسوه النخيل على حافة بركة سيوة، فيه عينٌ ومقهى بسيط، وهو الموضع المعهود لمشاهدة الغروب فوق البحيرة المالحة.",
      },
      coords: { lat: 29.195, lng: 25.482 },
    },
    {
      id: "gebel-dakrour",
      name: { en: "Gebel Dakrour", ar: "جبل الدكرور" },
      kind: "nature",
      description: {
        en: "The triple-peaked hill south-east of town, known for summer hot-sand baths and the October Siyaha festival of reconciliation.",
        ar: "الجبل ذو القمم الثلاث جنوب شرق البلدة، يُعرف بحمّامات الرمل الساخن صيفًا وبعيد السياحة، عيد الصلح، في أكتوبر.",
      },
      coords: { lat: 29.181, lng: 25.553 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days at oasis pace", ar: "أربعة أيام على إيقاع الواحة" },
      days: 4,
      summary: {
        en: "The essentials without hurry: the old town, the springs and salt, one long afternoon in the dunes.",
        ar: "الأساسيات بلا استعجال: البلدة القديمة، والعيون والملح، وعصرٌ طويل بين الكثبان.",
      },
      outline: [
        {
          en: "Arrive from Marsa Matrouh by afternoon; walk the market and climb Shali for sunset.",
          ar: "الوصول من مرسى مطروح عصرًا؛ جولة في السوق وصعود شالي عند الغروب.",
        },
        {
          en: "Cycle to Gebel al-Mawta, the Temple of the Oracle and Cleopatra's Spring; evening on Fatnas Island.",
          ar: "بالدراجة إلى جبل الموتى ومعبد الوحي وعين كليوباترا؛ والمساء في جزيرة فطناس.",
        },
        {
          en: "Morning in the salt pools, a slow lunch in the gardens, then the Great Sand Sea and Bir Wahed until dark.",
          ar: "صباحٌ في برك الملح، وغداء متمهّل في البساتين، ثم بحر الرمال الأعظم وبئر واحد حتى العتمة.",
        },
        {
          en: "Dawn from Gebel Dakrour, dates and olive oil from the market, and the road north.",
          ar: "الفجر من جبل الدكرور، وتمر وزيت زيتون من السوق، ثم طريق الشمال.",
        },
      ],
    },
    {
      title: { en: "A week at the edge of the sand sea", ar: "أسبوع على حافة بحر الرمال" },
      days: 7,
      summary: {
        en: "Long enough to stop counting days: a night under canvas in the dunes and time left over for doing nothing.",
        ar: "مدةٌ تكفي لتنسى عدّ الأيام: ليلة تحت الخيام بين الكثبان، ووقت فائض لفعل لا شيء.",
      },
      outline: [
        {
          en: "Break the drive from Cairo on the coast at Marsa Matrouh.",
          ar: "استراحة على الساحل في مرسى مطروح لتقسيم الطريق من القاهرة.",
        },
        {
          en: "Arrive in Siwa; Shali at dusk and dinner by lantern light.",
          ar: "الوصول إلى سيوة؛ شالي عند الغسق وعشاء على ضوء الفوانيس.",
        },
        {
          en: "The ancient oasis: Gebel al-Mawta, Aghurmi and the ruined temple of Umm Ubayda.",
          ar: "الواحة القديمة: جبل الموتى وأغورمي وأطلال معبد أم عبيدة.",
        },
        {
          en: "Springs day by bicycle, ending in the warm water of Cleopatra's Spring.",
          ar: "يوم العيون بالدراجة، ينتهي في ماء عين كليوباترا الدافئ.",
        },
        {
          en: "Salt pools in the morning; afternoon with a Siwan family learning to cook abu mardam.",
          ar: "برك الملح صباحًا؛ وعصرٌ مع أسرة سيوية لتعلّم طهي «أبو مردم».",
        },
        {
          en: "Into the Great Sand Sea by 4x4; camp in the dunes under a full sky.",
          ar: "إلى بحر الرمال الأعظم بسيارة الدفع الرباعي؛ ومبيت بين الكثبان تحت سماء مكتملة النجوم.",
        },
        {
          en: "Sunrise on the ridge, a last tea on Fatnas, and departure.",
          ar: "شروق الشمس على حافة الكثيب، وآخر كوب شاي في فطناس، ثم الرحيل.",
        },
      ],
    },
  ],
  language: { en: "Arabic and Siwi (Amazigh)", ar: "العربية والسيوية (الأمازيغية)" },
  timezone: "Africa/Cairo",
  idealNights: 4,
};

export default siwaOasis;
