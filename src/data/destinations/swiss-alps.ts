import type { Destination } from "@/lib/types";

const swissAlps: Destination = {
  slug: "swiss-alps",
  name: { en: "Swiss Alps", ar: "جبال الألب السويسرية" },
  countryCode: "CH",
  region: { en: "Bernese Oberland, Canton of Bern", ar: "برنر أوبرلاند، كانتون برن" },
  continent: "europe",
  group: "wild",
  theme: "wild",
  climate: "alpine",
  styles: ["adventure", "family", "wellness", "luxury"],
  interests: ["nature", "wellness"],
  feelings: ["nature", "adventure", "stillness"],
  budgetTier: 3,
  adventureLevel: 2,
  featured: true,
  coords: { lat: 46.593, lng: 7.908 },
  tagline: { en: "Where the valleys ring with water", ar: "حيث تضجّ الوديان بصوت الماء" },
  summary: {
    en: "The Bernese Oberland is the Alps at full scale: a cliff-walled valley of 72 waterfalls, car-free villages on high terraces, and the Eiger, Mönch and Jungfrau standing over all of it.",
    ar: "برنر أوبرلاند هي الألب بكامل هيبتها: وادٍ تحفّه الجروف وتنحدر فيه 72 شلالاً، وقرى بلا سيارات على شرفات عالية، وفوق الجميع قمم آيغر ومونش ويونغفراو.",
  },
  intro: [
    {
      en: "You hear Lauterbrunnen before you understand it. The valley is a trench half a kilometre deep, cut by ice and left with vertical limestone walls, and from those walls water falls everywhere: in threads, in veils, in the single 297-metre drop of the Staubbach that turns to mist before it reaches the meadow. Under it all runs the sound of cowbells, steady as a clock.",
      ar: "تسمع لاوتربرونن قبل أن تستوعبها. الوادي خندق بعمق نصف كيلومتر شقّه الجليد وترك له جدراناً كلسية قائمة، ومن تلك الجدران يتساقط الماء في كل مكان: خيوطاً وستائر، وفي سقطة شتاوباخ الواحدة التي تهوي 297 متراً فتصير رذاذاً قبل أن تبلغ المرج. ومن تحت ذلك كله يسري رنين أجراس الأبقار، منتظماً كدقات الساعة.",
    },
    {
      en: "Above the cliffs the world opens. Mürren and Wengen sit on sunny shelves reached only by cable car and rack railway, their lanes free of traffic, their balconies stacked with firewood and geraniums. Higher still the pastures give way to scree, then to ice, and the north face of the Eiger rises 1,800 metres in one dark sweep. A railway bored through that mountain more than a century ago still carries passengers to the Jungfraujoch, 3,454 metres up, where the Aletsch Glacier begins its long descent south.",
      ar: "فوق الجروف ينفتح العالم. مورن وفينغن تستقران على شرفتين مشمستين لا يُوصل إليهما إلا بالتلفريك والقطار المسنَّن؛ أزقتهما خالية من السيارات، وشرفات بيوتهما مرصوصة بالحطب وأصص الجيرانيوم. وأعلى من ذلك تنتهي المراعي إلى ركام صخري ثم إلى جليد، ويرتفع الوجه الشمالي لآيغر 1800 متر في اندفاعة قاتمة واحدة. وما زال قطارٌ حُفر له نفق في جوف ذلك الجبل قبل أكثر من قرن يحمل الركاب إلى يونغفراويوخ على ارتفاع 3454 متراً، حيث يبدأ نهر أليتش الجليدي انحداره الطويل نحو الجنوب.",
    },
    {
      en: "What makes the Oberland so easy to love is how gently it lets you into high country. Trains meet cable cars to the minute, paths are signed in walking hours rather than kilometres, and a mountain inn with a pot of fondue is rarely more than a ridge away. You can spend a morning on a glacier and be back in the valley for a swim in a cold green lake before dinner.",
      ar: "ما يجعل الأوبرلاند قريبة إلى القلب هو رفقها بمن يقصد المرتفعات. القطارات تلاقي عربات التلفريك بالدقيقة، واللافتات تقيس الدروب بساعات المشي لا بالكيلومترات، وقلّما يبعد عنك نُزل جبلي وقِدر من الفوندو أكثر من حافة تلّ. يمكنك أن تمضي الصباح على نهر جليدي ثم تعود إلى الوادي لتسبح في بحيرة خضراء باردة قبل العشاء.",
    },
  ],
  bestSeasons: { en: "June – September · January – March", ar: "يونيو – سبتمبر · يناير – مارس" },
  bestMonths: [1, 2, 3, 6, 7, 8, 9],
  climateNote: {
    en: "Figures are for the valley floor at about 800 metres; expect roughly 6°C less for every 1,000 metres you climb. Summer afternoons often build to a thunderstorm, September brings the steadiest skies, and snow lies in the villages from December to March.",
    ar: "الأرقام لقاع الوادي على ارتفاع نحو 800 متر، وتنخفض الحرارة قرابة 6 درجات مع كل 1000 متر صعوداً. تنتهي أمسيات الصيف كثيراً بعاصفة رعدية، وسبتمبر أكثر الشهور استقراراً، ويكسو الثلج القرى من ديسمبر إلى مارس.",
  },
  climateData: [
    { month: 1, highC: 2, lowC: -5, rainMm: 90 },
    { month: 2, highC: 4, lowC: -4, rainMm: 85 },
    { month: 3, highC: 8, lowC: -1, rainMm: 95 },
    { month: 4, highC: 12, lowC: 2, rainMm: 100 },
    { month: 5, highC: 17, lowC: 6, rainMm: 135 },
    { month: 6, highC: 20, lowC: 9, rainMm: 155 },
    { month: 7, highC: 22, lowC: 11, rainMm: 160 },
    { month: 8, highC: 22, lowC: 11, rainMm: 160 },
    { month: 9, highC: 18, lowC: 8, rainMm: 115 },
    { month: 10, highC: 13, lowC: 4, rainMm: 95 },
    { month: 11, highC: 7, lowC: 0, rainMm: 100 },
    { month: 12, highC: 3, lowC: -4, rainMm: 95 },
  ],
  priceFrom: 380,
  priceTo: 850,
  cover: {
    src: "/images/destinations/swiss-alps/cover.webp",
    alt: {
      en: "The Schreckhorn and neighbouring snow peaks reflected in the still water of the Bachalpsee, with white cotton grass in the foreground",
      ar: "قمة شريكهورن والقمم الثلجية المجاورة منعكسة على مياه بحيرة باخ ألب الساكنة، وفي المقدمة عشب القطن الأبيض",
    },
    caption: {
      en: "First light on the Schreckhorn, seen across the Bachalpsee above Grindelwald.",
      ar: "أول الضوء على شريكهورن كما يُرى من ضفة بحيرة باخ ألب فوق غريندلفالد.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/swiss-alps/01.webp",
      alt: {
        en: "Aerial view of Mürren, a cluster of timber chalets on a green terrace at the edge of a cliff, with snow-covered peaks behind",
        ar: "منظر جوي لقرية مورن: بيوت خشبية متجمعة على شرفة خضراء عند حافة جرف، ومن خلفها قمم يكسوها الثلج",
      },
      caption: {
        en: "Mürren keeps to its ledge, 800 metres above the valley floor and out of reach of any road.",
        ar: "مورن ملازمة لشرفتها، على علوّ 800 متر فوق قاع الوادي وبعيداً عن أي طريق للسيارات.",
      },
    },
    {
      src: "/images/destinations/swiss-alps/02.webp",
      alt: {
        en: "The Eiger, Mönch and Jungfrau rising above green summer pastures, seen from Kleine Scheidegg under broken cloud",
        ar: "قمم آيغر ومونش ويونغفراو ترتفع فوق مراعٍ صيفية خضراء، كما تُرى من كلاينه شايدغ تحت غيوم متفرقة",
      },
      caption: {
        en: "The three great summits of the Oberland from the pass at Kleine Scheidegg, the Eiger's north face in shadow on the left.",
        ar: "قمم الأوبرلاند الثلاث الكبرى من ممر كلاينه شايدغ، والوجه الشمالي لآيغر غارق في الظل إلى اليسار.",
      },
    },
    {
      src: "/images/destinations/swiss-alps/03.webp",
      alt: {
        en: "The turquoise Oeschinensee seen from above at sunset, ringed by limestone cliffs and glaciated peaks",
        ar: "بحيرة أوشينن الفيروزية من الأعلى ساعة الغروب، تحيط بها جروف كلسية وقمم جليدية",
      },
      caption: {
        en: "Evening over the Oeschinensee, fed by the glaciers of the Blüemlisalp above Kandersteg.",
        ar: "المساء على بحيرة أوشينن التي تغذيها أنهار بلوملِسالب الجليدية فوق كاندرشتيغ.",
      },
    },
    {
      src: "/images/destinations/swiss-alps/04.webp",
      alt: {
        en: "A red and yellow Jungfrau Railway train at Kleine Scheidegg station with the Eiger north face behind it",
        ar: "قطار سكة حديد يونغفراو بلونيه الأحمر والأصفر في محطة كلاينه شايدغ، ومن خلفه الوجه الشمالي لآيغر",
      },
      caption: {
        en: "The Jungfrau Railway waits at Kleine Scheidegg before its climb through the Eiger to 3,454 metres.",
        ar: "قطار يونغفراو ينتظر في كلاينه شايدغ قبل أن يصعد عبر جوف آيغر إلى ارتفاع 3454 متراً.",
      },
    },
    {
      src: "/images/destinations/swiss-alps/05.webp",
      alt: {
        en: "The U-shaped Lauterbrunnen valley seen from the cliffs near Mürren, with sheer rock walls and a green valley floor",
        ar: "وادي لاوتربرونن بمقطعه الجليدي العريض كما يُرى من الجروف قرب مورن، بجدرانه الصخرية القائمة وقاعه الأخضر",
      },
      caption: {
        en: "Looking down into the Lauterbrunnen valley, a trough carved by ice and still walled in vertical limestone.",
        ar: "نظرة إلى وادي لاوتربرونن من علٍ: حوض نحته الجليد وما زالت تحفّه جدران كلسية قائمة.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Ride the railway to the Jungfraujoch", ar: "اركب القطار إلى يونغفراويوخ" },
      body: {
        en: "Europe's highest railway station sits on a saddle of ice at 3,454 metres. Take the first train from Kleine Scheidegg, step out onto the snow plateau, and look south down the Aletsch, the longest glacier in the Alps.",
        ar: "أعلى محطة قطار في أوروبا تقوم على سرج من الجليد بارتفاع 3454 متراً. استقلّ أول قطار من كلاينه شايدغ، واخرج إلى الهضبة الثلجية، وانظر جنوباً على امتداد أليتش، أطول نهر جليدي في الألب.",
      },
    },
    {
      title: { en: "Walk the Panorama Trail from Männlichen", ar: "امشِ درب البانوراما من مانلِشن" },
      body: {
        en: "An easy ninety-minute path contours from the Männlichen cable-car station to Kleine Scheidegg with the Eiger, Mönch and Jungfrau filling the view the whole way. Suitable for children and anyone in sturdy shoes.",
        ar: "درب سهل يستغرق ساعة ونصفاً ويمضي أفقياً من محطة تلفريك مانلِشن إلى كلاينه شايدغ، وآيغر ومونش ويونغفراو تملأ المشهد طوال الطريق. يناسب الأطفال وكل من ينتعل حذاءً متيناً.",
      },
    },
    {
      title: { en: "Stand behind the waterfalls", ar: "قف خلف الشلالات" },
      body: {
        en: "A stairway cut into the cliff leads up behind the Staubbach's falling curtain. Further up the valley, the Trümmelbach Falls roar inside the mountain itself, ten glacier-fed cascades reached by a tunnel lift.",
        ar: "درج منحوت في الجرف يصعد بك إلى ما وراء ستارة شتاوباخ المتساقطة. وأبعد في الوادي تهدر شلالات تروملباخ في جوف الجبل نفسه: عشرة شلالات يغذيها الجليد ويُوصل إليها بمصعد داخل نفق.",
      },
    },
    {
      title: { en: "Hike to the Bachalpsee", ar: "تنزّه إلى بحيرة باخ ألب" },
      body: {
        en: "From the top of the First gondola above Grindelwald it is an hour on a broad path to a pair of lakes that mirror the Schreckhorn. Go early, before the breeze breaks the reflection.",
        ar: "من محطة تلفريك فيرست العليا فوق غريندلفالد ساعة واحدة على درب عريض إلى بحيرتين تعكسان قمة شريكهورن. اذهب باكراً قبل أن يكسر النسيم صفحة الماء.",
      },
    },
    {
      title: { en: "Eat what the alp makes", ar: "ذُق ما تصنعه المراعي" },
      body: {
        en: "Summer cheese is still made in copper vats on the high pastures. Order Älplermagronen, the herdsman's dish of macaroni, potato, cream and cheese with apple sauce, on a terrace in Mürren as the Jungfrau turns pink.",
        ar: "ما زال جبن الصيف يُصنع في قدور نحاسية على المراعي العالية. اطلب «ألبلرماغرونن»، طبق الرعاة من المعكرونة والبطاطا والقشدة والجبن مع هريس التفاح، على شرفة في مورن فيما تتورّد يونغفراو عند المغيب.",
      },
    },
  ],
  highlights: [
    {
      id: "jungfraujoch",
      name: { en: "Jungfraujoch", ar: "يونغفراويوخ" },
      kind: "viewpoint",
      description: {
        en: "The saddle between the Mönch and the Jungfrau, reached by a rack railway opened in 1912, with an observatory terrace above the Aletsch Glacier.",
        ar: "السرج الجبلي بين مونش ويونغفراو، يُوصل إليه بقطار مسنَّن افتُتح عام 1912، وفيه شرفة مرصد تطل على نهر أليتش الجليدي.",
      },
      coords: { lat: 46.547, lng: 7.985 },
    },
    {
      id: "staubbach-falls",
      name: { en: "Staubbach Falls", ar: "شلال شتاوباخ" },
      kind: "nature",
      description: {
        en: "A 297-metre free-falling waterfall at the edge of Lauterbrunnen village, the sight that moved Goethe to write a poem here in 1779.",
        ar: "شلال يهوي 297 متراً سقوطاً حراً عند طرف قرية لاوتربرونن، وهو المشهد الذي ألهم غوته قصيدة كتبها هنا عام 1779.",
      },
      coords: { lat: 46.59, lng: 7.905 },
    },
    {
      id: "kleine-scheidegg",
      name: { en: "Kleine Scheidegg", ar: "كلاينه شايدغ" },
      kind: "viewpoint",
      description: {
        en: "The 2,061-metre pass between Wengen and Grindelwald, directly below the Eiger north face and the junction of three mountain railways.",
        ar: "ممر جبلي بارتفاع 2061 متراً بين فينغن وغريندلفالد، تحت الوجه الشمالي لآيغر مباشرة، وعنده تلتقي ثلاثة خطوط حديدية جبلية.",
      },
      coords: { lat: 46.585, lng: 7.961 },
    },
    {
      id: "murren",
      name: { en: "Mürren", ar: "مورن" },
      kind: "landmark",
      description: {
        en: "A car-free village of weathered timber chalets on a terrace at 1,638 metres, facing the Eiger, Mönch and Jungfrau across the valley.",
        ar: "قرية خالية من السيارات، بيوتها من خشب عتّقته السنون، على شرفة بارتفاع 1638 متراً تقابل آيغر ومونش ويونغفراو عبر الوادي.",
      },
      coords: { lat: 46.559, lng: 7.892 },
    },
    {
      id: "bachalpsee",
      name: { en: "Bachalpsee", ar: "بحيرة باخ ألب" },
      kind: "nature",
      description: {
        en: "Twin alpine lakes at 2,265 metres above Grindelwald, known for the reflection of the Schreckhorn on windless mornings.",
        ar: "بحيرتان جبليتان على ارتفاع 2265 متراً فوق غريندلفالد، تشتهران بانعكاس قمة شريكهورن على مائهما في الصباحات الساكنة.",
      },
      coords: { lat: 46.669, lng: 8.023 },
    },
    {
      id: "oeschinensee",
      name: { en: "Oeschinensee", ar: "بحيرة أوشينن" },
      kind: "nature",
      description: {
        en: "A glacier-fed lake in a cirque of cliffs above Kandersteg, with rowing boats for hire in summer and a clifftop trail along its northern rim.",
        ar: "بحيرة يغذيها الجليد في مدرّج من الجروف فوق كاندرشتيغ، تؤجَّر فيها قوارب التجديف صيفاً ويمضي على حافتها الشمالية درب معلّق.",
      },
      coords: { lat: 46.498, lng: 7.727 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days beneath the Eiger", ar: "أربعة أيام في ظل آيغر" },
      days: 4,
      summary: {
        en: "The classic Oberland circuit by train, cable car and easy trail, based in the Lauterbrunnen valley.",
        ar: "جولة الأوبرلاند الكلاسيكية بالقطار والتلفريك ودروب المشي السهلة، انطلاقاً من وادي لاوتربرونن.",
      },
      outline: [
        {
          en: "Day 1 — Arrive in Lauterbrunnen; walk the valley floor to the Staubbach and Trümmelbach Falls.",
          ar: "اليوم 1 — الوصول إلى لاوتربرونن، ثم المشي في قاع الوادي إلى شلالات شتاوباخ وتروملباخ.",
        },
        {
          en: "Day 2 — Early train to the Jungfraujoch; walk down from Eigergletscher to Kleine Scheidegg for lunch.",
          ar: "اليوم 2 — قطار الصباح الباكر إلى يونغفراويوخ، ثم النزول سيراً من آيغرغلتشر إلى كلاينه شايدغ للغداء.",
        },
        {
          en: "Day 3 — Cable car to Männlichen, the Panorama Trail, and the cogwheel train down through Wengen.",
          ar: "اليوم 3 — التلفريك إلى مانلِشن، فدرب البانوراما، ثم القطار المسنَّن نزولاً عبر فينغن.",
        },
        {
          en: "Day 4 — Up to Mürren for a last walk along the terrace to Gimmelwald before departure.",
          ar: "اليوم 4 — الصعود إلى مورن ونزهة أخيرة على الشرفة حتى غيملفالد قبل المغادرة.",
        },
      ],
    },
    {
      title: { en: "A week of high lakes and high passes", ar: "أسبوع بين البحيرات والممرات العالية" },
      days: 7,
      summary: {
        en: "A fuller week that adds Grindelwald's lakes, a day in Kandersteg and time to do nothing on a balcony.",
        ar: "أسبوع أوفى يضيف بحيرات غريندلفالد ويوماً في كاندرشتيغ ووقتاً للجلوس على الشرفة بلا مشاغل.",
      },
      outline: [
        {
          en: "Day 1 — Arrive via Interlaken and settle into the Lauterbrunnen valley.",
          ar: "اليوم 1 — الوصول عبر إنترلاكن والاستقرار في وادي لاوتربرونن.",
        },
        {
          en: "Day 2 — Staubbach and Trümmelbach Falls; afternoon in car-free Wengen.",
          ar: "اليوم 2 — شلالات شتاوباخ وتروملباخ، وبعد الظهر في فينغن الخالية من السيارات.",
        },
        {
          en: "Day 3 — The Jungfraujoch at first light and the Eiger Trail below the north face.",
          ar: "اليوم 3 — يونغفراويوخ مع أول الضوء، ثم درب آيغر عند أسفل الوجه الشمالي.",
        },
        {
          en: "Day 4 — Grindelwald and the First gondola; hike to the Bachalpsee.",
          ar: "اليوم 4 — غريندلفالد وتلفريك فيرست، ثم المسير إلى بحيرة باخ ألب.",
        },
        {
          en: "Day 5 — Mürren and the Schilthorn summit; walk down through Gimmelwald.",
          ar: "اليوم 5 — مورن وقمة شيلتهورن، ثم النزول سيراً عبر غيملفالد.",
        },
        {
          en: "Day 6 — Day trip to Kandersteg and the Oeschinensee; row, swim, or walk the clifftop path.",
          ar: "اليوم 6 — رحلة يوم إلى كاندرشتيغ وبحيرة أوشينن: تجديف أو سباحة أو مشي على الدرب المعلّق.",
        },
        {
          en: "Day 7 — A slow morning, a last plate of rösti, and the train out.",
          ar: "اليوم 7 — صباح على مهل، وطبق أخير من الروشتي، ثم قطار العودة.",
        },
      ],
    },
  ],
  language: { en: "German (Swiss German)", ar: "الألمانية (السويسرية)" },
  timezone: "Europe/Zurich",
  idealNights: 5,
};

export default swissAlps;
