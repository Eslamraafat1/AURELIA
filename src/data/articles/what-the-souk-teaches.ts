import type { Article } from "@/lib/types";

const article: Article = {
  slug: "what-the-souk-teaches",
  title: {
    en: "What the Souk Teaches",
    ar: "ما يعلّمه السوق",
  },
  subtitle: {
    en: "The markets of Marrakech are not a maze to be solved. They are a school of attention, with lessons in getting lost, naming a price and watching a thing being made.",
    ar: "أسواق مراكش ليست متاهةً تُحَلّ. هي مدرسة في الانتباه، دروسها التيه وتسمية الثمن ومراقبة الشيء وهو يُصنع.",
  },
  excerpt: {
    en: "I went into the medina with a map and a list. Three days later I had lost both, bought almost nothing, and learned more than I had on any trip in years.",
    ar: "دخلتُ المدينة العتيقة بخريطة وقائمة. بعد ثلاثة أيام كنت قد أضعتهما معًا، ولم أشترِ شيئًا يُذكر، وتعلّمت أكثر مما تعلّمت في أي رحلة منذ سنوات.",
  },
  category: "culture",
  author: {
    name: { en: "Layla Mansour", ar: "ليلى منصور" },
    role: { en: "Contributing editor, North Africa", ar: "محررة مساهمة، شمال أفريقيا" },
  },
  date: "2026-03-05",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/what-the-souk-teaches/cover.webp",
    alt: {
      en: "A stallholder in the Marrakech souk leaning over sloping trays of dates, dried apricots, figs and nuts lit by bare bulbs, with woven baskets hanging above",
      ar: "بائع في سوق مراكش ينحني فوق صوانٍ مائلة من التمر والمشمش المجفف والتين والمكسّرات تضيئها مصابيح عارية، وفوقه سلال منسوجة معلّقة",
    },
    caption: {
      en: "A dried-fruit seller arranges his stall. Nothing here has a price tag, and that is the point.",
      ar: "بائع فواكه مجففة يرتّب بضاعته. لا شيء هنا عليه ملصق سعر، وذلك هو المقصود.",
    },
  },
  destinationSlug: "marrakech",
  relatedSlugs: ["siwa-the-oasis-at-the-edge", "a-table-in-the-spice-islands", "houses-carved-from-rock"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "The first lesson arrives within ten minutes, and it is that the map is useless. I walk north from Jemaa el-Fnaa into Souk Semmarine, the broad covered street where the medina’s commerce begins, with the route to the Ben Youssef Madrasa traced on my phone in a confident blue line. Sunlight comes through the slatted roof in bars. There are leather bags to the left, brass trays to the right, a boy pushing a handcart who shouts balak, mind out, and expects to be obeyed. Somewhere after the second fork the blue dot begins to drift through solid walls. I put the phone away, and the city improves immediately.",
        ar: "الدرس الأول يأتي في غضون عشر دقائق، ومفاده أن الخريطة لا تنفع. أمشي شمالًا من ساحة جامع الفنا إلى سوق السمّارين، الشارع المسقوف العريض الذي تبدأ منه تجارة المدينة العتيقة، وقد رسمتُ على هاتفي الطريق إلى مدرسة ابن يوسف بخط أزرق واثق. يتسلّل ضوء الشمس من السقف المشبّك خطوطًا. حقائب جلدية إلى اليسار، وصوانٍ نحاسية إلى اليمين، وصبيّ يدفع عربة يد ويصيح «بالاك»، أي أفسِح، وينتظر أن يُطاع. في موضعٍ ما بعد المفترق الثاني تبدأ النقطة الزرقاء تنجرف عبر الجدران المصمتة. أضع الهاتف في جيبي، فتتحسّن المدينة في الحال.",
      },
    },
    {
      type: "p",
      text: {
        en: "Marrakech’s souks are not one market but several dozen, each historically given over to a single trade and still, to a surprising degree, named for it. Smata is slippers: a tunnel of babouches in yellow, the traditional colour, and every other colour since. Haddadine is the blacksmiths, heard before it is seen. Cherratine is leather; Chouari is the woodworkers, and smells of cedar and thuya. The dyers’ quarter, Sebbaghine, hangs skeins of wet wool across the lane to dry, saffron and indigo and a red that drips. The logic is medieval and perfectly rational. If every coppersmith works on the same street, every buyer knows where to go, and nobody can charge much more than his neighbour.",
        ar: "أسواق مراكش ليست سوقًا واحدة بل عشرات، كلٌّ منها خُصِّص تاريخيًا لحرفة واحدة، وما زال، إلى حدٍّ مدهش، يحمل اسمها. السماطة للبلاغي: نفق من البلغات الصفراء، اللون التقليدي، ومن كل لون جاء بعده. والحدّادين للحدّادين، يُسمع قبل أن يُرى. والشرّاطين للجلد؛ والشواري للنجّارين، وتفوح منه رائحة الأرز والعرعار. وحيّ الصبّاغين ينشر شلل الصوف المبتلّ فوق الزقاق لتجفّ: زعفراني ونيلي وأحمر يقطر. المنطق من العصور الوسطى وهو معقول تمامًا. إذا عمل كل نحّاس في الشارع نفسه، عرف كل مشترٍ أين يذهب، ولم يستطع أحد أن يطلب أكثر كثيرًا من جاره.",
      },
    },
    { type: "h2", text: { en: "Lesson one: get lost properly", ar: "الدرس الأول: أتقِن التيه" } },
    {
      type: "p",
      text: {
        en: "There is a skill to being lost here, and it mostly consists of not minding. The medina is a walled city about three kilometres across. You cannot leave it by accident, and sooner or later every lane meets a gate or a minaret you recognise. So I learn to navigate the way residents do, by trade and by sound. Hammering means I am near Haddadine. The smell of fresh mint means Rahba Kedima, the old grain square, where the spice sellers stack their cones of cumin and ras el hanout and the women from the villages sell knitted caps from the pavement. When a man tells me, unprompted, that the street ahead is closed, I learn to thank him and keep walking. It is never closed.",
        ar: "للتيه هنا مهارة، وقوامها في الغالب ألّا تكترث. المدينة العتيقة مدينة مسوَّرة عرضها نحو ثلاثة كيلومترات. لا يمكنك أن تغادرها عن غير قصد، وكل زقاق يلتقي عاجلًا أو آجلًا ببابٍ أو مئذنة تعرفها. فأتعلّم أن أهتدي كما يهتدي السكان: بالحرفة وبالصوت. الطَّرق يعني أنني قرب الحدّادين. ورائحة النعناع الطازج تعني رحبة القديمة، ساحة الحبوب القديمة، حيث يكدّس العطّارون أهرام الكمّون ورأس الحانوت وتبيع نساء القرى القبّعات المحبوكة على الرصيف. وحين يخبرني رجل، دون أن أسأله، بأن الشارع أمامي مغلق، أتعلّم أن أشكره وأواصل المشي. فهو ليس مغلقًا أبدًا.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/what-the-souk-teaches/01.webp",
        alt: {
          en: "A narrow covered lane in the Marrakech souk with local shoppers walking beneath a shaft of daylight, past shuttered and open stalls",
          ar: "زقاق مسقوف ضيق في سوق مراكش يمشي فيه متسوّقون من أهل المدينة تحت عمود من ضوء النهار، بين دكاكين مغلقة وأخرى مفتوحة",
        },
        caption: {
          en: "Away from the display streets the souk is simply where the neighbourhood shops.",
          ar: "بعيدًا عن شوارع العرض، السوق ببساطة هو المكان الذي يتسوّق فيه أهل الحيّ.",
        },
      },
    },
    { type: "h2", text: { en: "Lesson two: a price is a conversation", ar: "الدرس الثاني: الثمن حديثٌ يُدار" } },
    {
      type: "p",
      text: {
        en: "I grew up with bargaining, in Alexandria, and I still arrive in Marrakech out of practice. Visitors tend to treat haggling either as a fight or as a tax. It is neither. In a souk the price of a thing is not a fact printed on a label; it is something two people arrive at, and the arriving is the point. The seller’s first figure is an opening remark. Yours should be too. You are expected to sit, to accept the glass of tea, to admire a tray you have no intention of buying, to talk about where you are from. My Egyptian Arabic and the merchant’s Darija overlap by about two thirds, and the missing third is where most of the laughing happens.",
        ar: "نشأتُ على المساومة، في الإسكندرية، ومع ذلك أصل إلى مراكش وقد صدئت مهارتي. يميل الزوار إلى التعامل مع المساومة إمّا كمعركة وإمّا كضريبة. وهي ليست هذه ولا تلك. في السوق، ثمن الشيء ليس حقيقةً مطبوعة على ملصق؛ هو ما يبلغه شخصان معًا، والبلوغ هو المقصود. الرقم الأول الذي يذكره البائع جملةٌ افتتاحية. وكذلك ينبغي أن يكون رقمك. المنتظَر منك أن تجلس، وأن تقبل كأس الشاي، وأن تُعجَب بصينية لا تنوي شراءها، وأن تتحدث عن بلدك. عاميّتي المصرية ودارجة التاجر تتقاطعان في نحو الثلثين، وفي الثلث الناقص يقع أغلب الضحك.",
      },
    },
    {
      type: "p",
      text: {
        en: "The rules, such as they are: never name a price for something you do not want, because an offer is a promise. Decide privately what the object is worth to you, and stop there. Walking away is permitted, and so is being called back. If you settle, you have both won, and it is poor manners to look as though you lost. A brass-seller in Attarine, a man with half-moon glasses and a ledger older than I am, put it more neatly than I can.",
        ar: "أما القواعد، إن صحّ أن تُسمّى قواعد: لا تذكر ثمنًا لشيء لا تريده، فالعرض وعد. قرّر في سرّك كم يساوي الشيء عندك، وقف عند ذلك. الانصراف مباح، وكذلك أن تُنادى فتعود. وإن اتفقتما فقد ربح كلاكما، ومن سوء الأدب أن تبدو كمن خسر. وقد صاغها بائع نحاس في العطّارين، رجل بنظارة نصف قمرية ودفتر حسابات أقدم مني، أوجز مما أستطيع.",
      },
    },
    {
      type: "quote",
      text: {
        en: "In the supermarket you pay and you leave, and nobody has met anybody. Here, even if you buy nothing, we have had tea.",
        ar: "في المتجر الكبير تدفع وتمضي، ولم يلتقِ أحد بأحد. أما هنا، فحتى إن لم تشترِ شيئًا، فقد شربنا الشاي معًا.",
      },
      cite: { en: "A brass merchant in Souk el Attarine", ar: "تاجر نحاس في سوق العطّارين" },
    },
    { type: "h2", text: { en: "Lesson three: watch it being made", ar: "الدرس الثالث: راقبه وهو يُصنع" } },
    {
      type: "p",
      text: {
        en: "The deeper you go, the less is for sale and the more is being made. Behind the display streets are the workshops, many of them in fondouks, the old caravanserais where merchants once stabled their camels on the ground floor and slept on the gallery above. Today each cell around the courtyard holds a craft. In one, a man is cutting zellige, chipping glazed tile into stars with a hammer whose edge he resharpens every few minutes. In another, a boy of perhaps fifteen is punching a pattern into a lantern, working from no drawing at all, his maâlem, his master, watching from a stool without comment.",
        ar: "كلما توغّلتَ قلّ المعروض للبيع وكثر ما يُصنع. خلف شوارع العرض تقع الورش، وكثير منها في الفنادق، الخانات القديمة التي كان التجار يربطون جمالهم في طابقها الأرضي وينامون في الرواق العلوي. واليوم تضمّ كل حجرة حول الفناء حرفة. في إحداها رجل يقطّع الزليج، ينقر البلاط المزجّج نجومًا بمطرقة يشحذ حدّها كل بضع دقائق. وفي أخرى فتى في الخامسة عشرة تقريبًا يثقّب زخرفة في فانوس، بلا أي رسم يعمل عليه، ومعلّمه يراقبه من مقعد صغير دون تعليق.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/what-the-souk-teaches/02.webp",
        alt: {
          en: "A craftsman in a cap sitting on a low stool in a dim medina workshop, painting a pierced white metal lantern by hand",
          ar: "حِرفيّ يعتمر قبعة ويجلس على مقعد واطئ في ورشة خافتة الإضاءة بالمدينة العتيقة، يطلي بيده فانوسًا معدنيًا أبيض مثقّبًا",
        },
        caption: {
          en: "A lantern gets its coat of paint in a medina workshop, a few metres from where it will be sold.",
          ar: "فانوس ينال طلاءه في ورشة بالمدينة العتيقة، على بُعد أمتار من المكان الذي سيُباع فيه.",
        },
      },
    },
    {
      type: "p",
      text: {
        en: "I spend most of an afternoon in Haddadine watching a smith make a window grille. He heats a rod in a forge the size of a washing-up bowl, bends it around a jig into a scroll, checks it against the last one by eye, and drops it hissing into a bucket. Forty scrolls for one window. He has been doing this since he was twelve; his father had the same workshop. He is not sentimental about it. Factory grilles from Casablanca are cheaper, his sons work in a hotel and a phone shop, and when he stops, the forge will probably sell tea. But for now the thing I could buy in the display street has a maker, an hour and a sound.",
        ar: "أقضي معظم عصرٍ في الحدّادين أراقب حدّادًا يصنع شبّاكًا من الحديد المشغول. يحمّي قضيبًا في كور بحجم طست الغسيل، ويلويه حول قالب حتى يصير حلزونًا، ويطابقه بعينه على سابقه، ثم يلقيه في سطل فيفحّ. أربعون حلزونًا لنافذة واحدة. يفعل ذلك منذ كان في الثانية عشرة؛ وكانت الورشة نفسها لأبيه. وهو لا يتعامل مع الأمر بعاطفة. شبابيك المصانع القادمة من الدار البيضاء أرخص، وولداه يعملان في فندق وفي محلّ هواتف، وحين يتوقف هو فالأرجح أن يبيع الكور شايًا. لكن إلى الآن، للشيء الذي أستطيع شراءه في شارع العرض صانعٌ وساعةٌ وصوت.",
      },
    },
    {
      type: "p",
      text: {
        en: "That is what the souk taught me, in the end: that an object can still be the visible end of a long chain of people, and that buying it can be a way of meeting them. I came home with one small brass tray, for which I certainly overpaid, and a pair of yellow babouches that I haggled over for twenty enjoyable minutes. On the last evening I walked back through Semmarine as the shutters came down. The handcart boy shouted balak. I stepped aside without looking up, like someone who lived there.",
        ar: "هذا ما علّمني إياه السوق في النهاية: أن الشيء يمكن أن يبقى الطرف الظاهر من سلسلة طويلة من الناس، وأن شراءه قد يكون طريقة للقائهم. عدتُ إلى بيتي بصينية نحاسية صغيرة دفعتُ فيها بلا شك أكثر مما تستحق، وبزوج من البلغات الصفراء ساومتُ عليه عشرين دقيقة ممتعة. في المساء الأخير عدتُ عبر السمّارين والمصاريع تُنزَل. صاح صبيّ العربة «بالاك». فتنحّيتُ دون أن أرفع رأسي، كمن يسكن هناك.",
      },
    },
  ],
};

export default article;
