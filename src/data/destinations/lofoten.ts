import type { Destination } from "@/lib/types";

const lofoten: Destination = {
  slug: "lofoten",
  name: { en: "Lofoten", ar: "لوفوتن" },
  countryCode: "NO",
  region: { en: "Nordland, Arctic Norway", ar: "نوردلاند، شمال النرويج القطبي" },
  continent: "europe",
  group: "hidden",
  theme: "wild",
  climate: "subarctic",
  styles: ["adventure", "romantic", "food"],
  interests: ["nature", "beaches", "food"],
  feelings: ["nature", "adventure"],
  budgetTier: 3,
  adventureLevel: 2,
  featured: false,
  coords: { lat: 67.932, lng: 13.089 },
  tagline: {
    en: "Granite, cod and the midnight sun",
    ar: "غرانيت وسمك القدّ وشمس منتصف الليل",
  },
  summary: {
    en: "A wall of mountains standing in the Norwegian Sea above the Arctic Circle, with red fishermen's cabins at its feet, white beaches on its outer coast and light that does not behave like light elsewhere.",
    ar: "جدارٌ من الجبال ينتصب في بحر النرويج شمال الدائرة القطبية، عند أقدامه أكواخ الصيادين الحمراء، وعلى ساحله الخارجي شواطئ بيضاء، وضوءٌ لا يشبه الضوء في أي مكان آخر.",
  },
  intro: [
    {
      en: "Seen from the ferry out of Bodø, Lofoten arrives as a single jagged line on the horizon, the Lofotveggen, a hundred kilometres of granite that looks impassable until the boat slips between two skerries and a harbour opens. Behind it lie fjords as still as ponds, and villages built on stilts over the water because the mountains left no room on land.",
      ar: "من العبّارة القادمة من بودو يظهر أرخبيل لوفوتن خطًّا واحدًا مسنّنًا على الأفق؛ «جدار لوفوتن»، مئة كيلومتر من الغرانيت تبدو عصيّة على العبور، إلى أن ينسلّ القارب بين صخرتين فينفتح مرفأ. وخلف الجدار مضايق ساكنة كالبرك، وقرى قامت على ركائز فوق الماء لأن الجبال لم تترك لها متّسعًا على اليابسة.",
    },
    {
      en: "Everything here was shaped by one fish. Each winter the skrei, Arctic cod, come down from the Barents Sea to spawn, and for a thousand years men have rowed and then motored out to meet them. The red rorbuer were their seasonal bunkhouses; the wooden racks that stand over every village from February to June are hung with cod drying in the cold wind, bound for Italy, Portugal and Nigeria. In Reine, Hamnøy and Nusfjord the cabins now take guests, but the boats still go out and the smell of the racks is the same.",
      ar: "كل شيء هنا صاغته سمكة واحدة. في كل شتاء يهبط «السكراي»، سمك القدّ القطبي، من بحر بارنتس ليضع بيضه، ومنذ ألف عام يخرج الرجال للقائه، بالمجاديف أولًا ثم بالمحرّكات. كانت الأكواخ الحمراء، «الروربو»، مهاجعهم الموسمية؛ والمناشر الخشبية التي تعلو كل قرية من فبراير إلى يونيو تحمل القدّ ليجفّ في الريح الباردة قبل أن يسافر إلى إيطاليا والبرتغال ونيجيريا. في رينه وهامنوي ونوسفيورد تستقبل الأكواخ اليوم الضيوف، لكن القوارب ما زالت تخرج، ورائحة المناشر لم تتغير.",
    },
    {
      en: "The seasons are two different countries. From late May to mid-July the sun does not set, and people hike Reinebringen at one in the morning or surf Unstad under a gold sky. From September the dark returns and with it the aurora, green over snow-covered peaks. Either way the E10 road threads the islands end to end, and the best plan is to drive it slowly and stop often.",
      ar: "الفصلان هنا بلدان مختلفان. من أواخر مايو إلى منتصف يوليو لا تغيب الشمس، فيصعد الناس جبل رينبرينغن في الواحدة بعد منتصف الليل، أو يركبون الموج في أونستاد تحت سماء ذهبية. ومع سبتمبر تعود العتمة ومعها الشفق القطبي، أخضرَ فوق قممٍ يكسوها الثلج. وفي الحالين يخترق الطريق E10 الجزر من أولها إلى آخرها، وأفضل خطة أن تقطعه على مهل وأن تكثر من التوقف.",
    },
  ],
  bestSeasons: { en: "June – August · February – March", ar: "يونيو – أغسطس · فبراير – مارس" },
  bestMonths: [2, 3, 6, 7, 8, 9],
  climateNote: {
    en: "Mild for 68° north thanks to the Gulf Stream: summer days around 12–15°C, winter hovering near freezing. Weather turns fast in every season, and autumn is the wettest stretch.",
    ar: "مناخٌ معتدل قياسًا بخط العرض 68 شمالًا بفضل تيار الخليج: نهار الصيف بين 12 و15 درجة، والشتاء يحوم حول الصفر. الطقس ينقلب سريعًا في كل الفصول، والخريف أكثرها مطرًا.",
  },
  climateData: [
    { month: 1, highC: 1, lowC: -2, rainMm: 120 },
    { month: 2, highC: 1, lowC: -2, rainMm: 100 },
    { month: 3, highC: 2, lowC: -1, rainMm: 90 },
    { month: 4, highC: 5, lowC: 1, rainMm: 70 },
    { month: 5, highC: 9, lowC: 5, rainMm: 55 },
    { month: 6, highC: 12, lowC: 8, rainMm: 55 },
    { month: 7, highC: 15, lowC: 11, rainMm: 70 },
    { month: 8, highC: 15, lowC: 11, rainMm: 85 },
    { month: 9, highC: 12, lowC: 8, rainMm: 115 },
    { month: 10, highC: 8, lowC: 4, rainMm: 150 },
    { month: 11, highC: 4, lowC: 1, rainMm: 125 },
    { month: 12, highC: 2, lowC: -1, rainMm: 135 },
  ],
  priceFrom: 340,
  priceTo: 700,
  cover: {
    src: "/images/destinations/lofoten/cover.webp",
    alt: {
      en: "Red fishermen's cabins on a rocky shore at Hamnøy beneath a steep granite peak lit gold by low sun",
      ar: "أكواخ صيادين حمراء على شاطئ صخري في هامنوي أسفل قمة غرانيتية شاهقة يذهّبها ضوء شمس منخفضة",
    },
    caption: {
      en: "Hamnøy at the mouth of Reinefjorden, in the long light of an Arctic evening.",
      ar: "هامنوي عند مدخل مضيق رينه، في الضوء الطويل لمساءٍ قطبي.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/lofoten/01.webp",
      alt: {
        en: "Wooden houses and boat sheds of Reine along a calm bay, with snow-streaked mountains under a glowing night sky in June",
        ar: "بيوت خشبية ومرافئ قوارب في رينه على خليج ساكن، وخلفها جبال تخطّها بقايا الثلج تحت سماء ليلٍ متوهّجة في يونيو",
      },
      caption: {
        en: "Reine close to midnight in June. Nobody has gone to bed.",
        ar: "رينه قرابة منتصف الليل في يونيو. لم ينم أحدٌ بعد.",
      },
    },
    {
      src: "/images/destinations/lofoten/02.webp",
      alt: {
        en: "A crescent of white sand and clear turquoise water at Haukland beach seen from the hillside above, with islands and peaks beyond",
        ar: "هلال من الرمل الأبيض وماء فيروزي صافٍ في شاطئ هاوكلاند كما يُرى من السفح المطلّ عليه، وخلفه جزر وقمم",
      },
      caption: {
        en: "Haukland: Caribbean colours, Arctic water.",
        ar: "هاوكلاند: ألوان الكاريبي، وماء القطب.",
      },
    },
    {
      src: "/images/destinations/lofoten/03.webp",
      alt: {
        en: "Dried cod heads hanging from timber racks in the foreground, with more racks and a mist-covered mountain behind",
        ar: "رؤوس سمك قدّ مجففة تتدلى من مناشر خشبية في مقدمة الصورة، وخلفها مناشر أخرى وجبل يلفّه الضباب",
      },
      caption: {
        en: "Stockfish on the racks, cured by nothing but wind and cold.",
        ar: "السمك المجفف على المناشر، لا يعالجه سوى الريح والبرد.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Climb Reinebringen", ar: "اصعد رينبرينغن" },
      body: {
        en: "Close to two thousand stone steps laid by Sherpa crews lead to a ridge 448 metres above Reine, where the whole fjord system is drawn out beneath you. Allow two to three hours, and go at night in midsummer to have it almost alone.",
        ar: "نحو ألفي درجة حجرية رصفتها فرق من الشيربا تصعد إلى حافة ترتفع 448 مترًا فوق رينه، حيث ترتسم شبكة المضايق كاملة تحت قدميك. خصّص ساعتين إلى ثلاث، واصعد ليلًا في منتصف الصيف لتكاد تنفرد بالمكان.",
      },
    },
    {
      title: { en: "Sleep in a rorbu", ar: "بِت في كوخ روربو" },
      body: {
        en: "The fishermen's cabins of Hamnøy, Sakrisøy and Nusfjord stand on stilts over the water. Wake to gulls and the tide moving under the floor, and drink your coffee on the quay with your feet over the edge.",
        ar: "تقوم أكواخ الصيادين في هامنوي وساكريسوي ونوسفيورد على ركائز فوق الماء. استيقظ على صوت النوارس وحركة المدّ تحت الأرضية، واشرب قهوتك على الرصيف وقدماك متدليتان فوق الحافة.",
      },
    },
    {
      title: { en: "Walk between the white beaches", ar: "امشِ بين الشواطئ البيضاء" },
      body: {
        en: "An old coastal track rounds the headland from Haukland to Uttakleiv in about an hour, with the open sea on one side. In summer the far beach faces the midnight sun; in winter it is one of the best seats for the northern lights.",
        ar: "يدور دربٌ ساحلي قديم حول الرأس الصخري من هاوكلاند إلى أوتاكليف في نحو ساعة، والبحر المفتوح على أحد جانبيه. في الصيف يواجه الشاطئ البعيد شمس منتصف الليل، وفي الشتاء يصير من أفضل المقاعد لمشاهدة الشفق القطبي.",
      },
    },
    {
      title: { en: "Go out on the water", ar: "اخرج إلى الماء" },
      body: {
        en: "Paddle a kayak across the glassy inner arms of Reinefjorden, or join a boat from Svolvær into the narrow Trollfjord, where sea eagles work the cliffs. In late winter you can ride along with the cod fleet.",
        ar: "جدّف بقارب الكاياك فوق الأذرع الداخلية الساكنة لمضيق رينه، أو اركب قاربًا من سفولفار إلى ترولفيورد الضيّق، حيث تحوم عقبان البحر على الجروف. وفي أواخر الشتاء يمكنك مرافقة أسطول صيد القدّ.",
      },
    },
    {
      title: { en: "Taste the cod, three ways", ar: "تذوّق القدّ بثلاث طرائق" },
      body: {
        en: "Fresh skrei with its liver and roe in season, bacalao stewed with tomato and potato, and stockfish shaved thin as a snack with butter. Henningsvær's quayside kitchens and the bakery in Å are good places to start.",
        ar: "السكراي الطازج مع كبده وبيضه في موسمه، و«الباكالاو» المطهوّ مع الطماطم والبطاطا، والسمك المجفف المبشور رقائقَ تؤكل مع الزبدة. مطابخ أرصفة هينينغسفار والمخبز القديم في قرية أو بدايةٌ طيبة.",
      },
    },
  ],
  highlights: [
    {
      id: "reine",
      name: { en: "Reine", ar: "رينه" },
      kind: "viewpoint",
      description: {
        en: "A fishing village spread over small islands at the mouth of Reinefjorden, ringed by some of the sharpest peaks in Norway.",
        ar: "قرية صيد موزعة على جزر صغيرة عند مدخل مضيق رينه، تحيط بها بعضُ أحدّ قمم النرويج.",
      },
      coords: { lat: 67.932, lng: 13.089 },
    },
    {
      id: "hamnoy",
      name: { en: "Hamnøy", ar: "هامنوي" },
      kind: "landmark",
      description: {
        en: "One of the oldest fishing settlements in Lofoten; the view of its red cabins from the bridge is the archipelago's signature.",
        ar: "من أقدم مستوطنات الصيد في لوفوتن؛ ومشهد أكواخها الحمراء من الجسر هو توقيع الأرخبيل.",
      },
      coords: { lat: 67.946, lng: 13.132 },
    },
    {
      id: "a-i-lofoten",
      name: { en: "Å", ar: "قرية أو" },
      kind: "culture",
      description: {
        en: "The village at the end of the E10, preserved as a fishing-village museum with a stockfish loft, boathouses and a 19th-century bakery.",
        ar: "القرية التي ينتهي عندها الطريق E10، حُفظت متحفًا لقرى الصيد بمخزن السمك المجفف ومرافئ القوارب ومخبزٍ من القرن التاسع عشر.",
      },
      coords: { lat: 67.879, lng: 12.983 },
    },
    {
      id: "nusfjord",
      name: { en: "Nusfjord", ar: "نوسفيورد" },
      kind: "culture",
      description: {
        en: "A tightly enclosed harbour of ochre and red timber buildings, among the best-preserved fishing villages in Norway.",
        ar: "مرفأ محكم الانغلاق تحفّه مبانٍ خشبية حمراء وصفراء، من أفضل قرى الصيد حفظًا في النرويج.",
      },
      coords: { lat: 68.034, lng: 13.349 },
    },
    {
      id: "haukland-beach",
      name: { en: "Haukland Beach", ar: "شاطئ هاوكلاند" },
      kind: "nature",
      description: {
        en: "A sheltered arc of white sand on Vestvågøy, starting point for the coastal walk to Uttakleiv and the hike up Mannen.",
        ar: "قوس محميّ من الرمل الأبيض في جزيرة فيستفوغوي، ومنه يبدأ المسار الساحلي إلى أوتاكليف والصعود إلى قمة مانن.",
      },
      coords: { lat: 68.199, lng: 13.528 },
    },
    {
      id: "henningsvaer",
      name: { en: "Henningsvær", ar: "هينينغسفار" },
      kind: "food",
      description: {
        en: "A working harbour strung across islets beneath Vågakallen, with galleries, climbers' cafés and a football pitch at the edge of the sea.",
        ar: "مرفأ عامل ممتد فوق جُزيرات أسفل جبل فوغاكالن، فيه معارض فنية ومقاهٍ للمتسلقين وملعب كرة قدم على حافة البحر.",
      },
      coords: { lat: 68.154, lng: 14.202 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days in the far west", ar: "أربعة أيام في أقصى الغرب" },
      days: 4,
      summary: {
        en: "Based in a cabin near Reine: the steepest scenery in the islands, on foot and by kayak.",
        ar: "الإقامة في كوخ قرب رينه: أشدّ مشاهد الجزر انحدارًا، مشيًا وبالكاياك.",
      },
      outline: [
        {
          en: "Ferry from Bodø to Moskenes; settle into a rorbu at Hamnøy and walk the bridges at dusk.",
          ar: "العبّارة من بودو إلى موسكينيس؛ الاستقرار في كوخ روربو في هامنوي والتجوّل على الجسور عند الغسق.",
        },
        {
          en: "Reinebringen early, then a long lunch in Reine and the village museum at Å.",
          ar: "رينبرينغن باكرًا، ثم غداء طويل في رينه ومتحف القرية في أو.",
        },
        {
          en: "Kayak Reinefjorden in the morning; afternoon drive to Nusfjord along Flakstadøya.",
          ar: "الكاياك في مضيق رينه صباحًا؛ وبعد الظهر الطريق إلى نوسفيورد عبر جزيرة فلاكستادويا.",
        },
        {
          en: "Ramberg's beach and a last coffee on the quay before the ferry.",
          ar: "شاطئ رامبرغ وآخر فنجان قهوة على الرصيف قبل العبّارة.",
        },
      ],
    },
    {
      title: { en: "Seven days along the E10", ar: "سبعة أيام على امتداد الطريق E10" },
      days: 7,
      summary: {
        en: "The whole chain from Svolvær to Å, with beaches, a Viking longhouse and time on the water.",
        ar: "السلسلة كلها من سفولفار إلى أو، بشواطئها وبيت الفايكنغ الطويل ووقتٍ على الماء.",
      },
      outline: [
        {
          en: "Arrive in Svolvær; harbour walk beneath the Svolværgeita pinnacle.",
          ar: "الوصول إلى سفولفار؛ جولة في المرفأ أسفل صخرة سفولفارغيتا.",
        },
        {
          en: "Boat into Trollfjord for sea eagles; evening in Henningsvær.",
          ar: "رحلة بالقارب إلى ترولفيورد لمشاهدة عقبان البحر؛ والمساء في هينينغسفار.",
        },
        {
          en: "West to Vestvågøy and the reconstructed chieftain's hall at the Lofotr Viking Museum in Borg.",
          ar: "غربًا إلى فيستفوغوي وقاعة الزعيم المعاد بناؤها في متحف لوفوتر للفايكنغ في بورغ.",
        },
        {
          en: "Haukland to Uttakleiv on foot; stay late for the light.",
          ar: "من هاوكلاند إلى أوتاكليف مشيًا؛ والبقاء حتى وقت متأخر من أجل الضوء.",
        },
        {
          en: "Nusfjord and the beaches of Flakstadøya on the way to Reine.",
          ar: "نوسفيورد وشواطئ فلاكستادويا في الطريق إلى رينه.",
        },
        {
          en: "Reinebringen and an afternoon paddling the fjord.",
          ar: "رينبرينغن وعصرٌ من التجديف في المضيق.",
        },
        {
          en: "Å, the end of the road, then the ferry from Moskenes.",
          ar: "قرية أو، نهاية الطريق، ثم العبّارة من موسكينيس.",
        },
      ],
    },
  ],
  language: { en: "Norwegian", ar: "النرويجية" },
  timezone: "Europe/Oslo",
  idealNights: 5,
};

export default lofoten;
