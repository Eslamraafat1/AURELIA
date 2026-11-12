import type { Article } from "@/lib/types";

const article: Article = {
  slug: "siwa-the-oasis-at-the-edge",
  title: {
    en: "Siwa, the Oasis at the Edge",
    ar: "سيوة، الواحة التي على الحافة",
  },
  subtitle: {
    en: "Nine hours west of Cairo, a town built of salt and mud keeps its own language, its own clock and its own idea of enough.",
    ar: "على بُعد تسع ساعات غرب القاهرة، بلدةٌ مبنية من الملح والطين تحتفظ بلغتها وساعتها وبمفهومها الخاص عن الكفاية.",
  },
  excerpt: {
    en: "The road from Marsa Matruh runs three hundred kilometres through nothing at all. Then the ground drops below sea level, and there are a quarter of a million palms.",
    ar: "يمتد الطريق من مرسى مطروح ثلاثمئة كيلومتر في فراغ تام، ثم تهبط الأرض تحت مستوى البحر، فإذا بربع مليون نخلة.",
  },
  category: "travel-stories",
  author: {
    name: { en: "Layla Mansour", ar: "ليلى منصور" },
    role: { en: "Contributing editor, North Africa", ar: "محررة مساهمة، شمال أفريقيا" },
  },
  date: "2026-10-22",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/siwa-the-oasis-at-the-edge/cover.webp",
    alt: {
      en: "Eroded mud-and-salt walls of the Shali fortress in low sunlight, with the town of Siwa and its palm groves beyond",
      ar: "جدران قلعة شالي المتآكلة المبنية من الطين والملح تحت شمس منخفضة، وخلفها بلدة سيوة وبساتين نخيلها",
    },
    caption: {
      en: "Shali, the old fortress town, melting slowly back into the hill it was built on.",
      ar: "شالي، البلدة الحصينة القديمة، وهي تذوب على مهل في التل الذي بُنيت فوقه.",
    },
  },
  destinationSlug: "siwa-oasis",
  relatedSlugs: ["the-case-for-going-slowly", "what-the-souk-teaches", "houses-carved-from-rock"],
  featured: true,
  body: [
    {
      type: "p",
      text: {
        en: "The bus leaves Marsa Matruh a little after seven, and for the first hour I keep expecting the landscape to begin. It doesn’t. The road to Siwa runs south-west for three hundred kilometres across a gravel plain so flat and so empty that the eye starts inventing things: a lake that is only heat, a town that turns out to be a single checkpoint with a water tank. There is one rest house, roughly halfway, where the tea comes in glasses and the driver prays beside the front wheel. Then, some four hours in, the plateau simply ends. The road tips over an escarpment, the temperature climbs, and below us the desert floor is dark green.",
        ar: "يغادر الباص مرسى مطروح بعد السابعة بقليل، وأظلّ طوال الساعة الأولى أنتظر أن يبدأ المشهد. لكنه لا يبدأ. يمضي الطريق إلى سيوة جنوبًا غربًا ثلاثمئة كيلومتر فوق سهل حصوي منبسط خالٍ إلى حدٍّ تبدأ معه العين في اختلاق الأشياء: بحيرة ليست إلا سرابًا، وبلدة يتبيّن أنها نقطة تفتيش وحيدة وخزّان ماء. في منتصف المسافة تقريبًا استراحة واحدة، يُقدَّم فيها الشاي في أكواب زجاجية ويصلّي السائق بجوار العجلة الأمامية. ثم، بعد نحو أربع ساعات، تنتهي الهضبة فجأة. ينحدر الطريق عن الجرف، ترتفع الحرارة، وتحتنا أرض الصحراء خضراء داكنة.",
      },
    },
    {
      type: "p",
      text: {
        en: "Siwa sits in a depression about eighteen metres below sea level, some fifty kilometres short of the Libyan border and a full day’s drive from Cairo. Water rises here on its own, from hundreds of springs, and it has been doing so long enough to grow a civilisation with its back to the Nile. The people are Amazigh; the language in the lanes is Siwi, which a Cairene understands about as well as I understand Welsh. Dates and olives are the economy. For most of its history the oasis was reached by camel caravan from the coast, and the asphalt road only arrived in the 1980s. You can still feel how recent that is.",
        ar: "تقع سيوة في منخفض ينخفض نحو ثمانية عشر مترًا عن مستوى سطح البحر، قبل الحدود الليبية بنحو خمسين كيلومترًا، وعلى مسيرة يوم كامل بالسيارة من القاهرة. الماء هنا يصعد من تلقاء نفسه، من مئات العيون، وقد فعل ذلك زمنًا يكفي لتنشأ حضارة تدير ظهرها للنيل. الأهالي أمازيغ، واللغة في الأزقة هي السيوية، التي يفهمها القاهري بقدر ما أفهم أنا الويلزية. التمر والزيتون هما الاقتصاد. ظلّت الواحة معظم تاريخها لا تُبلَغ إلا بقوافل الجمال من الساحل، ولم يصلها الطريق المرصوف إلا في ثمانينيات القرن الماضي. وما زال المرء يشعر بحداثة ذلك.",
      },
    },
    { type: "h2", text: { en: "A town that dissolves", ar: "بلدة تذوب" } },
    {
      type: "p",
      text: {
        en: "Every arrival ends at the foot of Shali. The fortress was founded in the early thirteenth century, when the oasis’s surviving families, worn down by raids, moved onto a single hill and walled themselves in. They built with kershef, the local material: blocks of salt cut from the lake shore, bound with mud that sets nearly as hard as cement. For seven centuries the town grew upward, four and five storeys, because nobody was permitted to build outside the wall. Kershef has one enemy. In 1926 it rained for three days, and Shali began to melt.",
        ar: "كل وصول ينتهي عند سفح شالي. تأسست القلعة في مطلع القرن الثالث عشر، حين لجأت الأسر الباقية في الواحة، وقد أنهكتها الغارات، إلى تلٍّ واحد وأحاطت نفسها بسور. بنوا بالكرشيف، مادة المكان: كتل من الملح تُقتطع من شاطئ البحيرة ويُلحَم بعضها ببعض بطين يتصلّب حتى يكاد يصير إسمنتًا. وعلى مدى سبعة قرون ارتفعت البلدة إلى أعلى، أربعة طوابق وخمسة، لأن البناء خارج السور لم يكن مسموحًا. وللكرشيف عدوٌّ واحد. في عام 1926 هطل المطر ثلاثة أيام، فبدأت شالي تذوب.",
      },
    },
    {
      type: "p",
      text: {
        en: "What is left looks less like a ruin than like something geological, a hive of rounded walls and blind doorways slumping into the slope. I climb it at the end of the afternoon with a boy named Yusuf, who is eleven and has appointed himself my guide on the strength of four English phrases. From the top the whole oasis is legible: the modern town in concrete and breeze block at our feet, the palm gardens beyond it, two long salt lakes flashing east and west, and after that the table mountains and the pale beginning of the Great Sand Sea. The old mosque’s chimney-shaped minaret is still in use. The call to prayer goes out without a loudspeaker, which I have not heard anywhere else in Egypt.",
        ar: "ما تبقّى لا يشبه الأطلال بقدر ما يشبه تكوينًا جيولوجيًا: خلية من الجدران المستديرة والأبواب العمياء تتهدّل على المنحدر. أصعدها آخر العصر مع صبيٍّ اسمه يوسف، في الحادية عشرة، نصّب نفسه دليلًا لي اعتمادًا على أربع عبارات إنجليزية. من القمة تُقرأ الواحة كلها: البلدة الحديثة بالخرسانة والطوب عند أقدامنا، ثم بساتين النخيل، ثم بحيرتان مالحتان طويلتان تلمعان شرقًا وغربًا، وبعد ذلك الجبال المسطّحة القمم وبداية بحر الرمال الأعظم الشاحبة. مئذنة المسجد العتيق، التي تشبه المدخنة، ما زالت مستعملة. يُرفع منها الأذان بلا مكبّر صوت، وهو ما لم أسمعه في أي مكان آخر في مصر.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/siwa-the-oasis-at-the-edge/01.webp",
        alt: {
          en: "A turquoise salt pool with white salt-crusted banks under a wide sky of scattered cloud in Siwa",
          ar: "بركة ملح فيروزية بضفاف بيضاء متكلّسة تحت سماء واسعة تتناثر فيها السحب في سيوة",
        },
        caption: {
          en: "The salt pools east of town: water so dense you cannot sink in it.",
          ar: "برك الملح شرق البلدة: ماء من الكثافة بحيث لا تستطيع الغوص فيه.",
        },
      },
    },
    { type: "h2", text: { en: "Salt, water, salt", ar: "ملح، ماء، ملح" } },
    {
      type: "p",
      text: {
        en: "The salt that built Shali is still being dug. East of town, on the flats beside Birket Zeitun, excavators have cut long rectangular trenches into the crust, and groundwater has filled them with a colour that looks edited: a chalky, swimming-pool turquoise with a rim of white crystals as sharp as broken glass. You float in it absurdly, knees and shoulders out of the water, unable to do anything as purposeful as swim. The brine stings every scratch you didn’t know you had. Afterwards your skin dries to a fine white frost, and the sensible thing is to drive straight to a spring.",
        ar: "الملح الذي بنى شالي ما زال يُستخرج. شرق البلدة، على السبخات المحاذية لبركة الزيتون، شقّت الحفّارات خنادق مستطيلة طويلة في القشرة، وملأتها المياه الجوفية بلون يبدو معدَّلًا: فيروزي طباشيري كلون المسابح، تحفّه بلورات بيضاء حادّة كالزجاج المكسور. تطفو فيه على نحو مضحك، ركبتاك وكتفاك خارج الماء، عاجزًا عن فعل جادٍّ كالسباحة. والماء المالح يلسع كل خدش لم تكن تعلم بوجوده. بعدها يجفّ جلدك عن صقيع أبيض ناعم، والتصرّف الحكيم أن تتجه مباشرة إلى إحدى العيون.",
      },
    },
    {
      type: "p",
      text: {
        en: "There are plenty to choose from. The famous one is Ain Juba, which everyone calls Cleopatra’s Spring, a stone-rimmed circle of green water with bubbles rising through it and, by mid-morning, a row of juice stalls around it. I prefer the unnamed ones inside the gardens, which are really irrigation tanks: a farmer opens the sluice, the water runs off down a mud channel to his date palms, and for the price of asking you may sit in the tank up to your neck while he works. Siwans divide their water by the hour, under rules older than anyone can date. A share in a spring is inherited, sold and argued over like land.",
        ar: "والعيون كثيرة. أشهرها عين جوبا، التي يسمّيها الجميع عين كليوباترا: دائرة من الماء الأخضر بحافة حجرية تتصاعد منها الفقاعات، ويحيط بها عند الضحى صفٌّ من أكشاك العصير. أما أنا فأفضّل العيون التي لا اسم لها داخل البساتين، وهي في حقيقتها أحواض ريّ: يفتح المزارع البوابة فيجري الماء في قناة طينية إلى نخيله، وبمجرد الاستئذان يمكنك الجلوس في الحوض حتى العنق وهو يعمل. يقتسم السيويون ماءهم بالساعة، وفق قواعد أقدم من أن يؤرّخها أحد. والحصة في العين تُورَّث وتُباع ويُتنازع عليها كالأرض تمامًا.",
      },
    },
    {
      type: "quote",
      text: {
        en: "Here the land is cheap. It is the hour of water that is expensive.",
        ar: "الأرض هنا رخيصة. الغالي هو ساعة الماء.",
      },
      cite: { en: "A date farmer in the gardens near Aghurmi", ar: "مزارع نخيل في البساتين قرب أغورمي" },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/siwa-the-oasis-at-the-edge/02.webp",
        alt: {
          en: "Dense date-palm gardens and low houses of Siwa seen from a rocky rise, with flat-topped desert hills on the horizon",
          ar: "بساتين نخيل كثيفة وبيوت واطئة في سيوة تُرى من مرتفع صخري، وعلى الأفق تلال صحراوية مسطّحة القمم",
        },
        caption: {
          en: "The gardens from above. Every palm belongs to someone, and so does every hour of the water beneath it.",
          ar: "البساتين من الأعلى. لكل نخلة صاحب، ولكل ساعة من الماء الذي تحتها صاحب أيضًا.",
        },
      },
    },
    { type: "h2", text: { en: "The oracle’s hill", ar: "تل العرّاف" } },
    {
      type: "p",
      text: {
        en: "Four kilometres east of Shali, on a second rock called Aghurmi, stand the remains of the Temple of the Oracle of Amun. It is the reason anyone outside the oasis ever heard of Siwa. In 331 BC Alexander, newly master of Egypt, marched here from the coast to put a question to the god; the ancient writers disagree about what he asked, and agree that he never told anyone the answer. The building is small, roofless and unguarded in any way that matters. I have it to myself for half an hour, standing in the inner chamber, looking through the doorway at palms that are the descendants of the palms he saw.",
        ar: "على بُعد أربعة كيلومترات شرق شالي، فوق صخرة ثانية اسمها أغورمي، تقوم بقايا معبد وحي آمون. وهو السبب الذي جعل أحدًا خارج الواحة يسمع بسيوة أصلًا. في عام 331 قبل الميلاد جاء الإسكندر، وقد صار لتوّه سيد مصر، سائرًا من الساحل ليطرح على الإله سؤالًا؛ اختلف المؤرخون القدماء في ما سأل عنه، واتفقوا على أنه لم يُخبر أحدًا بالجواب. المبنى صغير بلا سقف ولا حراسة تُذكر. أنفرد به نصف ساعة، واقفةً في الحجرة الداخلية، أنظر من فتحة الباب إلى نخيل هو من سلالة النخيل الذي رآه.",
      },
    },
    {
      type: "p",
      text: {
        en: "What moves me is less the legend than the scale. An empire-builder crossed eight days of desert for this: two rooms on a hill. Siwa has been at the end of the road for a very long time, and it has had practice at being unimpressed. Nobody hurries you into a shop. The donkey carts that were the only taxis a decade ago are giving way to motorised three-wheelers, but in the heat of the day the main square still empties so thoroughly that I can hear a date drop onto a tin roof.",
        ar: "ما يحرّكني ليس الأسطورة بقدر ما هو المقياس. باني إمبراطورية قطع ثمانية أيام من الصحراء من أجل هذا: غرفتان على تل. سيوة تقف عند نهاية الطريق منذ زمن بعيد جدًا، وقد تمرّست بألّا تنبهر. لا أحد يستعجلك لتدخل دكانًا. عربات الحمير التي كانت قبل عقد سيارات الأجرة الوحيدة تتراجع أمام المركبات ذات العجلات الثلاث، لكن الميدان الرئيسي ما زال يخلو في حرّ الظهيرة خلوًّا تامًا، حتى إنني أسمع تمرة تسقط على سقف من الصفيح.",
      },
    },
    {
      type: "p",
      text: {
        en: "On my last evening I go where everybody goes, to Fatnas, a spit of palms on the western lake. The water has drawn back in recent years and left a wide salt margin, grey and crazed like old porcelain. A man sells tea with lemongrass from a hut made of palm ribs. The sun goes down behind a flat-topped mountain on the far shore, the lake turns the colour of the inside of a shell, and for twenty minutes nobody at the dozen plastic tables says anything.",
        ar: "في مسائي الأخير أذهب إلى حيث يذهب الجميع: فطناس، لسان من النخيل في البحيرة الغربية. انحسر الماء في السنوات الأخيرة وخلّف هامشًا عريضًا من الملح، رماديًا متشققًا كالخزف القديم. رجل يبيع الشاي بحشيشة الليمون من كوخ مصنوع من جريد النخل. تغرب الشمس خلف جبل مسطّح القمة على الضفة البعيدة، وتتلوّن البحيرة بلون باطن الصدفة، وعلى مدى عشرين دقيقة لا ينطق أحد بكلمة عند الطاولات البلاستيكية الاثنتي عشرة.",
      },
    },
    {
      type: "p",
      text: {
        en: "Siwa is not untouched, and it would be dishonest to sell it that way. There are lodges now with plunge pools, and drainage water with nowhere to go is swelling the lakes and salting the gardens at their edges. But it remains a place organised around what it has rather than what visitors want, and that is rarer than emptiness. Go between October and April. Take the bus, at least one way, so that the nothing has time to work on you. And when the escarpment drops and the green appears, notice that you have stopped checking the time.",
        ar: "سيوة ليست بِكرًا لم تُمسّ، وليس من الأمانة تسويقها على هذا النحو. فيها اليوم نُزُل بأحواض سباحة خاصة، ومياه الصرف التي لا تجد لها مخرجًا تزيد البحيرات اتساعًا وتملّح البساتين عند أطرافها. لكنها تبقى مكانًا منظَّمًا حول ما يملكه لا حول ما يريده الزوار، وذلك أندر من الخلاء. اذهب بين أكتوبر وأبريل. واركب الباص، في اتجاه واحد على الأقل، ليأخذ الفراغ وقته في العمل عليك. وحين ينحدر الجرف ويظهر الأخضر، لاحظ أنك كففت عن النظر إلى الساعة.",
      },
    },
  ],
};

export default article;
