import type { Article } from "@/lib/types";

const article: Article = {
  slug: "kyoto-in-the-quiet-hours",
  title: {
    en: "Kyoto in the Quiet Hours",
    ar: "كيوتو في ساعاتها الهادئة",
  },
  subtitle: {
    en: "A practical guide to the city before nine and after dusk, when the temples belong to sweepers, crows and whoever got up early.",
    ar: "دليل عملي إلى المدينة قبل التاسعة وبعد الغروب، حين تعود المعابد إلى الكنّاسين والغربان ومن استيقظ باكرًا.",
  },
  excerpt: {
    en: "Kyoto is not too crowded. It is too crowded between ten and four, in six or seven places. Rearrange your day and you get a different city.",
    ar: "كيوتو ليست مزدحمة أكثر مما يُحتمل. هي مزدحمة بين العاشرة والرابعة، في ستة أماكن أو سبعة. أعد ترتيب يومك تحصل على مدينة أخرى.",
  },
  category: "guides",
  author: {
    name: { en: "Marit Solheim", ar: "ماريت سولهايم" },
    role: { en: "Photographer and editor-at-large", ar: "مصوّرة ومحررة متجوّلة" },
  },
  date: "2026-09-10",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/kyoto-in-the-quiet-hours/cover.webp",
    alt: {
      en: "An empty stone-paved street in Gion lined with dark wooden machiya townhouses, bamboo blinds and a single red lantern",
      ar: "شارع خالٍ مرصوف بالحجر في غيون تصطف على جانبيه بيوت الماتشيا الخشبية الداكنة بستائر الخيزران وفانوس أحمر وحيد",
    },
    caption: {
      en: "Gion with nobody in it: the blinds are down, the stone is dry and the day has not started.",
      ar: "غيون بلا أحد: الستائر مسدلة والحجر جافّ والنهار لم يبدأ بعد.",
    },
  },
  destinationSlug: "kyoto",
  relatedSlugs: ["the-case-for-going-slowly", "chasing-blue-hour-in-iceland", "houses-carved-from-rock"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "The complaint about Kyoto is always the same, and it is always true at eleven in the morning on the slope below Kiyomizu-dera. The lanes are solid with people, the buses are full by the second stop, and the thing you crossed the world to see is visible mainly through other people’s phones. But the complaint describes a timetable, not a city. Kyoto has some 1,600 temples and a population that mostly goes to work. The crush is concentrated in half a dozen places during six hours of the day. I have spent four trips learning to live in the other eighteen, and this is how I would spend them.",
        ar: "الشكوى من كيوتو هي نفسها دائمًا، وهي صحيحة دائمًا في الحادية عشرة صباحًا على المنحدر أسفل معبد كيوميزو-ديرا. الأزقة مكتظة بالناس، والحافلات تمتلئ عند المحطة الثانية، وما قطعتَ العالم لتراه لا يظهر لك إلا عبر هواتف الآخرين. لكن الشكوى تصف جدولًا زمنيًا لا مدينة. في كيوتو نحو 1600 معبد، وسكّان يذهب معظمهم إلى أعمالهم. الزحام يتركّز في ستة أماكن خلال ست ساعات من النهار. أمضيتُ أربع رحلات أتعلّم العيش في الساعات الثماني عشرة الأخرى، وهكذا كنت سأقضيها.",
      },
    },
    { type: "h2", text: { en: "Before the gates: 5:30 to 9:00", ar: "قبل فتح الأبواب: من 5:30 إلى 9:00" } },
    {
      type: "p",
      text: {
        en: "Two of the most visited sights in Japan have no closing time. Fushimi Inari, the shrine with the tunnels of vermilion torii, is open all night, and at six on a weekday morning the mountain path holds a few joggers, a priest and the smell of wet cedar. Take the JR Nara line two stops from Kyoto Station to Inari; the first trains run around five. Walk past the point where most visitors turn round, at the Yotsutsuji crossing, and do the full loop over the summit. It takes about two hours, and you will be coming down just as the tour groups start up.",
        ar: "اثنان من أكثر المعالم زيارةً في اليابان لا موعد لإغلاقهما. فوشيمي إيناري، المزار ذو أنفاق بوابات التوري القرمزية، مفتوح طوال الليل، وفي السادسة من صباح يوم عمل لا تجد على درب الجبل سوى بضعة عدّائين وكاهن ورائحة الأرز المبتلّ. اركب خط «جيه آر نارا» محطتين من محطة كيوتو إلى إيناري؛ أولى القطارات تنطلق قرابة الخامسة. تجاوز النقطة التي يعود عندها أغلب الزوار، عند تقاطع يوتسوتسوجي، وأكمل الحلقة كاملةً فوق القمة. تستغرق نحو ساعتين، وستكون في طريق النزول حين تبدأ المجموعات السياحية بالصعود.",
      },
    },
    {
      type: "p",
      text: {
        en: "The other is Kiyomizu-dera, which opens at six, every day of the year. Approach it by Ninenzaka and Sannenzaka, the two stepped lanes that are impassable by midday. At dawn the shutters are down, somebody is hosing the flagstones, and the only sound is your own shoes. From the temple’s wooden stage the city lies under a low band of mist with the western hills behind it. Afterwards, walk north through Maruyama Park to Yasaka Shrine and you are in Gion by eight, hours before it wakes.",
        ar: "والثاني معبد كيوميزو-ديرا، الذي يفتح في السادسة كل يوم من أيام السنة. اقترب منه عبر نينينزاكا وسانينزاكا، الزقاقين المدرّجين اللذين يتعذّر عبورهما عند الظهيرة. عند الفجر تكون مصاريع الدكاكين مغلقة، وأحدهم يرشّ بلاط الحجر بالخرطوم، ولا صوت إلا وقع حذائك. من الشرفة الخشبية للمعبد تبدو المدينة تحت شريط منخفض من الضباب وخلفها التلال الغربية. بعدها امشِ شمالًا عبر حديقة ماروياما إلى مزار ياساكا، فتبلغ غيون في الثامنة، قبل أن يستيقظ بساعات.",
      },
    },
    {
      type: "p",
      text: {
        en: "Gion in the early morning is the district at its most honest: a working neighbourhood of teahouses with their bamboo blinds lowered, delivery bicycles, and the Shirakawa canal running clear under the willows on Shinbashi-dori. Keep to the public streets. Several of the private lanes off Hanamikoji are now closed to visitors, with signs and fines, after years of people chasing geiko for photographs. It is a reasonable rule, and at this hour there is nobody to chase anyway.",
        ar: "غيون في الصباح الباكر هو الحيّ في أصدق حالاته: حيٌّ عاملٌ من بيوت الشاي بستائر الخيزران المسدلة، ودرّاجات التوصيل، وقناة شيراكاوا تجري صافيةً تحت أشجار الصفصاف في شارع شينباشي-دوري. التزم الشوارع العامة. فكثير من الأزقة الخاصة المتفرعة من هاناميكوجي بات مغلقًا أمام الزوار، بلافتات وغرامات، بعد سنوات من ملاحقة الناس لفتيات الغيكو طلبًا للصور. وهي قاعدة معقولة، وفي هذه الساعة لا أحد هنا لتلاحقه أصلًا.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/kyoto-in-the-quiet-hours/01.webp",
        alt: {
          en: "Thick green moss covering the ground and the exposed roots of trees on a slope in the garden of Ginkaku-ji",
          ar: "طحلب أخضر كثيف يكسو الأرض وجذور الأشجار الظاهرة على منحدر في حديقة معبد غينكاكو-جي",
        },
        caption: {
          en: "The moss at Ginkaku-ji, best seen in the first half hour, while it is still wet.",
          ar: "الطحلب في غينكاكو-جي، وأجمل ما يكون في نصف الساعة الأولى، وهو لا يزال نديًّا.",
        },
      },
    },
    { type: "h2", text: { en: "The middle of the day: go north, or go indoors", ar: "منتصف النهار: اتجه شمالًا، أو ادخل" } },
    {
      type: "p",
      text: {
        en: "Be at the gate of Ginkaku-ji, the Silver Pavilion, when it opens at half past eight (nine in winter). The pavilion itself was never silvered, and it is not the point. The point is the garden behind it, a hillside of moss in forty shades that the gardeners sweep by hand with twig brooms. From there the Philosopher’s Path follows a narrow canal south for two kilometres to Nanzen-ji, whose enormous gate and red-brick Meiji aqueduct are free to walk under at any hour.",
        ar: "كن عند بوابة غينكاكو-جي، الجناح الفضي، حين يفتح في الثامنة والنصف (التاسعة شتاءً). الجناح نفسه لم يُكسَ بالفضة قط، وليس هو المقصود. المقصود هو الحديقة خلفه: سفح من الطحلب بأربعين درجة من الأخضر، يكنسه البستانيون بأيديهم بمكانس من الأغصان. من هناك يسير «درب الفيلسوف» بمحاذاة قناة ضيقة جنوبًا مسافة كيلومترين حتى نانزين-جي، الذي يمكنك المرور تحت بوابته الهائلة وقناطره المائية المبنية بالطوب الأحمر من عصر ميجي مجّانًا في أي ساعة.",
      },
    },
    {
      type: "p",
      text: {
        en: "By ten the famous places have filled, and the thing to do is leave them. Kyoto’s crowds are remarkably obedient to the guidebooks: a twenty-minute subway ride north, the Zen complex of Daitoku-ji has two dozen sub-temples, a handful of them open, and I have sat alone on the veranda of Zuiho-in for half an hour in cherry-blossom week. Shimogamo Shrine stands in Tadasu-no-Mori, a strip of old-growth forest inside the city where the temperature drops two degrees at the first torii. Or retreat to a kissaten, one of the dark-panelled coffee houses that survive around Sanjo and Teramachi, for thick toast, a boiled egg and jazz at low volume.",
        ar: "عند العاشرة تكون الأماكن المشهورة قد امتلأت، والصواب أن تغادرها. حشود كيوتو مطيعة للكتب السياحية على نحو لافت: على بُعد عشرين دقيقة بالمترو شمالًا، يضمّ مجمّع دايتوكو-جي لطائفة الزِن نحو عشرين معبدًا فرعيًا، قليل منها مفتوح، وقد جلستُ وحدي على شرفة زويهو-إن نصف ساعة في أسبوع تفتّح الكرز. ويقوم مزار شيموغامو في تاداسو-نو-موري، شريط من الغابة المعمّرة داخل المدينة تنخفض فيه الحرارة درجتين عند أول بوابة توري. أو انسحب إلى «كيساتين»، أحد المقاهي ذات الألواح الخشبية الداكنة التي ما زالت حيّة حول سانجو وتيراماتشي، لتتناول خبزًا محمّصًا سميكًا وبيضة مسلوقة على أنغام جاز خافت.",
      },
    },
    {
      type: "p",
      text: {
        en: "If you must see the bamboo grove at Arashiyama, and it is worth seeing, treat it like Fushimi Inari and go at first light. By seven the path is a corridor of green shade with the stems knocking together overhead. By ten it is a queue. Then walk on, away from the station, to the thatched gate of Gio-ji and its small moss garden, where most of the crowd never arrives.",
        ar: "وإن كان لا بدّ من رؤية غابة الخيزران في أراشيياما، وهي جديرة بالرؤية، فعاملها معاملة فوشيمي إيناري واذهب مع أول الضوء. في السابعة يكون الدرب ممرًّا من الظل الأخضر تتقارع السيقان فوقه. وفي العاشرة يصير طابورًا. ثم واصل المشي، مبتعدًا عن المحطة، إلى البوابة المسقوفة بالقش لمعبد غيو-جي وحديقة طحالبه الصغيرة، حيث لا يصل معظم الحشد أبدًا.",
      },
    },
    {
      type: "quote",
      text: {
        en: "A garden that has been looked at by three thousand people since breakfast is tired. Come when it has slept.",
        ar: "الحديقة التي نظر إليها ثلاثة آلاف إنسان منذ الفطور تكون متعبة. تعالَ إليها بعد أن تنام.",
      },
      cite: { en: "A gardener at a sub-temple in northern Kyoto", ar: "بستاني في معبد فرعي شمال كيوتو" },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/kyoto-in-the-quiet-hours/02.webp",
        alt: {
          en: "The red-brick arches of the Suirokaku aqueduct at Nanzen-ji, weathered and mossy, among green maple trees with nobody on the path",
          ar: "عقود قناة سويروكاكو المائية المبنية بالطوب الأحمر في نانزين-جي، وقد علاها القِدم والطحلب، بين أشجار القيقب الخضراء ولا أحد على الدرب",
        },
        caption: {
          en: "The Meiji-era aqueduct at Nanzen-ji, free to walk under at any hour and empty at most of them.",
          ar: "القناة المائية من عصر ميجي في نانزين-جي: المرور تحتها مجّاني في أي ساعة، وهي خالية في معظم الساعات.",
        },
      },
    },
    { type: "h2", text: { en: "After dusk: the river and the lanterns", ar: "بعد الغروب: النهر والفوانيس" } },
    {
      type: "p",
      text: {
        en: "Most temples shut at five, and the day-trippers leave with the light. This is when the Kamo River comes into its own. Between Sanjo and Shijo bridges people sit along the embankment in evenly spaced pairs, a custom so reliable that sociologists have written about it. Further north, at Demachiyanagi, where the Takano and Kamo rivers meet, you can cross the water on stepping stones cut in the shape of turtles. Buy something from a bakery, sit on the bank, and watch the herons work the shallows as the hills go from green to ink.",
        ar: "تغلق أغلب المعابد في الخامسة، ويرحل زوار اليوم الواحد مع الضوء. عندها يأخذ نهر كامو مكانته. بين جسرَي سانجو وشيجو يجلس الناس على الضفة أزواجًا تفصل بينهم مسافات متساوية، عادةٌ من الانتظام بحيث كتب عنها علماء الاجتماع. وإلى الشمال، عند ديماتشي-ياناغي، حيث يلتقي نهرا تاكانو وكامو، يمكنك عبور الماء على أحجار منحوتة على هيئة سلاحف. اشترِ شيئًا من مخبز، واجلس على الضفة، وراقب طيور البلشون تفتّش في المياه الضحلة فيما تتحوّل التلال من الأخضر إلى لون الحبر.",
      },
    },
    {
      type: "p",
      text: {
        en: "Yasaka Shrine keeps its lanterns lit all night and never locks its gates; walk through at nine and it is yours. Pontocho, the alley of restaurants one block from the river, is narrow enough to touch both sides, and best simply walked. If you eat there, eat late. And then go to bed, because the alarm is set for five.",
        ar: "مزار ياساكا يُبقي فوانيسه مضاءة طوال الليل ولا يوصد أبوابه أبدًا؛ اعبره في التاسعة مساءً فيكون لك وحدك. وبونتوتشو، زقاق المطاعم على بُعد شارع واحد من النهر، ضيّق حتى لتلمس جانبيه معًا، وخير ما تفعله فيه أن تمشيه فحسب. وإن أكلتَ هناك فليكن ذلك في ساعة متأخرة. ثم اذهب إلى فراشك، فالمنبّه مضبوط على الخامسة.",
      },
    },
    {
      type: "p",
      text: {
        en: "A few practical notes. Stay somewhere central, near the Keihan line or the Karasuma subway, and avoid the buses, which are slow and overfull; a rented bicycle is faster than all of them on Kyoto’s flat grid. Come in early December, when the last maples are still red and hotel prices fall, or in the damp green weeks of June. Carry coins for temple admissions, usually 500 to 1,000 yen. And accept, in advance, that you will not see everything. Kyoto has been rewarding people who see less, more slowly, for about twelve hundred years.",
        ar: "ملاحظات عملية قليلة. أقم في مكان مركزي، قرب خط كيهان أو مترو كاراسوما، وتجنّب الحافلات، فهي بطيئة ومكتظة؛ والدراجة المستأجرة أسرع منها جميعًا على شبكة كيوتو المنبسطة. تعالَ في أوائل ديسمبر، حين تكون آخر أشجار القيقب ما زالت حمراء وتنخفض أسعار الفنادق، أو في أسابيع يونيو الخضراء الرطبة. احمل نقودًا معدنية لرسوم دخول المعابد، وهي عادةً بين 500 و1000 ين. واقبل سلفًا أنك لن ترى كل شيء. فكيوتو تكافئ من يرى أقلّ وعلى مهل منذ نحو ألف ومئتي عام.",
      },
    },
  ],
};

export default article;
