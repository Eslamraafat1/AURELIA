import type { Destination } from "@/lib/types";

const cappadocia: Destination = {
  slug: "cappadocia",
  name: { en: "Cappadocia", ar: "كابادوكيا" },
  countryCode: "TR",
  region: { en: "Nevşehir, Central Anatolia", ar: "نوشهير، وسط الأناضول" },
  continent: "asia",
  group: "desert",
  theme: "desert",
  climate: "temperate",
  styles: ["adventure", "romantic", "culture"],
  interests: ["nature", "culture", "architecture"],
  feelings: ["adventure", "stillness"],
  budgetTier: 2,
  adventureLevel: 2,
  featured: true,
  coords: { lat: 38.643, lng: 34.829 },
  tagline: {
    en: "A country carved out of ash",
    ar: "بلاد منحوتة من الرماد",
  },
  summary: {
    en: "Valleys of soft volcanic rock hollowed into churches, dovecotes and whole underground towns, seen at their best on foot at dusk or from a balloon at sunrise.",
    ar: "وديان من صخر بركاني ليّن حُفرت فيه كنائس وأبراج حمام ومدن كاملة تحت الأرض؛ تُرى على أجمل وجه سيرًا عند الغسق أو من منطاد ساعة الشروق.",
  },
  intro: [
    {
      en: "Millions of years ago the volcanoes Erciyes and Hasan buried the centre of Anatolia under ash. The ash set into tuff, a stone soft enough to cut with a hand tool, and wind and meltwater did the rest, leaving cones, pleated ridges and the capped pillars that Turks call peribacaları, fairy chimneys. People have been digging into them ever since. Hittites, early Christians, Byzantine monks and Ottoman farmers all carved their rooms here, and in Göreme and Uçhisar families still store lemons and potatoes in caves because the rock holds a steady, cellar-cool temperature all year.",
      ar: "قبل ملايين السنين دفن بركانا إرجييس وحسن قلبَ الأناضول تحت الرماد. تصلّب الرماد وصار «توفًا»، حجرًا من الليونة بحيث يُنحت بأداة يدوية، ثم أكملت الرياح ومياه الثلوج الذائبة العمل، فخلّفت مخاريط وحوافّ مطويّة وأعمدة ذات قبعات يسمّيها الأتراك «بيري باجالاري»، أي مداخن الجنيات. ومنذ ذلك الحين والناس يحفرون فيها. الحيثيون والمسيحيون الأوائل والرهبان البيزنطيون والفلاحون العثمانيون، كلهم نحتوا هنا غرفهم، وما زالت عائلات في غوريمِه وأوتشيسار تخزّن الليمون والبطاطا في الكهوف، لأن الصخر يحفظ برودة القبو ثابتةً طوال العام.",
    },
    {
      en: "The valleys are small and close together, and each has its own colour. Rose Valley and Red Valley glow pink at the end of the day; Pigeon Valley is white, pocked with dovecotes whose droppings once fertilised the vineyards; Love Valley is all pale columns. In the Göreme Open-Air Museum the rock churches keep tenth- and eleventh-century frescoes, and in the Dark Church, where almost no daylight enters, the blues are as fresh as wet paint.",
      ar: "الوديان صغيرة متقاربة، ولكل منها لونه. الوادي الوردي والوادي الأحمر يتوهجان في آخر النهار؛ ووادي الحمام أبيض تثقبه أبراج الحمام التي كان زرقها يسمّد الكروم؛ ووادي الحب صفوف من الأعمدة الشاحبة. وفي متحف غوريمِه المفتوح تحتفظ الكنائس الصخرية بجداريات من القرنين العاشر والحادي عشر، وفي «الكنيسة المظلمة» التي لا يكاد يدخلها ضوء النهار ما زال الأزرق طريًّا كأنه طلاء لم يجفّ.",
    },
    {
      en: "Then there is the dawn. On most calm mornings more than a hundred balloons lift off around Göreme, burners roaring in the half dark, and drift over the valleys as the sun clears the plateau. Flights depend entirely on the wind and are cancelled without apology, so give yourself at least three mornings. Afterwards: breakfast on a terrace, a pot of tea, and a long walk through the orchards while the day is still cool.",
      ar: "ثم يأتي الفجر. في معظم الصباحات الهادئة يرتفع أكثر من مئة منطاد حول غوريمِه، تزأر مواقدها في العتمة الأخيرة، وتنساب فوق الوديان فيما الشمس تعلو الهضبة. الرحلات رهن الرياح وحدها وتُلغى بلا اعتذار، فامنح نفسك ثلاثة صباحات على الأقل. وبعدها: فطور على شرفة، وإبريق شاي، ونزهة طويلة بين البساتين والنهار ما زال باردًا.",
    },
  ],
  bestSeasons: {
    en: "April – June · September – October",
    ar: "أبريل – يونيو · سبتمبر – أكتوبر",
  },
  bestMonths: [4, 5, 6, 9, 10],
  climateNote: {
    en: "A high steppe climate at around 1,100 metres: hot, dry summer days with cool nights, and cold winters when snow settles on the chimneys. Dawn is chilly in every season.",
    ar: "مناخ سهوب مرتفعة على علوّ يقارب 1100 متر: نهارات صيف حارّة جافة ولياليه باردة، وشتاء قارس يكسو فيه الثلج مداخن الجنيات. والفجر بارد في كل الفصول.",
  },
  climateData: [
    { month: 1, highC: 4, lowC: -4, rainMm: 45 },
    { month: 2, highC: 6, lowC: -3, rainMm: 40 },
    { month: 3, highC: 11, lowC: 0, rainMm: 45 },
    { month: 4, highC: 16, lowC: 5, rainMm: 55 },
    { month: 5, highC: 21, lowC: 9, rainMm: 55 },
    { month: 6, highC: 26, lowC: 12, rainMm: 35 },
    { month: 7, highC: 30, lowC: 15, rainMm: 10 },
    { month: 8, highC: 30, lowC: 15, rainMm: 8 },
    { month: 9, highC: 26, lowC: 11, rainMm: 15 },
    { month: 10, highC: 19, lowC: 6, rainMm: 35 },
    { month: 11, highC: 12, lowC: 2, rainMm: 35 },
    { month: 12, highC: 6, lowC: -2, rainMm: 50 },
  ],
  priceFrom: 200,
  priceTo: 560,
  cover: {
    src: "/images/destinations/cappadocia/cover.webp",
    alt: {
      en: "Hot air balloons drifting under a cloud-streaked dawn sky above pale rock pinnacles and a valley of young poplars",
      ar: "مناطيد تنساب تحت سماء فجر تخطّطها الغيوم، فوق صخور مدبّبة شاحبة ووادٍ تنتشر فيه أشجار الحَور الفتيّة",
    },
    caption: {
      en: "Just after sunrise: the balloons rise together and scatter with the first wind.",
      ar: "بُعيد الشروق: ترتفع المناطيد معًا ثم تتفرق مع أول نسمة.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/cappadocia/01.webp",
      alt: {
        en: "A tall rock outcrop riddled with carved rooms and windows rising above green slopes and pale stone cones",
        ar: "نتوء صخري شاهق تثقبه غرف ونوافذ منحوتة، يعلو منحدرات خضراء ومخاريط حجرية شاحبة",
      },
      caption: {
        en: "Uçhisar Castle, a natural citadel hollowed out floor by floor over the centuries.",
        ar: "قلعة أوتشيسار: حصن طبيعي جُوِّف طابقًا بعد طابق على مرّ القرون.",
      },
    },
    {
      src: "/images/destinations/cappadocia/02.webp",
      alt: {
        en: "A cluster of pointed tuff cones with carved openings standing in a spring meadow under a blue sky",
        ar: "مجموعة من مخاريط التوف المدبّبة ذات فتحات منحوتة، قائمة في مرج ربيعي تحت سماء زرقاء",
      },
      caption: {
        en: "Spring in the Göreme valley, when the orchards flower between the chimneys.",
        ar: "الربيع في وادي غوريمِه، حين تزهر البساتين بين مداخن الجنيات.",
      },
    },
    {
      src: "/images/destinations/cappadocia/03.webp",
      alt: {
        en: "Rock-cut domes and arches covered in deep blue Byzantine frescoes, with Christ Pantocrator in a central medallion",
        ar: "قباب وأقواس منحوتة في الصخر تكسوها جداريات بيزنطية بأزرق عميق، وفي وسطها صورة المسيح ضابط الكل داخل دائرة",
      },
      caption: {
        en: "Inside Karanlık Kilise, the Dark Church, where the lack of daylight kept the pigments alive.",
        ar: "داخل «قرانلق كيليسه»، الكنيسة المظلمة، حيث حفظ غيابُ الضوء الألوانَ حيّة.",
      },
    },
    {
      src: "/images/destinations/cappadocia/04.webp",
      alt: {
        en: "Tall red clay jars densely painted with rows of small stylised animals and geometric bands",
        ar: "جرار طويلة من الطين الأحمر مزدانة بصفوف متراصّة من حيوانات صغيرة مبسّطة وأشرطة هندسية",
      },
      caption: {
        en: "Avanos pottery in the old Anatolian manner, thrown from the red clay of the Kızılırmak.",
        ar: "فخار أفانوس على الطريقة الأناضولية القديمة، مشكَّل من الطين الأحمر لنهر قيزيل إرماق.",
      },
    },
    {
      src: "/images/destinations/cappadocia/05.webp",
      alt: {
        en: "Banded red and white cliffs under a snow-dusted plateau, with small walled plots and vineyards in the foreground",
        ar: "أجراف مخططة بالأحمر والأبيض تحت هضبة يعلوها بعض الثلج، وفي المقدمة قطع زراعية صغيرة وكروم",
      },
      caption: {
        en: "Late autumn below the Red Valley, the vines cut back and the first snow on the mesa.",
        ar: "أواخر الخريف عند سفح الوادي الأحمر: الكروم مقلَّمة وأول الثلج على الهضبة.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Fly at sunrise", ar: "حلّق عند الشروق" },
      body: {
        en: "An hour in a wicker basket, sometimes skimming the orchards, sometimes a thousand metres up. Book for your first morning so there are spare days if the wind says no.",
        ar: "ساعة في سلة من الخيزران، تلامس البساتين حينًا وتعلو ألف متر حينًا آخر. احجز لصباحك الأول، لتبقى لديك أيام احتياطية إن قالت الرياح «لا».",
      },
    },
    {
      title: { en: "Walk Rose and Red Valleys at dusk", ar: "امشِ في الواديين الوردي والأحمر عند الغسق" },
      body: {
        en: "A two- to three-hour loop from Çavuşin through apricot plots and rock chapels with painted ceilings. The Kızılçukur ridge is the place to be when the cliffs change colour.",
        ar: "حلقة تستغرق ساعتين إلى ثلاث انطلاقًا من تشاووشين، بين بساتين المشمش وكنائس صخرية صغيرة بأسقف مرسومة. وحافة «قيزيل تشوقور» هي المكان الأمثل حين تبدّل الأجراف ألوانها.",
      },
    },
    {
      title: { en: "Go underground at Derinkuyu", ar: "انزل تحت الأرض في ديرينكويو" },
      body: {
        en: "Eight levels open to visitors, with stables, wine presses, a chapel and rolling stone doors, built to shelter thousands during raids. Arrive at opening; the passages are narrow.",
        ar: "ثمانية طوابق مفتوحة للزوار، فيها إسطبلات ومعاصر نبيذ وكنيسة وأبواب حجرية دوّارة، بُنيت لتؤوي الآلاف أيام الغزوات. احضر لحظة الافتتاح؛ فالممرات ضيقة.",
      },
    },
    {
      title: { en: "Throw a pot in Avanos", ar: "شكّل آنية من الفخار في أفانوس" },
      body: {
        en: "The town sits on the Kızılırmak, the Red River, whose clay has fed its kick-wheels since Hittite times. Several family workshops will let you try, and laugh kindly at the result.",
        ar: "تقوم البلدة على نهر «قيزيل إرماق»، النهر الأحمر، الذي يغذّي طينُه دواليب الخزّافين منذ عهد الحيثيين. وفي ورش عائلية عديدة يتركونك تجرّب، ثم يضحكون بلطف من النتيجة.",
      },
    },
    {
      title: { en: "Eat from the clay pot", ar: "كُل من جرّة الفخار" },
      body: {
        en: "Testi kebabı is lamb and vegetables sealed in a jug and baked for hours, then cracked open at the table. Follow it with dried apricots and pekmez, the region's dark grape molasses.",
        ar: "«تستي كباب» لحم ضأن وخضار تُختم في جرّة وتُخبز ساعات، ثم تُكسر أمامك على المائدة. أتبِعها بالمشمش المجفف و«البكمز»، دبس العنب الداكن الذي تشتهر به المنطقة.",
      },
    },
  ],
  highlights: [
    {
      id: "goreme-open-air-museum",
      name: { en: "Göreme Open-Air Museum", ar: "متحف غوريمِه المفتوح" },
      kind: "culture",
      description: {
        en: "A monastic complex of rock-cut churches with Byzantine frescoes, a World Heritage site.",
        ar: "مجمّع رهباني من كنائس منحوتة في الصخر تزيّنها جداريات بيزنطية، مدرج على قائمة التراث العالمي.",
      },
      coords: { lat: 38.64, lng: 34.845 },
    },
    {
      id: "uchisar-castle",
      name: { en: "Uçhisar Castle", ar: "قلعة أوتشيسار" },
      kind: "viewpoint",
      description: {
        en: "A honeycombed rock citadel, the highest point in the region, with views to Mount Erciyes.",
        ar: "قلعة صخرية مثقّبة كقرص العسل، وهي أعلى نقطة في المنطقة، تطل حتى جبل إرجييس.",
      },
      coords: { lat: 38.63, lng: 34.806 },
    },
    {
      id: "pasabag",
      name: { en: "Paşabağ (Monks Valley)", ar: "باشاباغ (وادي الرهبان)" },
      kind: "nature",
      description: {
        en: "The region's most striking fairy chimneys, some with three caps and hermit cells inside.",
        ar: "أغرب مداخن الجنيات في المنطقة، بعضها بثلاث قبعات وفي جوفها صوامع نسّاك.",
      },
      coords: { lat: 38.676, lng: 34.855 },
    },
    {
      id: "derinkuyu",
      name: { en: "Derinkuyu Underground City", ar: "مدينة ديرينكويو تحت الأرض" },
      kind: "landmark",
      description: {
        en: "The deepest of Cappadocia's excavated underground cities, reaching some 85 metres down.",
        ar: "أعمق المدن المحفورة تحت الأرض في كابادوكيا، تنزل إلى نحو 85 مترًا.",
      },
      coords: { lat: 38.374, lng: 34.735 },
    },
    {
      id: "avanos",
      name: { en: "Avanos", ar: "أفانوس" },
      kind: "culture",
      description: {
        en: "A riverside pottery town working red clay from the banks of the Kızılırmak.",
        ar: "بلدة خزّافين على ضفة النهر، تشتغل بالطين الأحمر المجلوب من ضفاف قيزيل إرماق.",
      },
      coords: { lat: 38.715, lng: 34.846 },
    },
    {
      id: "ihlara-valley",
      name: { en: "Ihlara Valley", ar: "وادي إهلارا" },
      kind: "nature",
      description: {
        en: "A green, poplar-lined canyon cut by the Melendiz River, with painted chapels in its walls.",
        ar: "أخدود أخضر يحفّه شجر الحَور شقّه نهر ملنديز، وفي جدرانه كنائس صغيرة مرسومة.",
      },
      coords: { lat: 38.254, lng: 34.303 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Three days among the chimneys", ar: "ثلاثة أيام بين مداخن الجنيات" },
      days: 3,
      summary: {
        en: "The heart of the region from a base in Göreme or Uçhisar, with every dawn kept free for a flight.",
        ar: "قلب المنطقة انطلاقًا من غوريمِه أو أوتشيسار، مع إبقاء كل فجر متاحًا لرحلة المنطاد.",
      },
      outline: [
        {
          en: "Day 1 — Göreme Open-Air Museum in the morning, Rose and Red Valleys on foot at dusk.",
          ar: "اليوم 1 — متحف غوريمِه المفتوح صباحًا، والواديان الوردي والأحمر سيرًا عند الغسق.",
        },
        {
          en: "Day 2 — Balloon at sunrise, then Paşabağ, Zelve and a pottery workshop in Avanos.",
          ar: "اليوم 2 — المنطاد عند الشروق، ثم باشاباغ وزِلفِه وورشة فخار في أفانوس.",
        },
        {
          en: "Day 3 — Pigeon Valley walk from Göreme to Uçhisar Castle, a long terrace lunch.",
          ar: "اليوم 3 — وادي الحمام سيرًا من غوريمِه إلى قلعة أوتشيسار، ثم غداء طويل على شرفة.",
        },
      ],
    },
    {
      title: { en: "Five days, above and below ground", ar: "خمسة أيام فوق الأرض وتحتها" },
      days: 5,
      summary: {
        en: "Adds the underground cities and the Ihlara canyon to the classic valleys.",
        ar: "رحلة تضيف المدن الجوفية وأخدود إهلارا إلى الوديان الكلاسيكية.",
      },
      outline: [
        {
          en: "Day 1 — Arrive via Kayseri or Nevşehir; sunset from the ridge above Göreme.",
          ar: "اليوم 1 — الوصول عبر قيصري أو نوشهير؛ ثم الغروب من الحافة المطلة على غوريمِه.",
        },
        {
          en: "Day 2 — Balloon flight, Göreme Open-Air Museum, the Dark Church frescoes.",
          ar: "اليوم 2 — رحلة المنطاد، فمتحف غوريمِه المفتوح وجداريات الكنيسة المظلمة.",
        },
        {
          en: "Day 3 — South to Derinkuyu, then a riverside walk and lunch in the Ihlara Valley.",
          ar: "اليوم 3 — جنوبًا إلى ديرينكويو، ثم نزهة على ضفة النهر وغداء في وادي إهلارا.",
        },
        {
          en: "Day 4 — Paşabağ and Zelve, Avanos potters, evening hike through Love Valley.",
          ar: "اليوم 4 — باشاباغ وزِلفِه، فخزّافو أفانوس، ثم مسير مسائي في وادي الحب.",
        },
        {
          en: "Day 5 — Uçhisar Castle and Pigeon Valley, last tea among the vineyards.",
          ar: "اليوم 5 — قلعة أوتشيسار ووادي الحمام، وآخر كوب شاي بين الكروم.",
        },
      ],
    },
  ],
  language: { en: "Turkish", ar: "التركية" },
  timezone: "Europe/Istanbul",
  idealNights: 3,
};

export default cappadocia;
