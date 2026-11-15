import type { Destination } from "@/lib/types";

const marrakech: Destination = {
  slug: "marrakech",
  name: { en: "Marrakech", ar: "مراكش" },
  countryCode: "MA",
  region: { en: "Marrakech-Safi, at the foot of the High Atlas", ar: "جهة مراكش-آسفي، عند سفح الأطلس الكبير" },
  continent: "africa",
  group: "desert",
  theme: "desert",
  climate: "desert",
  styles: ["culture", "food", "luxury", "wellness"],
  interests: ["culture", "architecture", "food", "wellness"],
  feelings: ["culture", "sun"],
  budgetTier: 2,
  adventureLevel: 1,
  featured: true,
  coords: { lat: 31.626, lng: -7.989 },
  tagline: {
    en: "The red city, behind closed doors",
    ar: "المدينة الحمراء، خلف أبوابها الموصدة",
  },
  summary: {
    en: "A walled medina the colour of baked earth, loud in its souks and silent in its courtyards, with the snow line of the Atlas on the southern horizon.",
    ar: "مدينة عتيقة مسوَّرة بلون الطين المحروق، صاخبة في أسواقها وساكنة في أفنيتها، وعلى أفقها الجنوبي يلوح خط الثلج فوق جبال الأطلس.",
  },
  intro: [
    {
      en: "Marrakech was founded around 1070 by the Almoravids as a camp at the meeting of desert, mountain and plain, and it has been a trading city ever since. Its walls, nineteen kilometres of rammed red earth, still enclose the medina; its tallest building is still the Koutoubia minaret, raised by the Almohads in the twelfth century, and by custom nothing nearby may rise above it. Everything inside is the same warm pink, which is why Moroccans call it al-Hamra, the Red.",
      ar: "أسّس المرابطون مراكش نحو عام 1070 معسكرًا عند ملتقى الصحراء والجبل والسهل، وظلّت منذئذ مدينة تجارة. أسوارها، تسعة عشر كيلومترًا من التراب الأحمر المدكوك، ما زالت تحتضن المدينة العتيقة؛ وأعلى بنيانها ما زال صومعة الكتبية التي رفعها الموحدون في القرن الثاني عشر، وقد جرى العرف ألّا يعلو عليها شيء في جوارها. وكل ما في الداخل بذلك اللون الوردي الدافئ نفسه، ولهذا يسمّيها المغاربة «الحمراء».",
    },
    {
      en: "The city works by contrast. In the souks north of Jemaa el-Fnaa each trade keeps its street: the dyers hang wet skeins of wool overhead, the blacksmiths' alley rings like a bell foundry, and in Rahba Kedima the spice sellers build cones of cumin and paprika beside baskets of dried rosebuds. Then a plain door in a blank wall opens, and there is a courtyard with a fountain, four orange trees and no sound but sparrows. The riad, a house turned inward on its garden, is the city's great invention, and sleeping in one is the best way to understand it.",
      ar: "تقوم المدينة على التضاد. في الأسواق الممتدة شمال ساحة جامع الفنا تلزم كل حرفة زقاقها: الصبّاغون ينشرون خيوط الصوف المبتلّة فوق الرؤوس، وسوق الحدادين يرنّ كمسبك أجراس، وفي «الرحبة القديمة» يشيّد العطّارون أهرامًا من الكمون والفلفل الأحمر إلى جانب سلال الورد المجفف. ثم ينفتح باب بسيط في جدار أصمّ، فإذا فناء فيه نافورة وأربع شجرات نارنج، ولا صوت إلا زقزقة العصافير. الرياض، ذلك البيت المنكفئ على حديقته، هو ابتكار المدينة الأجمل، والمبيت في أحده خير سبيل لفهمها.",
    },
    {
      en: "At sunset, go to the square. Jemaa el-Fnaa fills with smoke from a hundred grills, with Gnawa musicians, storytellers and orange-juice carts, as it has in one form or another for centuries. Eat tanjia, the city's own dish of beef slow-cooked in an urn in the embers of a hammam furnace, drink mint tea poured from a height, and look south: on a clear winter evening the Atlas turns the colour of the walls.",
      ar: "عند الغروب، اقصد الساحة. تمتلئ جامع الفنا بدخان مئة شوّاية، وبموسيقيي كناوة والحكواتيين وعربات عصير البرتقال، كما امتلأت بصورة أو بأخرى منذ قرون. كُل «الطنجية»، طبق المدينة الخاص من لحم البقر المطهو على مهل في جرّة تُدفن في رماد فرن الحمّام، واشرب الشاي بالنعناع مصبوبًا من علٍ، وانظر جنوبًا: في مساء شتوي صافٍ يكتسي الأطلس لون الأسوار.",
    },
  ],
  bestSeasons: {
    en: "March – May · October – November",
    ar: "مارس – مايو · أكتوبر – نوفمبر",
  },
  bestMonths: [3, 4, 5, 10, 11],
  climateNote: {
    en: "Dry and sunny for most of the year. Spring and autumn days are warm and nights cool; July and August regularly pass 38°C; winter is bright, with cold nights and snow on the Atlas.",
    ar: "جافة مشمسة معظم العام. نهارات الربيع والخريف دافئة ولياليهما لطيفة البرودة؛ وفي يوليو وأغسطس تتجاوز الحرارة 38 درجة مئوية مرارًا؛ أما الشتاء فمشرق، لياليه باردة والثلج يكلّل الأطلس.",
  },
  climateData: [
    { month: 1, highC: 18, lowC: 6, rainMm: 32 },
    { month: 2, highC: 20, lowC: 8, rainMm: 38 },
    { month: 3, highC: 23, lowC: 10, rainMm: 38 },
    { month: 4, highC: 25, lowC: 12, rainMm: 39 },
    { month: 5, highC: 29, lowC: 15, rainMm: 24 },
    { month: 6, highC: 33, lowC: 18, rainMm: 5 },
    { month: 7, highC: 37, lowC: 21, rainMm: 1 },
    { month: 8, highC: 37, lowC: 21, rainMm: 3 },
    { month: 9, highC: 32, lowC: 19, rainMm: 6 },
    { month: 10, highC: 27, lowC: 15, rainMm: 24 },
    { month: 11, highC: 22, lowC: 10, rainMm: 41 },
    { month: 12, highC: 19, lowC: 7, rainMm: 31 },
  ],
  priceFrom: 210,
  priceTo: 640,
  cover: {
    src: "/images/destinations/marrakech/cover.webp",
    alt: {
      en: "A marble courtyard with a long reflecting pool, enclosed by walls of carved stucco, cedar wood and coloured tilework",
      ar: "صحن رخامي يتوسطه حوض ماء مستطيل، تحيط به جدران من الجبس المنقوش وخشب الأرز والزليج الملوّن",
    },
    caption: {
      en: "The courtyard of the Ben Youssef Madrasa, where zellige, stucco and cedar meet in strict order.",
      ar: "صحن مدرسة ابن يوسف، حيث يجتمع الزليج والجبس والأرز في نظام صارم.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/marrakech/01.webp",
      alt: {
        en: "The square stone minaret of the Koutoubia rising above palms and red walls under a pink evening sky",
        ar: "صومعة الكتبية الحجرية المربّعة ترتفع فوق النخيل والأسوار الحمراء تحت سماء مسائية وردية",
      },
      caption: {
        en: "The Koutoubia at dusk, still the tallest thing in the old city after eight centuries.",
        ar: "الكتبية عند الغسق: ما زالت أعلى ما في المدينة العتيقة بعد ثمانية قرون.",
      },
    },
    {
      src: "/images/destinations/marrakech/02.webp",
      alt: {
        en: "A cobalt-blue villa with yellow trim behind a square pool, surrounded by tall cacti and palms",
        ar: "فيلا بأزرق كوبالتي وحوافّ صفراء خلف حوض مربّع، يحيط بها صبّار طويل ونخيل",
      },
      caption: {
        en: "Jardin Majorelle: the painter's studio in the blue that now carries his name.",
        ar: "حديقة ماجوريل: مرسم الفنان بالأزرق الذي صار يحمل اسمه.",
      },
    },
    {
      src: "/images/destinations/marrakech/03.webp",
      alt: {
        en: "Market stalls under scalloped awnings lit by bare bulbs, piled with oranges and dried fruit, with the Koutoubia minaret against a sunset sky",
        ar: "أكشاك سوق تحت مظلات مسنّنة الحواف تضيئها مصابيح عارية، تتكدس عليها أكوام البرتقال والفواكه المجففة، وصومعة الكتبية ترتسم على سماء الغروب",
      },
      caption: {
        en: "Jemaa el-Fnaa as the lamps come on: orange juice, dates and figs, and the evening crowd arriving.",
        ar: "جامع الفنا لحظة إضاءة المصابيح: عصير برتقال وتمر وتين، وجمهور المساء يتوافد.",
      },
    },
    {
      src: "/images/destinations/marrakech/04.webp",
      alt: {
        en: "A spice shop with cones of ground spices, baskets of dried flowers and roots, and shelves of glass jars",
        ar: "دكان عطّار فيه أهرام من التوابل المطحونة وسلال من الزهور والجذور المجففة ورفوف من المرطبانات الزجاجية",
      },
      caption: {
        en: "A spice seller's display in the medina: cumin, turmeric, paprika and rosebuds by the scoop.",
        ar: "بضاعة عطّار في المدينة العتيقة: كمون وكركم وفلفل أحمر وورد مجفف يُباع بالمغرفة.",
      },
    },
    {
      src: "/images/destinations/marrakech/05.webp",
      alt: {
        en: "A painted cedar ceiling seen from below, its octagonal centre filled with star patterns in red, gold and blue",
        ar: "سقف من خشب الأرز المزوَّق كما يُرى من الأسفل، يتوسطه مثمَّن تملؤه زخارف نجمية بالأحمر والذهبي والأزرق",
      },
      caption: {
        en: "Look up in the Bahia Palace: the ceilings were painted by craftsmen brought from Fez.",
        ar: "ارفع رأسك في قصر الباهية: هذه السقوف زوّقها صنّاع جيء بهم من فاس.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Get lost in the souks, on purpose", ar: "تُه في الأسواق عن قصد" },
      body: {
        en: "Enter by Souk Semmarine and let the lanes narrow: slippers, lanterns, leather, then the dyers and the blacksmiths. Go before eleven, when the light falls in stripes through the reed roofs.",
        ar: "ادخل من سوق السمّارين ودع الأزقة تضيق بك: بلاغي، ففوانيس، فجلود، ثم الصبّاغون والحدادون. اذهب قبل الحادية عشرة، حين يتساقط الضوء خطوطًا من بين سقوف القصب.",
      },
    },
    {
      title: { en: "Study the Ben Youssef Madrasa", ar: "تأمّل مدرسة ابن يوسف" },
      body: {
        en: "A sixteenth-century Qur'anic college around a marble pool, every surface worked in zellige, carved stucco and cedar. Climb to the students' cells for the view down into the court.",
        ar: "مدرسة قرآنية من القرن السادس عشر تلتف حول حوض رخامي، كل سطح فيها مشغول بالزليج والجبس المنقوش وخشب الأرز. اصعد إلى غرف الطلبة لتطل منها على الصحن.",
      },
    },
    {
      title: { en: "Steam, scrub, rest", ar: "بخار، فتكييس، فراحة" },
      body: {
        en: "A traditional hammam means black olive soap, a rough kessa glove and rhassoul clay from the Atlas, followed by tea. An hour of it resets a traveller completely.",
        ar: "الحمّام التقليدي يعني الصابون البلدي الأسود، وكيس الفرك الخشن، وطين الغاسول القادم من الأطلس، ثم كأس شاي. ساعة واحدة منه تعيد المسافر جديدًا.",
      },
    },
    {
      title: { en: "Learn the tagine from a dada", ar: "تعلّم الطاجين على يد «دادة»" },
      body: {
        en: "Shop for preserved lemons, olives and ras el hanout in the Mellah market, then cook in a riad kitchen with one of the women who keep Morocco's home recipes.",
        ar: "تسوّق الليمون المصيَّر والزيتون ورأس الحانوت من سوق الملّاح، ثم اطبخ في مطبخ رياض مع إحدى النساء الحافظات لأسرار المطبخ المغربي البيتي.",
      },
    },
    {
      title: { en: "Take a day in the Atlas", ar: "خصّص يومًا للأطلس" },
      body: {
        en: "Ninety minutes south, the road climbs to Imlil at 1,740 metres, among walnut groves under Jebel Toubkal. Walk between Amazigh villages and eat lunch on a rooftop facing the peaks.",
        ar: "على بعد تسعين دقيقة جنوبًا يصعد الطريق إلى إمليل على ارتفاع 1740 مترًا، بين بساتين الجوز تحت جبل توبقال. تنقّل سيرًا بين القرى الأمازيغية، وتغدَّ على سطح يواجه القمم.",
      },
    },
  ],
  highlights: [
    {
      id: "jemaa-el-fnaa",
      name: { en: "Jemaa el-Fnaa", ar: "ساحة جامع الفنا" },
      kind: "market",
      description: {
        en: "The great square of the medina: juice carts by day, grills, musicians and storytellers by night.",
        ar: "ساحة المدينة العتيقة الكبرى: عربات العصير نهارًا، والشوّايات والموسيقيون والحكواتيون ليلًا.",
      },
      coords: { lat: 31.626, lng: -7.989 },
    },
    {
      id: "koutoubia",
      name: { en: "Koutoubia Mosque", ar: "جامع الكتبية" },
      kind: "landmark",
      description: {
        en: "The twelfth-century Almohad minaret, 77 metres high, that set the pattern for Seville's Giralda.",
        ar: "صومعة موحدية من القرن الثاني عشر بعلوّ 77 مترًا، على منوالها بُنيت الخيرالدا في إشبيلية.",
      },
      coords: { lat: 31.624, lng: -7.994 },
    },
    {
      id: "ben-youssef-madrasa",
      name: { en: "Ben Youssef Madrasa", ar: "مدرسة ابن يوسف" },
      kind: "culture",
      description: {
        en: "Once the largest Islamic college in the Maghreb, rebuilt by the Saadians in the 1560s.",
        ar: "كانت يومًا أكبر مدرسة إسلامية في المغرب الكبير، أعاد السعديون بناءها في ستينيات القرن السادس عشر.",
      },
      coords: { lat: 31.632, lng: -7.986 },
    },
    {
      id: "bahia-palace",
      name: { en: "Bahia Palace", ar: "قصر الباهية" },
      kind: "landmark",
      description: {
        en: "A nineteenth-century vizier's palace of painted cedar ceilings and courtyards planted with citrus.",
        ar: "قصر وزير من القرن التاسع عشر، بسقوف من الأرز المزوَّق وأفنية مزروعة بالحمضيات.",
      },
      coords: { lat: 31.622, lng: -7.982 },
    },
    {
      id: "jardin-majorelle",
      name: { en: "Jardin Majorelle", ar: "حديقة ماجوريل" },
      kind: "nature",
      description: {
        en: "A painter's garden of cacti, bamboo and lily pools around a studio in electric cobalt blue.",
        ar: "حديقة رسّام تجمع الصبّار والخيزران وبرك الزنبق حول مرسم مطلي بأزرق كوبالتي صارخ.",
      },
      coords: { lat: 31.642, lng: -8.003 },
    },
    {
      id: "saadian-tombs",
      name: { en: "Saadian Tombs", ar: "قبور السعديين" },
      kind: "culture",
      description: {
        en: "A royal necropolis sealed for two centuries; the Hall of Twelve Columns is its jewel.",
        ar: "مقبرة ملكية ظلّت مغلقة قرنين من الزمن؛ ودرّتها «قاعة الاثني عشر عمودًا».",
      },
      coords: { lat: 31.617, lng: -7.989 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days inside the walls", ar: "أربعة أيام داخل الأسوار" },
      days: 4,
      summary: {
        en: "The medina at walking pace, with mornings for monuments and afternoons for courtyards.",
        ar: "المدينة العتيقة بإيقاع المشي: الصباح للمعالم، وما بعد الظهر للأفنية.",
      },
      outline: [
        {
          en: "Day 1 — Koutoubia gardens, the Saadian Tombs and El Badi Palace; sunset on Jemaa el-Fnaa.",
          ar: "اليوم 1 — حدائق الكتبية، فقبور السعديين وقصر البديع؛ ثم الغروب في جامع الفنا.",
        },
        {
          en: "Day 2 — The souks with a guide, Ben Youssef Madrasa, an afternoon hammam.",
          ar: "اليوم 2 — الأسواق برفقة مرشد، فمدرسة ابن يوسف، ثم حمّام بعد الظهر.",
        },
        {
          en: "Day 3 — Bahia Palace and the Mellah market, a cooking workshop and the lunch you made.",
          ar: "اليوم 3 — قصر الباهية وسوق الملّاح، ثم ورشة طهي تتغدّى فيها مما صنعت يداك.",
        },
        {
          en: "Day 4 — Jardin Majorelle at opening, the new town of Guéliz, last shopping in the medina.",
          ar: "اليوم 4 — حديقة ماجوريل لحظة فتح أبوابها، فحيّ جليز الحديث، ثم تسوّق أخير في المدينة العتيقة.",
        },
      ],
    },
    {
      title: { en: "A week of city, mountain and stone desert", ar: "أسبوع بين المدينة والجبل والصحراء الحجرية" },
      days: 7,
      summary: {
        en: "Marrakech with two nights away: one in the High Atlas, one under canvas at Agafay.",
        ar: "مراكش مع ليلتين خارجها: واحدة في الأطلس الكبير، وأخرى تحت الخيام في أكفاي.",
      },
      outline: [
        {
          en: "Day 1 — Arrive; tea on the riad roof, a first walk to the square after dark.",
          ar: "اليوم 1 — الوصول؛ شاي على سطح الرياض، ثم جولة أولى إلى الساحة بعد حلول الظلام.",
        },
        {
          en: "Day 2 — Koutoubia, Saadian Tombs, El Badi and the storks on its walls.",
          ar: "اليوم 2 — الكتبية وقبور السعديين وقصر البديع واللقالق على أسواره.",
        },
        {
          en: "Day 3 — Souks and artisans' workshops, Ben Youssef Madrasa, hammam.",
          ar: "اليوم 3 — الأسواق وورش الحرفيين، فمدرسة ابن يوسف، ثم الحمّام.",
        },
        {
          en: "Day 4 — Into the Atlas: the Asni valley to Imlil, a walk to the village of Aroumd.",
          ar: "اليوم 4 — إلى الأطلس: عبر وادي أسني إلى إمليل، ثم مسير إلى قرية أرمد.",
        },
        {
          en: "Day 5 — Morning in the mountains, then west to the stony plateau of Agafay for the night.",
          ar: "اليوم 5 — صباح في الجبال، ثم غربًا إلى هضبة أكفاي الحجرية للمبيت.",
        },
        {
          en: "Day 6 — Sunrise over Agafay, back to the city for Bahia Palace and the Mellah.",
          ar: "اليوم 6 — الشروق فوق أكفاي، ثم العودة إلى المدينة لزيارة قصر الباهية والملّاح.",
        },
        {
          en: "Day 7 — Jardin Majorelle, a long lunch in Guéliz, the last glass of mint tea.",
          ar: "اليوم 7 — حديقة ماجوريل، وغداء طويل في جليز، وآخر كأس شاي بالنعناع.",
        },
      ],
    },
  ],
  language: { en: "Arabic (Darija), Amazigh and French", ar: "العربية (الدارجة المغربية) والأمازيغية والفرنسية" },
  timezone: "Africa/Casablanca",
  idealNights: 4,
};

export default marrakech;
