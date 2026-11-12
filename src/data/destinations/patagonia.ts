import type { Destination } from "@/lib/types";

const patagonia: Destination = {
  slug: "patagonia",
  name: { en: "Patagonia", ar: "باتاغونيا" },
  countryCode: "AR",
  region: { en: "Los Glaciares, Santa Cruz Province", ar: "لوس غلاسياريس، مقاطعة سانتا كروز" },
  continent: "south-america",
  group: "wild",
  theme: "wild",
  climate: "alpine",
  styles: ["adventure", "slow"],
  interests: ["nature"],
  feelings: ["adventure", "nature", "stillness"],
  budgetTier: 2,
  adventureLevel: 3,
  featured: true,
  coords: { lat: -49.331, lng: -72.886 },
  tagline: { en: "Granite, ice and the wind between", ar: "غرانيت وجليد وبينهما الريح" },
  summary: {
    en: "At the far end of Argentina the steppe runs out against the Andes: the granite spires of Fitz Roy above El Chaltén, and the blue wall of the Perito Moreno Glacier breaking into Lago Argentino.",
    ar: "في أقصى جنوب الأرجنتين تنتهي السهوب عند جدار الأنديز: أبراج فيتز روي الغرانيتية فوق إل تشالتين، وجدار نهر بيريتو مورينو الجليدي الأزرق وهو يتكسّر في بحيرة أرخنتينو.",
  },
  intro: [
    {
      en: "The road to El Chaltén is ninety kilometres of straight tarmac across yellow steppe, with guanacos on the verge and a sky that takes up most of the windscreen. Then the cloud lifts off the horizon and there it is: Fitz Roy, a fang of pale granite 3,405 metres high with a court of lesser needles around it. The Tehuelche called it Chaltén, the smoking mountain, for the plume of cloud that streams from its summit on most days of the year.",
      ar: "الطريق إلى إل تشالتين تسعون كيلومتراً من الإسفلت المستقيم عبر سهوب صفراء، على حافتها قطعان الغوناق، وفوقها سماء تملأ معظم الزجاج الأمامي. ثم ينقشع الغيم عن الأفق فإذا به أمامك: فيتز روي، نابٌ من الغرانيت الشاحب بارتفاع 3405 أمتار تحفّ به إبر صخرية أصغر. سمّاه شعب التهويلتشي «تشالتين»، أي الجبل المدخّن، لعمود الغيم الذي ينساب من قمته في معظم أيام السنة.",
    },
    {
      en: "The village at its foot was only founded in 1985, and it still feels provisional: a few streets of tin roofs and bakeries, bent poplars, backpacks drying on fences. What it has is trails. They leave from the end of the main road and climb through forests of lenga beech to glacial lakes the colour of milk and jade. The walk to Laguna de los Tres is a long day with a brutal last hour; the reward is the whole east face of Fitz Roy, close enough to hear ice falling from it.",
      ar: "القرية عند سفحه لم تؤسَّس إلا عام 1985، وما زال فيها شيء من المؤقت: بضعة شوارع من سقوف الصفيح والمخابز، وأشجار حور أحنتها الريح، وحقائب ظهر تجفّ على الأسيجة. لكن عندها الدروب. تبدأ من نهاية الشارع الرئيسي وتصعد عبر غابات زان «اللينغا» إلى بحيرات جليدية بلون الحليب واليشم. المسير إلى لاغونا دي لوس تريس يوم طويل ساعته الأخيرة قاسية، وجائزته الوجه الشرقي لفيتز روي كاملاً، قريباً إلى حدّ أنك تسمع الجليد يتساقط عنه.",
    },
    {
      en: "Three hours south, near El Calafate, the scale changes from vertical to horizontal. The Perito Moreno Glacier comes down from the Southern Patagonian Ice Field in a front five kilometres wide and sixty metres high, pushing forward by as much as two metres a day. You stand on the walkways opposite and wait. There is a crack like a rifle shot, a tower of blue ice leans, and a few seconds later the sound of it hitting the lake arrives.",
      ar: "على مسافة ثلاث ساعات جنوباً، قرب إل كالافاتي، ينقلب المقياس من العمودي إلى الأفقي. نهر بيريتو مورينو الجليدي ينحدر من حقل الجليد الباتاغوني الجنوبي بجبهة عرضها خمسة كيلومترات وارتفاعها ستون متراً، ويزحف إلى الأمام بما يصل إلى مترين في اليوم. تقف على الممرات الخشبية قبالته وتنتظر. ثم فرقعة كطلقة بندقية، وبرج من الجليد الأزرق يميل، وبعد ثوانٍ يصلك دويّ ارتطامه بالبحيرة.",
    },
  ],
  bestSeasons: { en: "November – March", ar: "نوفمبر – مارس" },
  bestMonths: [11, 12, 1, 2, 3],
  climateNote: {
    en: "The southern summer brings up to seventeen hours of daylight and the mildest temperatures, along with the strongest westerly winds. Weather turns within the hour in any month, so pack for four seasons. April colours the beech forests red; many lodges close from May to September.",
    ar: "الصيف الجنوبي يجيء بنهار يطول حتى سبع عشرة ساعة وبألطف درجات الحرارة، ومعهما أشدّ الرياح الغربية. الطقس ينقلب في أقل من ساعة في أي شهر، فاحزم ثياب الفصول الأربعة. في أبريل تحمرّ غابات الزان، ويغلق كثير من النُّزل أبوابه من مايو إلى سبتمبر.",
  },
  climateData: [
    { month: 1, highC: 18, lowC: 7, rainMm: 50 },
    { month: 2, highC: 18, lowC: 6, rainMm: 45 },
    { month: 3, highC: 15, lowC: 5, rainMm: 60 },
    { month: 4, highC: 11, lowC: 2, rainMm: 70 },
    { month: 5, highC: 7, lowC: 0, rainMm: 80 },
    { month: 6, highC: 4, lowC: -3, rainMm: 75 },
    { month: 7, highC: 4, lowC: -3, rainMm: 70 },
    { month: 8, highC: 6, lowC: -2, rainMm: 65 },
    { month: 9, highC: 9, lowC: 0, rainMm: 55 },
    { month: 10, highC: 12, lowC: 2, rainMm: 50 },
    { month: 11, highC: 15, lowC: 4, rainMm: 45 },
    { month: 12, highC: 17, lowC: 6, rainMm: 50 },
  ],
  priceFrom: 240,
  priceTo: 640,
  cover: {
    src: "/images/destinations/patagonia/cover.webp",
    alt: {
      en: "The granite towers of Mount Fitz Roy glowing orange at sunrise above a dark forested ridge and a still lake",
      ar: "أبراج جبل فيتز روي الغرانيتية متوهجة بالبرتقالي عند الشروق فوق حافة مشجّرة قاتمة وبحيرة ساكنة",
    },
    caption: {
      en: "For a few minutes after dawn the Fitz Roy massif burns orange while the forest below is still in shadow.",
      ar: "دقائق قليلة بعد الفجر تشتعل فيها كتلة فيتز روي بالبرتقالي والغابة تحتها ما زالت في الظل.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/patagonia/01.webp",
      alt: {
        en: "The broad front of the Perito Moreno Glacier seen from above, with broken ice floating in the channel and the ice field stretching back to the mountains",
        ar: "الجبهة العريضة لنهر بيريتو مورينو الجليدي من الأعلى، وقطع الجليد تطفو في القناة، والحقل الجليدي يمتد خلفها حتى الجبال",
      },
      caption: {
        en: "Perito Moreno meets Lago Argentino in a wall of ice five kilometres wide.",
        ar: "بيريتو مورينو يلاقي بحيرة أرخنتينو بجدار من الجليد عرضه خمسة كيلومترات.",
      },
    },
    {
      src: "/images/destinations/patagonia/02.webp",
      alt: {
        en: "The low houses of El Chaltén in shadow beneath brown hills, with Fitz Roy and its neighbouring spires lit orange by the rising sun",
        ar: "بيوت إل تشالتين الواطئة في الظل عند أقدام تلال بنّية، وفيتز روي والأبراج المجاورة له مضاءة بالبرتقالي مع شروق الشمس",
      },
      caption: {
        en: "El Chaltén wakes under its mountain; the trailheads begin where the streets end.",
        ar: "إل تشالتين تستيقظ تحت جبلها، والدروب تبدأ حيث تنتهي الشوارع.",
      },
    },
    {
      src: "/images/destinations/patagonia/03.webp",
      alt: {
        en: "The turquoise water of Laguna de los Tres in a bowl of scree and glaciers below the spires of Fitz Roy under a clear blue sky",
        ar: "مياه لاغونا دي لوس تريس الفيروزية في حوض من الركام الصخري والأنهار الجليدية تحت أبراج فيتز روي وسماء زرقاء صافية",
      },
      caption: {
        en: "Laguna de los Tres, the end of the trail and the closest view of the east face.",
        ar: "لاغونا دي لوس تريس: نهاية الدرب وأقرب مشهد للوجه الشرقي.",
      },
    },
    {
      src: "/images/destinations/patagonia/04.webp",
      alt: {
        en: "A fox with a rust and grey coat standing among rounded stones near Laguna de los Tres",
        ar: "ثعلب بفراء يمتزج فيه الصدئي بالرمادي يقف بين حجارة مستديرة قرب لاغونا دي لوس تريس",
      },
      caption: {
        en: "A Patagonian fox on the moraine below Fitz Roy, unbothered by walkers.",
        ar: "ثعلب باتاغوني على الركام الجليدي تحت فيتز روي، لا يكترث للمارّة.",
      },
    },
    {
      src: "/images/destinations/patagonia/05.webp",
      alt: {
        en: "Cerro Torre and the snow-covered Cerro Adela reflected in Laguna Torre, with small icebergs drifting on the grey water",
        ar: "سيرّو تورّي وسيرّو أديلا المكسوّ بالثلج منعكسان على لاغونا تورّي، وجبال جليد صغيرة تطفو على الماء الرمادي",
      },
      caption: {
        en: "A rare windless morning at Laguna Torre, with the needle of Cerro Torre on the right.",
        ar: "صباح نادر بلا ريح في لاغونا تورّي، وإبرة سيرّو تورّي إلى اليمين.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk to Laguna de los Tres", ar: "امشِ إلى لاغونا دي لوس تريس" },
      body: {
        en: "The classic Fitz Roy trail: about twenty kilometres there and back, gentle through forest and river flats until the final kilometre, which climbs 400 metres up a moraine. Start before dawn to catch the granite turning red.",
        ar: "درب فيتز روي الكلاسيكي: نحو عشرين كيلومتراً ذهاباً وإياباً، ليّن بين الغابة وضفاف النهر حتى الكيلومتر الأخير الذي يصعد 400 متر على ركام جليدي. انطلق قبل الفجر لتدرك الغرانيت وهو يحمرّ.",
      },
    },
    {
      title: { en: "Watch Perito Moreno calve", ar: "شاهد بيريتو مورينو يتكسّر" },
      body: {
        en: "Give the walkways at least three hours and visit in the afternoon, when the sun has worked on the ice and the falls come more often. A boat along the south face shows how high the wall really is.",
        ar: "امنح الممرات ثلاث ساعات على الأقل، وزُرها بعد الظهر حين تكون الشمس قد فعلت فعلها في الجليد فتتوالى الانهيارات. ورحلة بالقارب بمحاذاة الواجهة الجنوبية تريك الارتفاع الحقيقي للجدار.",
      },
    },
    {
      title: { en: "Follow the valley to Laguna Torre", ar: "اتبع الوادي إلى لاغونا تورّي" },
      body: {
        en: "A flatter day than Fitz Roy, along the Río Fitz Roy to a grey lake scattered with small icebergs beneath the needle of Cerro Torre. The summit shows itself perhaps one day in three; go anyway.",
        ar: "يوم أقل وعورة من يوم فيتز روي، بمحاذاة نهر فيتز روي إلى بحيرة رمادية تتناثر فيها جبال جليد صغيرة عند قدم إبرة سيرّو تورّي. القمة لا تكشف عن نفسها إلا يوماً من كل ثلاثة تقريباً؛ اذهب على أي حال.",
      },
    },
    {
      title: { en: "Eat lamb from the cross", ar: "ذُق لحم الحمل المشوي على الصليب" },
      body: {
        en: "Patagonian lamb is splayed on an iron cross and roasted slowly beside an open wood fire for hours. Follow it with ice cream made from calafate, the local barberry; legend says whoever eats the berry comes back.",
        ar: "لحم الحمل الباتاغوني يُفرد على صليب من حديد ويُشوى ساعات على مهل بجوار نار حطب مكشوفة. وأتبِعه بمثلجات من ثمر الكالافاتي، البرباريس المحلي؛ تقول الحكاية إن من يأكل هذا التوت يعود.",
      },
    },
    {
      title: { en: "Ride out across the steppe", ar: "اخرج على صهوة جواد إلى السهوب" },
      body: {
        en: "Working estancias around El Calafate and Lago Viedma take guests out on horseback with their gauchos, among sheep, rheas and the occasional condor, and bring them home to mate and a stove.",
        ar: "المزارع العاملة حول إل كالافاتي وبحيرة فيدما تصحب ضيوفها على ظهور الخيل مع رعاتها «الغاوتشو»، بين الأغنام وطيور الريا ونسر كندور عابر، ثم تعيدهم إلى كوب من المتّة ودفء الموقد.",
      },
    },
  ],
  highlights: [
    {
      id: "fitz-roy",
      name: { en: "Mount Fitz Roy (Cerro Chaltén)", ar: "جبل فيتز روي (سيرّو تشالتين)" },
      kind: "nature",
      description: {
        en: "The 3,405-metre granite peak on the border with Chile that defines the skyline of the northern sector of Los Glaciares National Park.",
        ar: "قمة غرانيتية بارتفاع 3405 أمتار على الحدود مع تشيلي، ترسم أفق القطاع الشمالي من متنزه لوس غلاسياريس الوطني.",
      },
      coords: { lat: -49.271, lng: -73.043 },
    },
    {
      id: "laguna-de-los-tres",
      name: { en: "Laguna de los Tres", ar: "لاغونا دي لوس تريس" },
      kind: "viewpoint",
      description: {
        en: "A turquoise glacial tarn at about 1,170 metres, directly below the east face of Fitz Roy and the closest a walker can get to it.",
        ar: "بحيرة جليدية فيروزية على ارتفاع نحو 1170 متراً، تحت الوجه الشرقي لفيتز روي مباشرة، وهي أقرب نقطة يبلغها السائر على قدميه.",
      },
      coords: { lat: -49.279, lng: -72.987 },
    },
    {
      id: "laguna-torre",
      name: { en: "Laguna Torre", ar: "لاغونا تورّي" },
      kind: "nature",
      description: {
        en: "The meltwater lake of the Grande Glacier, with drifting ice and, on clear days, the 3,128-metre spire of Cerro Torre above it.",
        ar: "بحيرة تتغذى من ذوبان نهر غراندي الجليدي، يطفو فيها الجليد، وفي الأيام الصافية ترتفع فوقها إبرة سيرّو تورّي بعلوّ 3128 متراً.",
      },
      coords: { lat: -49.332, lng: -72.993 },
    },
    {
      id: "lago-del-desierto",
      name: { en: "Lago del Desierto", ar: "بحيرة ديل ديسييرتو" },
      kind: "nature",
      description: {
        en: "A long, forest-edged lake at the end of a gravel road north of El Chaltén, with hanging glaciers above it and a view of Fitz Roy's north side.",
        ar: "بحيرة مستطيلة تحفّها الغابات عند نهاية طريق حصوي شمال إل تشالتين، تعلوها أنهار جليدية معلّقة وتطل على الجانب الشمالي من فيتز روي.",
      },
      coords: { lat: -49.033, lng: -72.867 },
    },
    {
      id: "perito-moreno-glacier",
      name: { en: "Perito Moreno Glacier", ar: "نهر بيريتو مورينو الجليدي" },
      kind: "landmark",
      description: {
        en: "A 30-kilometre river of ice ending in Lago Argentino, viewed from a network of walkways on the Magallanes Peninsula.",
        ar: "نهر من الجليد بطول 30 كيلومتراً ينتهي في بحيرة أرخنتينو، ويُشاهَد من شبكة ممرات خشبية على شبه جزيرة ماغايانيس.",
      },
      coords: { lat: -50.469, lng: -73.03 },
    },
    {
      id: "el-calafate",
      name: { en: "El Calafate", ar: "إل كالافاتي" },
      kind: "culture",
      description: {
        en: "The lakeside gateway town to the southern glaciers, with its airport, parrillas and a lagoon of flamingos and black-necked swans on the shore of Lago Argentino.",
        ar: "البلدة المطلة على البحيرة وبوابة الأنهار الجليدية الجنوبية، فيها المطار ومطاعم الشواء وبحيرة صغيرة يرتادها الفلامنغو والبجع أسود العنق على ضفة أرخنتينو.",
      },
      coords: { lat: -50.338, lng: -72.265 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days under Fitz Roy", ar: "أربعة أيام تحت فيتز روي" },
      days: 4,
      summary: {
        en: "A concentrated trekking stay in El Chaltén with the two great day walks and a spare day for weather.",
        ar: "إقامة مكثّفة للمشي في إل تشالتين تجمع المسيرين الكبيرين ويوماً احتياطياً لتقلّب الطقس.",
      },
      outline: [
        {
          en: "Day 1 — Fly to El Calafate and drive Ruta 40 to El Chaltén; sunset from the Mirador de los Cóndores.",
          ar: "اليوم 1 — الطيران إلى إل كالافاتي ثم الطريق 40 بالسيارة إلى إل تشالتين، والغروب من مطلّ الكندور.",
        },
        {
          en: "Day 2 — Full-day trek to Laguna de los Tres by way of Laguna Capri.",
          ar: "اليوم 2 — مسير يوم كامل إلى لاغونا دي لوس تريس مروراً بلاغونا كابري.",
        },
        {
          en: "Day 3 — Laguna Torre and the Cerro Torre valley; craft beer and stew in the village.",
          ar: "اليوم 3 — لاغونا تورّي ووادي سيرّو تورّي، ثم يخنة دافئة في القرية.",
        },
        {
          en: "Day 4 — A short walk to the Chorrillo del Salto waterfall and the drive back to El Calafate.",
          ar: "اليوم 4 — نزهة قصيرة إلى شلال تشورّيّو ديل سالتو ثم العودة بالسيارة إلى إل كالافاتي.",
        },
      ],
    },
    {
      title: { en: "A week of ice and granite", ar: "أسبوع بين الجليد والغرانيت" },
      days: 7,
      summary: {
        en: "Both halves of Los Glaciares: the glaciers of Lago Argentino first, then the trails of the north.",
        ar: "شطرا لوس غلاسياريس معاً: أنهار بحيرة أرخنتينو الجليدية أولاً، ثم دروب الشمال.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in El Calafate; walk the lakeshore reserve at dusk.",
          ar: "اليوم 1 — الوصول إلى إل كالافاتي، ونزهة في محمية الضفة عند الغسق.",
        },
        {
          en: "Day 2 — Perito Moreno Glacier: the walkways and a boat beneath the ice wall.",
          ar: "اليوم 2 — نهر بيريتو مورينو الجليدي: الممرات الخشبية ثم قارب عند قدم الجدار.",
        },
        {
          en: "Day 3 — A day on an estancia: riding, shearing shed, lamb at the fire.",
          ar: "اليوم 3 — يوم في مزرعة: ركوب الخيل وحظيرة الجزّ ولحم الحمل عند النار.",
        },
        {
          en: "Day 4 — Drive north along Lago Viedma to El Chaltén.",
          ar: "اليوم 4 — الطريق شمالاً بمحاذاة بحيرة فيدما إلى إل تشالتين.",
        },
        {
          en: "Day 5 — Laguna de los Tres, starting in the dark for sunrise on Fitz Roy.",
          ar: "اليوم 5 — لاغونا دي لوس تريس، والانطلاق في العتمة لإدراك الشروق على فيتز روي.",
        },
        {
          en: "Day 6 — Laguna Torre, or Lago del Desierto if legs need a rest.",
          ar: "اليوم 6 — لاغونا تورّي، أو بحيرة ديل ديسييرتو إن احتاجت الساقان إلى راحة.",
        },
        {
          en: "Day 7 — Return to El Calafate for the flight out.",
          ar: "اليوم 7 — العودة إلى إل كالافاتي لرحلة المغادرة.",
        },
      ],
    },
  ],
  language: { en: "Spanish", ar: "الإسبانية" },
  timezone: "America/Argentina/Rio_Gallegos",
  idealNights: 6,
};

export default patagonia;
