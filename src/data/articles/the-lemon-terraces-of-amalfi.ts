import type { Article } from "@/lib/types";

const article: Article = {
  slug: "the-lemon-terraces-of-amalfi",
  title: {
    en: "The Lemon Terraces of Amalfi",
    ar: "مدرّجات الليمون في أمالفي",
  },
  subtitle: {
    en: "Above the beach clubs and the coast road, a thousand-year-old vertical farm is still worked by hand, on foot, one basket at a time.",
    ar: "فوق نوادي الشاطئ وطريق الساحل، مزرعة عمودية عمرها ألف عام ما زالت تُخدَم باليد وعلى الأقدام، سلّةً بعد سلّة.",
  },
  excerpt: {
    en: "The coast everyone photographs is held up by dry-stone walls nobody looks at. I spent four days walking them with the people who keep them standing.",
    ar: "الساحل الذي يصوّره الجميع تسنده جدران من الحجر الجاف لا ينظر إليها أحد. أمضيتُ أربعة أيام أمشي بينها مع من يُبقونها قائمة.",
  },
  category: "travel-stories",
  author: {
    name: { en: "Chiara Bellandi", ar: "كيارا بيلاندي" },
    role: { en: "Senior writer, Mediterranean", ar: "كاتبة أولى، حوض المتوسط" },
  },
  date: "2026-06-18",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/the-lemon-terraces-of-amalfi/cover.webp",
    alt: {
      en: "Steep terraced hillsides of the Amalfi Coast dropping to the sea in warm evening light, the citrus terraces covered with dark netting",
      ar: "سفوح ساحل أمالفي المدرّجة الشديدة الانحدار تهبط إلى البحر في ضوء المساء الدافئ، ومدرّجات الحمضيات مغطاة بشباك داكنة",
    },
    caption: {
      en: "Looking south towards Salerno. The ruled lines on the slope are terraces; the dark patches are lemon groves under their nets.",
      ar: "نظرة جنوبًا نحو ساليرنو. الخطوط المسطّرة على المنحدر مدرّجات؛ والبقع الداكنة بساتين ليمون تحت شباكها.",
    },
  },
  destinationSlug: "amalfi-coast",
  relatedSlugs: ["the-case-for-going-slowly", "a-table-in-the-spice-islands", "siwa-the-oasis-at-the-edge"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "At half past six the steps above Minori are already in use. A man comes down them towards me with a plastic crate balanced on one shoulder, a folded sack between the crate and his neck, and when we meet at a landing he turns sideways without breaking stride so that the load passes over my head. I catch the smell as it goes by: not the sharp smell of a cut lemon but something greener and sweeter, the smell of the rind. The crate holds, I learn later, a little under sixty kilos. He will carry eight or ten of them to the road before the sun reaches this side of the valley.",
        ar: "في السادسة والنصف يكون الدرج الصاعد فوق مينوري قد دبّت فيه الحركة. ينزل نحوي رجل يوازن صندوقًا بلاستيكيًا على كتفه، وبين الصندوق وعنقه كيس مطويّ، وحين نلتقي عند بسطة الدرج يستدير جانبًا دون أن يبطئ خطوه فيمرّ الحِمل فوق رأسي. ألتقط الرائحة وهي تعبر: ليست الرائحة الحادّة لليمونة المقطوعة، بل شيء أكثر خضرة وحلاوة، رائحة القشرة. يحمل الصندوق، كما سأعرف لاحقًا، أقلّ قليلًا من ستين كيلوغرامًا. وسيحمل منها ثمانية أو عشرة إلى الطريق قبل أن تبلغ الشمس هذه الجهة من الوادي.",
      },
    },
    {
      type: "p",
      text: {
        en: "I had come to the Amalfi Coast, like everyone, for the view from the water: the pastel towns wedged into ravines, the road stitched along the cliff. It took me a day to notice what the view is made of. Look above any town, past the last hotel terrace, and the mountainside is ruled with horizontal lines, hundreds of them, from the sea almost to the chestnut woods at the top. They are walls. Each one holds a strip of soil a few metres wide, and on nearly every strip, under a trellis of grey poles, there are lemon trees.",
        ar: "كنتُ قد جئت إلى ساحل أمالفي، كما يجيء الجميع، من أجل المشهد من البحر: البلدات الباستيلية المحشورة في الأخاديد، والطريق المخيط على حافة الجرف. واحتجتُ إلى يوم لأنتبه إلى ما يتكوّن منه المشهد. انظر فوق أي بلدة، بعد آخر شرفة فندق، تجد سفح الجبل مسطَّرًا بخطوط أفقية، مئات منها، من البحر إلى ما يقارب غابات الكستناء في الأعلى. إنها جدران. كلٌّ منها يسند شريطًا من التربة عرضه بضعة أمتار، وعلى كل شريط تقريبًا، تحت تعريشة من الأعمدة الرمادية، أشجار ليمون.",
      },
    },
    { type: "h2", text: { en: "A farm with no flat ground", ar: "مزرعة بلا أرض مستوية" } },
    {
      type: "p",
      text: {
        en: "The lemon here is the sfusato amalfitano, named for its tapered, spindle shape. It is large, pale, thick-skinned and unusually mild; people on the coast slice it raw into salads with mint and a little garlic, and eat the pith. Lemons came to this shore with Arab trade, and by the Middle Ages the maritime republic of Amalfi was planting them in earnest, partly to provision its ships, since sailors had worked out what citrus did for scurvy long before anyone could explain it. The terraces, the macere, were built to make room. There was no level land, so farmers manufactured it, carrying the stone and then the soil up on their backs.",
        ar: "الليمون هنا هو «سفوزاتو أمالفيتانو»، وقد سُمّي كذلك لشكله المغزلي المستدقّ. كبير، شاحب، سميك القشرة، وخفيف الحموضة على غير العادة؛ وأهل الساحل يقطّعونه نيئًا في السلطات مع النعناع وقليل من الثوم، ويأكلون لبّه الأبيض. وصل الليمون إلى هذا الشاطئ مع التجارة العربية، وفي العصور الوسطى كانت جمهورية أمالفي البحرية تزرعه بجدّية، لتموين سفنها في جانب من الأمر، فقد أدرك البحّارة ما تفعله الحمضيات بداء الإسقربوط قبل أن يستطيع أحد تفسيره بزمن طويل. وقد بُنيت المدرّجات، «الماتشيريه»، لإيجاد متّسع. لم تكن ثمة أرض مستوية، فصنعها المزارعون صنعًا، حاملين الحجر ثم التراب على ظهورهم.",
      },
    },
    {
      type: "p",
      text: {
        en: "The system has barely changed. The walls are dry stone, without mortar, so that rainwater drains through instead of pushing them over. The pergolas are chestnut poles cut in the Lattari mountains above, lashed into a frame at head height; the branches are trained along it so the fruit hangs down within reach. In winter the growers used to roof the whole structure with straw mats against hail, and now use black netting, which is why the hillsides look, from the ferry in February, as though they have been shaded in pencil.",
        ar: "والنظام لم يكد يتغيّر. الجدران من الحجر الجاف بلا ملاط، كي تتسرّب مياه المطر من خلالها بدل أن تدفعها فتسقط. والتعريشات أعمدة من خشب الكستناء تُقطع من جبال لاتاري في الأعلى وتُربط في هيكل على ارتفاع الرأس؛ وتُمدّ الأغصان عليه لتتدلّى الثمار في متناول اليد. في الشتاء كان المزارعون يسقفون الهيكل كله بحُصر من القش اتقاءً للبَرَد، وهم اليوم يستعملون شباكًا سوداء، ولهذا تبدو السفوح من العبّارة في فبراير كأنها ظُلِّلت بقلم رصاص.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/the-lemon-terraces-of-amalfi/01.webp",
        alt: {
          en: "View over the rooftops of Maiori from the lemon path, with the green and yellow majolica dome of the collegiate church and the sea beyond",
          ar: "مشهد فوق أسطح مايوري من درب الليمون، تظهر فيه قبة الكنيسة الكبرى المكسوّة بالخزف الأخضر والأصفر والبحر من ورائها",
        },
        caption: {
          en: "Maiori from the first stretch of the Sentiero dei Limoni, above the tiled dome of the collegiate church.",
          ar: "مايوري من المقطع الأول لدرب الليمون، فوق القبة المبلّطة للكنيسة الكبرى.",
        },
      },
    },
    { type: "h2", text: { en: "The path between two towns", ar: "الدرب بين بلدتين" } },
    {
      type: "p",
      text: {
        en: "The easiest way into this landscape is the Sentiero dei Limoni, the old mule path between Maiori and Minori. Before the coast road was cut in the nineteenth century it was simply the way from one town to the next. It takes an hour, perhaps ninety minutes if you stop as often as I did: up four hundred steps from the collegiate church in Maiori, along the contour through the hamlet of Torre, past the little church of San Michele, and down again into Minori between garden walls. On both sides the lemons hang over the path at eye level. Nobody minds you looking. Everybody minds you picking.",
        ar: "أسهل مدخل إلى هذا المشهد هو «سينتييرو دي ليموني»، درب البغال القديم بين مايوري ومينوري. قبل أن يُشقّ طريق الساحل في القرن التاسع عشر، كان هو ببساطة الطريق من بلدة إلى أخرى. يستغرق ساعة، وربما تسعين دقيقة إن توقفتَ بقدر ما توقفتُ أنا: صعودًا أربعمئة درجة من الكنيسة الكبرى في مايوري، ثم على خط الارتفاع عبر قرية تورّه الصغيرة، مرورًا بكنيسة سان ميكيله، ثم نزولًا إلى مينوري بين أسوار البساتين. على الجانبين يتدلّى الليمون فوق الدرب بمستوى العين. لا أحد يمانع أن تنظر. والجميع يمانع أن تقطف.",
      },
    },
    {
      type: "p",
      text: {
        en: "Halfway along I am waved into a grove by a grower I will call Salvatore, who is seventy-one and farms terraces his great-grandfather farmed. He has about four hundred trees on a slope so steep that his land is taller than it is wide. He shows me how to judge a lemon, by weight rather than colour, and how to cut the stalk so it will not puncture its neighbours in the crate. The harvest runs from February to October, and every fruit leaves the grove on somebody’s shoulder. There is no other way down. A monorail cart has been tried on some properties. Mules are still used where the steps are wide enough.",
        ar: "في منتصف الدرب يلوّح لي مزارع لأدخل بستانه، سأسمّيه سالفاتوري، في الحادية والسبعين، يزرع مدرّجات زرعها جدّ أبيه. لديه نحو أربعمئة شجرة على منحدر من الشدّة بحيث إن أرضه أطول ارتفاعًا منها عرضًا. يُريني كيف يُحكم على الليمونة، بوزنها لا بلونها، وكيف يُقصّ العنق كي لا يثقب جاراتها في الصندوق. يمتد القطاف من فبراير إلى أكتوبر، وكل ثمرة تغادر البستان على كتف أحدهم. لا سبيل آخر للنزول. جُرِّبت في بعض الأملاك عربة على سكة أحادية. وما زالت البغال تُستعمل حيث يتّسع الدرج لها.",
      },
    },
    {
      type: "quote",
      text: {
        en: "People think we grow lemons. We look after walls. The lemons are how the walls pay us.",
        ar: "يظنّ الناس أننا نزرع الليمون. نحن نرعى الجدران. والليمون هو الطريقة التي تدفع بها الجدران أجرنا.",
      },
      cite: { en: "Salvatore, a grower above Minori", ar: "سالفاتوري، مزارع في أعالي مينوري" },
    },
    {
      type: "p",
      text: {
        en: "He means it literally. A terrace wall that is not repaired after a wet winter bulges, then bursts, and takes the terrace below with it. Much of the coast’s farmland has been abandoned since the 1950s, as children of growers found easier work in hotels, and the abandoned plots are where the landslides start. The lemon groves are, among other things, the drainage system and retaining structure of the entire shoreline. The towns below are safe roughly in proportion to how many old men are still willing to carry stone.",
        ar: "وهو يعنيها حرفيًا. جدار المدرّج الذي لا يُرمَّم بعد شتاء ماطر ينتفخ ثم ينفجر، ويأخذ معه المدرّج الذي تحته. وقد هُجر كثير من أراضي الساحل الزراعية منذ خمسينيات القرن الماضي، حين وجد أبناء المزارعين عملًا أيسر في الفنادق، ومن القطع المهجورة تبدأ الانهيارات الأرضية. بساتين الليمون هي، في جملة ما هي، شبكة تصريف الشاطئ كله وهيكله الساند. والبلدات في الأسفل آمنة بقدر عدد الشيوخ الذين ما زالوا راغبين في حمل الحجر، تقريبًا.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/the-lemon-terraces-of-amalfi/02.webp",
        alt: {
          en: "Terraced slopes with villas and stone retaining walls rising from the rocky shoreline of the Amalfi Coast, seen from the sea",
          ar: "منحدرات مدرّجة فيها فيلات وجدران حجرية ساندة ترتفع من الشاطئ الصخري لساحل أمالفي، كما تُرى من البحر",
        },
        caption: {
          en: "From the water the walls read as a single structure, holding the mountain off the shore.",
          ar: "من البحر تبدو الجدران بنيانًا واحدًا يمسك الجبل عن الشاطئ.",
        },
      },
    },
    { type: "h2", text: { en: "What it tastes like", ar: "ما مذاقه" } },
    {
      type: "p",
      text: {
        en: "In Minori the path delivers you, with some cunning, to the door of a pasticceria. The local invention is the delizia al limone, a dome of sponge filled and glazed with lemon cream, and it is as good as its reputation, particularly after four hundred steps. But the taste I remember is simpler. Salvatore’s wife brought out a plate of sfusato cut into thick rounds, dressed with oil, salt and torn mint, and a bowl of scialatielli, the short fresh pasta of the coast, tossed with zest and nothing much else. We ate under the pergola, in green light, with the sea visible in pieces between the leaves.",
        ar: "في مينوري يوصلك الدرب، بشيء من المكر، إلى باب محلّ حلويات. الابتكار المحلي هو «ديليتسيا أل ليموني»: قبة من الكعك الإسفنجي محشوّة ومكسوّة بكريمة الليمون، وهي بجودة سمعتها، خصوصًا بعد أربعمئة درجة. لكن الطعم الذي أذكره أبسط. أخرجت زوجة سالفاتوري طبقًا من السفوزاتو مقطَّعًا حلقات سميكة، متبَّلًا بالزيت والملح والنعناع الممزّق، ووعاءً من «شالاتييلي»، معكرونة الساحل الطازجة القصيرة، مقلَّبة ببشر القشرة ولا شيء يُذكر سواه. أكلنا تحت التعريشة، في ضوء أخضر، والبحر يظهر قطعًا بين الأوراق.",
      },
    },
    {
      type: "p",
      text: {
        en: "I asked him, because it seemed the obvious question, who would take over the grove. He shrugged in the direction of the coast road, where the afternoon traffic had backed up behind a tour bus. A nephew, maybe. A cooperative now buys the fruit at a protected price, and a few younger growers have come back, some of them leading visitors through the terraces to make the sums work. It is not a secure future, but it is a future.",
        ar: "سألته، إذ بدا السؤال بديهيًا، من سيتولّى البستان بعده. هزّ كتفيه باتجاه طريق الساحل، حيث تكدّس سير العصر خلف حافلة سياحية. ابن أخٍ ربما. تعاونيةٌ تشتري الثمار اليوم بسعر محميّ، وقد عاد بضعة مزارعين شباب، بعضهم يقود الزوار بين المدرّجات لتستقيم الحسابات. ليس مستقبلًا مضمونًا، لكنه مستقبل.",
      },
    },
    {
      type: "p",
      text: {
        en: "If you go, go in May, when the trees carry blossom and fruit at once and the whole path smells of zagara, the citrus flower. Start early, from the Maiori end, and carry water. Buy lemons from a doorway rather than a souvenir shop. And when you are back on a sunbed in Positano, glance up now and then at the ruled lines above the town, and consider what is holding everything in place.",
        ar: "إن ذهبتَ فاذهب في مايو، حين تحمل الأشجار الزهر والثمر معًا ويعبق الدرب كله برائحة «الزاغارا»، زهر الحمضيات. ابدأ باكرًا من جهة مايوري، واحمل ماءً. اشترِ الليمون من عتبة بيت لا من دكان تذكارات. وحين تعود إلى كرسيّ التشمّس في بوزيتانو، ارفع بصرك بين حين وآخر إلى الخطوط المسطّرة فوق البلدة، وتأمّل ما الذي يمسك كل شيء في مكانه.",
      },
    },
  ],
};

export default article;
