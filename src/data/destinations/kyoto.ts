import type { Destination } from "@/lib/types";

const kyoto: Destination = {
  slug: "kyoto",
  name: { en: "Kyoto", ar: "كيوتو" },
  countryCode: "JP",
  region: { en: "Kansai, Honshu", ar: "كانساي، جزيرة هونشو" },
  continent: "asia",
  group: "far-east",
  theme: "cultural",
  climate: "temperate",
  styles: ["culture", "slow", "food"],
  interests: ["culture", "architecture", "food"],
  feelings: ["stillness", "culture"],
  budgetTier: 2,
  adventureLevel: 1,
  featured: true,
  coords: { lat: 35.011, lng: 135.768 },
  tagline: {
    en: "A thousand years, kept quietly",
    ar: "ألف عام محفوظة في هدوء",
  },
  summary: {
    en: "Japan's old imperial capital rewards the early riser: cedar-scented temple halls, raked gravel, lantern-lit lanes and a food culture built on restraint.",
    ar: "عاصمة اليابان الإمبراطورية القديمة تكافئ من يستيقظ باكرًا: قاعات معابد تفوح برائحة الأرز، وحصى ممشَّط بعناية، وأزقة تضيئها الفوانيس، ومطبخ قوامه الاقتصاد في كل شيء.",
  },
  intro: [
    {
      en: "Kyoto was the seat of the emperor for more than a thousand years, and it still behaves like a city with nothing to prove. It sits in a bowl of wooded hills, open only to the south, and its grid of streets was drawn in 794 on the model of the Chinese capital Chang'an. Around that grid lie some 1,600 temples and 400 shrines, seventeen of them World Heritage sites, yet the city's real texture is smaller: a noren curtain lifting in the draught of a doorway, the knock of a bamboo water spout, the smell of roasting hojicha drifting out of a tea merchant's on Teramachi.",
      ar: "ظلّت كيوتو مقرًّا للإمبراطور أكثر من ألف عام، وما زالت تتصرف كمدينة لا تحتاج إلى إثبات شيء. تستقر في حوض تحيط به التلال المشجّرة من ثلاث جهات ولا ينفتح إلا جنوبًا، وقد رُسمت شبكة شوارعها عام 794 على غرار العاصمة الصينية تشانغآن. حول هذه الشبكة ينتشر نحو 1600 معبد و400 مزار، سبعة عشر منها على قائمة التراث العالمي، غير أن روح المدينة تسكن في التفاصيل الأصغر: ستارة «نورِن» يرفعها تيار الهواء عند باب، وطَرقة ميزاب الخيزران في حديقة، ورائحة شاي «هوجيتشا» المحمَّص تتسلل من دكان عتيق في شارع تيراماتشي.",
    },
    {
      en: "The trick is timing. At six in the morning the vermilion gates of Fushimi Inari belong to the crows and a few joggers; by ten they belong to everyone. The same is true of the bamboo at Arashiyama and the wooden stage of Kiyomizu-dera. Plan the famous places for the edges of the day and give the middle to things that have no queue: a moss garden in the northern hills, a bowl of soba in a back street, an hour on the stones of the Kamo River watching herons work the shallows.",
      ar: "السرّ كله في التوقيت. في السادسة صباحًا تكون بوابات «فوشيمي إيناري» القرمزية ملكًا للغربان وبضعة عدّائين؛ وعند العاشرة تصير ملكًا للجميع. وكذلك غابة الخيزران في أراشيياما والشرفة الخشبية لمعبد كيوميزو ديرا. اجعل المعالم الشهيرة لأطراف النهار، واترك وسطه لما لا طابور أمامه: حديقة طحالب في التلال الشمالية، أو طبق «سوبا» في زقاق خلفي، أو ساعة على حجارة نهر كامو تراقب فيها طيور البلشون وهي تصطاد في المياه الضحلة.",
    },
    {
      en: "Kyoto is also a city of seasons, announced as much on the plate as in the trees. Bamboo shoots in April, river sweetfish in June, matsutake in October, yellowtail and turnip when the first frost comes. Spring cherry blossom and the red maples of November draw the crowds, and deserve to; but February's plum blossom and the wet green of June have the same grace with half the company.",
      ar: "وكيوتو مدينة الفصول، تعلن عنها المائدة كما تعلن عنها الأشجار: براعم الخيزران في أبريل، وسمك «أيو» النهري في يونيو، وفطر «ماتسوتاكي» في أكتوبر، ثم السمك أصفر الذيل مع اللفت حين يحلّ أول صقيع. أزهار الكرز في الربيع وحمرة القيقب في نوفمبر تجتذبان الحشود، وهما جديرتان بذلك؛ لكن لأزهار البرقوق في فبراير وخضرة يونيو المبتلّة الرقّة نفسها، ونصف الزحام.",
    },
  ],
  bestSeasons: {
    en: "Late March – May · October – November",
    ar: "أواخر مارس – مايو · أكتوبر – نوفمبر",
  },
  bestMonths: [3, 4, 5, 10, 11],
  climateNote: {
    en: "Four sharply drawn seasons. Spring and autumn are mild and clear; June brings the rains, July and August are hot and heavy with humidity, and winter is cold, bright and occasionally dusted with snow.",
    ar: "أربعة فصول واضحة المعالم. الربيع والخريف معتدلان صافيان؛ يونيو شهر الأمطار، ويوليو وأغسطس حارّان مثقلان بالرطوبة، أما الشتاء فبارد مشرق، وقد يكسو الثلج أسطح المعابد أيامًا قليلة.",
  },
  climateData: [
    { month: 1, highC: 9, lowC: 1, rainMm: 50 },
    { month: 2, highC: 10, lowC: 1, rainMm: 68 },
    { month: 3, highC: 14, lowC: 4, rainMm: 113 },
    { month: 4, highC: 20, lowC: 9, rainMm: 116 },
    { month: 5, highC: 25, lowC: 14, rainMm: 160 },
    { month: 6, highC: 28, lowC: 19, rainMm: 214 },
    { month: 7, highC: 32, lowC: 23, rainMm: 220 },
    { month: 8, highC: 33, lowC: 24, rainMm: 132 },
    { month: 9, highC: 29, lowC: 20, rainMm: 176 },
    { month: 10, highC: 23, lowC: 14, rainMm: 121 },
    { month: 11, highC: 17, lowC: 8, rainMm: 71 },
    { month: 12, highC: 12, lowC: 3, rainMm: 48 },
  ],
  priceFrom: 260,
  priceTo: 720,
  cover: {
    src: "/images/destinations/kyoto/cover.webp",
    alt: {
      en: "An empty stone lane of wooden townhouses with lit lanterns leading to the five-storey Yasaka Pagoda under a grey morning sky",
      ar: "زقاق حجري خالٍ تصطف على جانبيه بيوت خشبية وفوانيس مضاءة، يفضي إلى معبد ياساكا ذي الطوابق الخمسة تحت سماء صباحية رمادية",
    },
    caption: {
      en: "Yasaka-dori before the city wakes, the pagoda of Hokan-ji at the end of the lane.",
      ar: "شارع ياساكا قبل أن تستيقظ المدينة، وفي آخره باغودا معبد هوكان-جي.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/kyoto/01.webp",
      alt: {
        en: "A curving tunnel of vermilion torii gates with black bases and carved inscriptions, a lantern hanging overhead",
        ar: "نفق منحنٍ من بوابات «توري» القرمزية بقواعدها السوداء ونقوشها المحفورة، يتدلى فوقه فانوس",
      },
      caption: {
        en: "Senbon Torii at Fushimi Inari: every gate a donation, every pillar signed and dated.",
        ar: "«سينبون توري» في فوشيمي إيناري: كل بوابة هِبة، وكل عمود يحمل اسم واهبه وتاريخه.",
      },
    },
    {
      src: "/images/destinations/kyoto/02.webp",
      alt: {
        en: "A paved path curving between brushwood fences through tall stands of bamboo in soft late light",
        ar: "ممر مرصوف ينعطف بين سياجين من الأغصان اليابسة وسط سيقان خيزران شاهقة في ضوء المساء الخافت",
      },
      caption: {
        en: "The Arashiyama grove late in the day, when the path empties and the canes begin to creak.",
        ar: "غابة أراشيياما آخر النهار، حين يخلو الممر ويبدأ الخيزران صريره.",
      },
    },
    {
      src: "/images/destinations/kyoto/03.webp",
      alt: {
        en: "Raked white gravel with moss-ringed stones before an earthen wall, autumn maples glowing red behind it",
        ar: "حصى أبيض ممشَّط تتوسطه صخور تحيط بها الطحالب أمام جدار طيني، ومن خلفه أشجار قيقب بحمرة الخريف",
      },
      caption: {
        en: "Ryoan-ji's dry garden: fifteen stones, and never all of them visible at once.",
        ar: "الحديقة الجافة في ريوان-جي: خمسة عشر حجرًا لا تراها العين كلها دفعة واحدة أبدًا.",
      },
    },
    {
      src: "/images/destinations/kyoto/04.webp",
      alt: {
        en: "The gold-leafed Kinkaku-ji pavilion reflected in its pond, framed by pines and red maple branches",
        ar: "جناح كينكاكو-جي المكسو بورق الذهب منعكسًا على صفحة بركته، تؤطّره أشجار الصنوبر وأغصان القيقب الحمراء",
      },
      caption: {
        en: "Kinkaku-ji across the Mirror Pond on a clear November morning.",
        ar: "كينكاكو-جي عبر «بركة المرآة» في صباح صافٍ من نوفمبر.",
      },
    },
    {
      src: "/images/destinations/kyoto/05.webp",
      alt: {
        en: "Two black bowls of whisked matcha on red saucers beside two small sweets, set on a lacquer tray on a temple veranda",
        ar: "وعاءان أسودان من الماتشا المخفوقة على صحنين أحمرين وإلى جانبهما قطعتا حلوى صغيرتان، فوق صينية مطلية بالورنيش على شرفة معبد",
      },
      caption: {
        en: "Matcha and a sweet on a temple veranda in Higashiyama: the bitter after the sugar, always in that order.",
        ar: "ماتشا وقطعة حلوى على شرفة معبد في هيغاشيياما: المرارة بعد السكّر، ودائمًا بهذا الترتيب.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Climb Fushimi Inari at first light", ar: "اصعد فوشيمي إيناري مع أول الضوء" },
      body: {
        en: "The shrine never closes. Start before seven and keep going past the Yotsutsuji crossroads, where most visitors turn back; the upper loop is all moss, stone foxes and the smell of cedar.",
        ar: "المزار لا يغلق أبوابه أبدًا. ابدأ قبل السابعة وواصل الصعود إلى ما بعد مفترق «يوتسوتسوجي» حيث يعود معظم الزوار أدراجهم؛ فالحلقة العليا كلها طحالب وثعالب حجرية ورائحة أرز.",
      },
    },
    {
      title: { en: "Eat your way down Nishiki Market", ar: "تذوّق طريقك عبر سوق نيشيكي" },
      body: {
        en: "Five covered blocks of pickles, grilled eel, tofu doughnuts and knives. Go at ten when the shutters rise, and finish with dashi-rolled omelette still warm from the pan.",
        ar: "خمسة مربعات مسقوفة من المخللات وثعبان البحر المشوي وكعك التوفو والسكاكين. اقصده في العاشرة حين تُرفع المصاريع، واختم بعجّة «داشيماكي» دافئة خرجت للتوّ من المقلاة.",
      },
    },
    {
      title: { en: "Sit with a Zen garden", ar: "اجلس أمام حديقة زِن" },
      body: {
        en: "Ryoan-ji is the famous one; the sub-temples of Daitoku-ji are the quiet ones. Take off your shoes, choose a spot on the veranda and give it a full half hour.",
        ar: "ريوان-جي هي الأشهر، أما المعابد الفرعية في دايتوكو-جي فهي الأهدأ. اخلع حذاءك، واختر مكانًا على الشرفة الخشبية، وامنح الحديقة نصف ساعة كاملة.",
      },
    },
    {
      title: { en: "Walk the Philosopher's Path", ar: "امشِ على درب الفيلسوف" },
      body: {
        en: "Two kilometres of canal between Ginkaku-ji and Nanzen-ji, lined with cherry trees and small cafés. It is named for Nishida Kitaro, who walked it daily to think.",
        ar: "كيلومتران على ضفة قناة بين غينكاكو-جي ونانزن-جي، تحفّهما أشجار الكرز ومقاهٍ صغيرة. سُمّي الدرب نسبةً إلى الفيلسوف نيشيدا كيتارو الذي كان يقطعه كل يوم متأمّلًا.",
      },
    },
    {
      title: { en: "Spend an evening in Pontocho", ar: "اقضِ أمسية في بونتوتشو" },
      body: {
        en: "A lane barely two arms wide running beside the Kamo River, hung with red lanterns. In summer its restaurants build wooden terraces over the water for dinner in the river breeze.",
        ar: "زقاق لا يكاد عرضه يتجاوز ذراعين ممدودتين، يمتد بمحاذاة نهر كامو وتتدلى فيه الفوانيس الحمراء. وفي الصيف تنصب مطاعمه شرفات خشبية فوق الماء للعشاء في نسيم النهر.",
      },
    },
  ],
  highlights: [
    {
      id: "fushimi-inari-taisha",
      name: { en: "Fushimi Inari Taisha", ar: "مزار فوشيمي إيناري" },
      kind: "landmark",
      description: {
        en: "Thousands of vermilion torii climb the wooded slope of Mount Inari in a four-kilometre loop.",
        ar: "آلاف بوابات «توري» القرمزية تتسلق سفح جبل إيناري المشجّر في حلقة طولها أربعة كيلومترات.",
      },
      coords: { lat: 34.967, lng: 135.773 },
    },
    {
      id: "kiyomizu-dera",
      name: { en: "Kiyomizu-dera", ar: "معبد كيوميزو ديرا" },
      kind: "viewpoint",
      description: {
        en: "A temple hall on a timber stage built without nails, looking over the eastern hills to the city.",
        ar: "قاعة معبد قائمة على منصة خشبية شُيّدت بلا مسمار واحد، تطل من التلال الشرقية على المدينة.",
      },
      coords: { lat: 34.995, lng: 135.785 },
    },
    {
      id: "kinkaku-ji",
      name: { en: "Kinkaku-ji", ar: "كينكاكو-جي (الجناح الذهبي)" },
      kind: "landmark",
      description: {
        en: "The gold-leafed pavilion of a fourteenth-century shogun, doubled in its pond.",
        ar: "جناح مكسو بورق الذهب شيّده أحد حكام الشوغون في القرن الرابع عشر، تضاعفه بركته انعكاسًا.",
      },
      coords: { lat: 35.039, lng: 135.729 },
    },
    {
      id: "ryoan-ji",
      name: { en: "Ryoan-ji", ar: "معبد ريوان-جي" },
      kind: "culture",
      description: {
        en: "Japan's best-known dry garden: fifteen stones on raked gravel behind an oil-stained clay wall.",
        ar: "أشهر الحدائق الجافة في اليابان: خمسة عشر حجرًا على حصى ممشَّط خلف جدار من الطين المشرَّب بالزيت.",
      },
      coords: { lat: 35.034, lng: 135.718 },
    },
    {
      id: "arashiyama-bamboo-grove",
      name: { en: "Arashiyama Bamboo Grove", ar: "غابة الخيزران في أراشيياما" },
      kind: "nature",
      description: {
        en: "A short path under towering moso bamboo on the city's western edge, best at dawn.",
        ar: "ممر قصير تحت خيزران «موسو» الشاهق عند الطرف الغربي للمدينة، وأجمل أوقاته الفجر.",
      },
      coords: { lat: 35.017, lng: 135.672 },
    },
    {
      id: "nishiki-market",
      name: { en: "Nishiki Market", ar: "سوق نيشيكي" },
      kind: "market",
      description: {
        en: "The covered food street known as Kyoto's kitchen, trading for some four centuries.",
        ar: "شارع الطعام المسقوف المعروف بـ«مطبخ كيوتو»، وعمر تجارته نحو أربعة قرون.",
      },
      coords: { lat: 35.005, lng: 135.765 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Four days of temples and tea", ar: "أربعة أيام بين المعابد والشاي" },
      days: 4,
      summary: {
        en: "The essential city at an unhurried pace, with the famous sights placed at the quiet ends of each day.",
        ar: "المدينة في خلاصتها وعلى مهل، مع وضع المعالم الشهيرة في أطراف النهار الهادئة.",
      },
      outline: [
        {
          en: "Day 1 — Higashiyama on foot: Kiyomizu-dera, Sannenzaka, Yasaka Pagoda, dusk in Gion.",
          ar: "اليوم 1 — هيغاشيياما سيرًا: كيوميزو ديرا، ومنحدر سانينزاكا، وباغودا ياساكا، ثم الغروب في غيون.",
        },
        {
          en: "Day 2 — Fushimi Inari at dawn, sake breweries of Fushimi, Nishiki Market for a late lunch.",
          ar: "اليوم 2 — فوشيمي إيناري عند الفجر، ثم معامل الساكي في فوشيمي، وغداء متأخر في سوق نيشيكي.",
        },
        {
          en: "Day 3 — The north-west: Kinkaku-ji at opening, Ryoan-ji's garden, an afternoon tea ceremony.",
          ar: "اليوم 3 — الشمال الغربي: كينكاكو-جي لحظة فتح أبوابه، فحديقة ريوان-جي، ثم مراسم شاي بعد الظهر.",
        },
        {
          en: "Day 4 — Arashiyama: the bamboo grove early, Tenryu-ji's pond garden, a boat on the Katsura River.",
          ar: "اليوم 4 — أراشيياما: غابة الخيزران باكرًا، فحديقة البركة في تينريو-جي، ثم قارب في نهر كاتسورا.",
        },
      ],
    },
    {
      title: { en: "A week in old Kansai", ar: "أسبوع في كانساي العتيقة" },
      days: 7,
      summary: {
        en: "Kyoto in depth, with day trips to Nara's deer park and the tea fields of Uji.",
        ar: "كيوتو بعمق، مع رحلتين نهاريتين إلى حديقة الغزلان في نارا وحقول الشاي في أوجي.",
      },
      outline: [
        {
          en: "Day 1 — Arrive, settle in, evening walk along the Kamo River and Pontocho.",
          ar: "اليوم 1 — الوصول والاستقرار، ثم نزهة مسائية على ضفة نهر كامو وفي زقاق بونتوتشو.",
        },
        {
          en: "Day 2 — Higashiyama: Kiyomizu-dera, Kodai-ji, the lanes around Yasaka Pagoda.",
          ar: "اليوم 2 — هيغاشيياما: كيوميزو ديرا، وكوداي-جي، والأزقة المحيطة بباغودا ياساكا.",
        },
        {
          en: "Day 3 — Fushimi Inari at first light, then south to Uji for Byodo-in and matcha.",
          ar: "اليوم 3 — فوشيمي إيناري مع أول الضوء، ثم جنوبًا إلى أوجي لزيارة بيودو-إن وتذوّق الماتشا.",
        },
        {
          en: "Day 4 — Day trip to Nara: Todai-ji's Great Buddha and the lantern paths of Kasuga Taisha.",
          ar: "اليوم 4 — رحلة إلى نارا: بوذا العظيم في تودايجي ودروب الفوانيس في كاسوغا تايشا.",
        },
        {
          en: "Day 5 — Kinkaku-ji, Ryoan-ji and the Zen sub-temples of Daitoku-ji.",
          ar: "اليوم 5 — كينكاكو-جي وريوان-جي والمعابد الفرعية في دايتوكو-جي.",
        },
        {
          en: "Day 6 — Arashiyama and the thatched lanes of Saga-Toriimoto.",
          ar: "اليوم 6 — أراشيياما والأزقة ذات الأسقف القشّية في ساغا-توريموتو.",
        },
        {
          en: "Day 7 — The Philosopher's Path from Ginkaku-ji to Nanzen-ji, last bowls at Nishiki.",
          ar: "اليوم 7 — درب الفيلسوف من غينكاكو-جي إلى نانزن-جي، ووداع المدينة في سوق نيشيكي.",
        },
      ],
    },
  ],
  language: { en: "Japanese", ar: "اليابانية" },
  timezone: "Asia/Tokyo",
  idealNights: 4,
};

export default kyoto;
