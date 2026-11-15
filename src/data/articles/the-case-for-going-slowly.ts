import type { Article } from "@/lib/types";

const article: Article = {
  slug: "the-case-for-going-slowly",
  title: {
    en: "The Case for Going Slowly",
    ar: "في الدفاع عن السفر المتمهّل",
  },
  subtitle: {
    en: "Fewer places, longer stays, one thing a day. An argument, with evidence from a river in Laos and a park full of deer, for doing less on purpose.",
    ar: "أماكن أقلّ، وإقامات أطول، وشيء واحد في اليوم. مرافعة، بشواهد من نهرٍ في لاوس وحديقةٍ تعجّ بالغزلان، من أجل أن نفعل أقلّ عن قصد.",
  },
  excerpt: {
    en: "The most valuable thing I have learned in twenty years of travelling for a living is also the least marketable: stay put.",
    ar: "أثمن ما تعلّمته في عشرين عامًا من السفر مهنةً هو أيضًا أقلّه قابليةً للتسويق: ابقَ حيث أنت.",
  },
  category: "inspiration",
  author: {
    name: { en: "Chiara Bellandi", ar: "كيارا بيلاندي" },
    role: { en: "Senior writer, Mediterranean", ar: "كاتبة أولى، حوض المتوسط" },
  },
  date: "2026-08-06",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/the-case-for-going-slowly/cover.webp",
    alt: {
      en: "Long wooden slow boats with painted roofs moored side by side below a rocky bank of the Mekong at Pakbeng in late sunlight",
      ar: "قوارب خشبية طويلة بطيئة ذات سقوف ملوّنة راسية جنبًا إلى جنب أسفل ضفة صخرية لنهر الميكونغ في باكبينغ تحت شمس الأصيل",
    },
    caption: {
      en: "The slow boats tied up for the night at Pakbeng, halfway to Luang Prabang.",
      ar: "القوارب البطيئة مربوطة للمبيت في باكبينغ، في منتصف الطريق إلى لوانغ برابانغ.",
    },
  },
  relatedSlugs: ["kyoto-in-the-quiet-hours", "the-lemon-terraces-of-amalfi", "siwa-the-oasis-at-the-edge"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "Some years ago I took the slow boat down the Mekong from the Thai border to Luang Prabang. It takes two days to cover a distance a plane manages in under an hour. The boat is long, narrow and wooden, with a diesel engine at the back and rows of seats salvaged from minibuses. It stops for the night at Pakbeng, a one-street village, because the river is too full of rocks to run in the dark. For the first three hours I was restless to the point of anger. I had a book I did not read and a list of things to do on arrival that I kept revising. Then, somewhere around noon, with the brown water sliding past and a man on the bank casting a net, I ran out of impatience. It simply came to an end, like a road.",
        ar: "قبل سنوات ركبتُ القارب البطيء في نهر الميكونغ من الحدود التايلاندية إلى لوانغ برابانغ. يقطع في يومين مسافةً تجتازها الطائرة في أقلّ من ساعة. القارب طويل ضيق من الخشب، في مؤخرته محرّك ديزل وفيه صفوف مقاعد منتزعة من حافلات صغيرة. ويتوقف للمبيت في باكبينغ، قرية من شارع واحد، لأن النهر أكثر صخورًا من أن يُسلَك في الظلام. في الساعات الثلاث الأولى كنت ضجرة إلى حدّ الغضب. كان معي كتاب لم أقرأه وقائمة بما سأفعله عند الوصول أعدّلها مرة بعد مرة. ثم، قرابة الظهر، والماء البنّي ينساب وعلى الضفة رجل يرمي شبكته، نفد ما عندي من قلّة الصبر. انتهى ببساطة، كما ينتهي طريق.",
      },
    },
    {
      type: "p",
      text: {
        en: "I have thought about that moment more than about most of the monuments I have been paid to visit. What ended on the boat was not boredom. It was the habit of treating a journey as a queue of items to be cleared, and I had not known I had it until it stopped. This essay is an attempt to argue, as plainly as I can, that the habit is the problem with how most of us travel, and that the cure is neither expensive nor complicated. It is mainly a matter of arithmetic.",
        ar: "فكّرتُ في تلك اللحظة أكثر مما فكّرت في معظم المعالم التي تقاضيتُ أجرًا لأزورها. ما انتهى على القارب لم يكن الملل. كان عادةَ التعامل مع الرحلة كطابور من البنود ينبغي الفراغ منها، ولم أكن أعلم أنها فيّ حتى توقفت. هذه المقالة محاولة لأن أحتجّ، بأوضح ما أستطيع، بأن تلك العادة هي علّة الطريقة التي يسافر بها أكثرنا، وأن علاجها ليس مكلفًا ولا معقّدًا. هو في معظمه مسألة حساب.",
      },
    },
    { type: "h2", text: { en: "The arithmetic of a week", ar: "حساب الأسبوع" } },
    {
      type: "p",
      text: {
        en: "Take seven days. The standard itinerary puts three or four places into them. Each move costs most of a day once you count packing, checking out, transit, finding the new door and working out where to eat. So a week with three bases contains perhaps four days of actually being anywhere, and each of those days is a first day: the day of orientation, of the famous sight, of the restaurant chosen from a list. You never reach the second day, which is the day you go back to the café and are recognised, or the third, when you stop carrying the map.",
        ar: "خذ سبعة أيام. البرنامج المعتاد يحشو فيها ثلاثة أماكن أو أربعة. كل انتقال يكلّف معظم يوم إذا حسبتَ حزم الحقائب وتسليم الغرفة والطريق والبحث عن الباب الجديد ومعرفة أين تأكل. فالأسبوع ذو القواعد الثلاث فيه ربما أربعة أيام تكون فيها حقًّا في مكانٍ ما، وكل يوم منها يومٌ أول: يوم التعرّف، ويوم المَعلم المشهور، ويوم المطعم المختار من قائمة. لا تبلغ اليوم الثاني أبدًا، وهو اليوم الذي تعود فيه إلى المقهى فيعرفونك، ولا الثالث، حين تكفّ عن حمل الخريطة.",
      },
    },
    {
      type: "p",
      text: {
        en: "Places do not give themselves up on first days. Luang Prabang, when I finally stepped off that boat, has a first day like anywhere else: the temple with the sweeping roofs, the climb up Mount Phousi at sunset with two hundred other people. It was on the fourth morning that I got up in the dark for no reason, walked to the end of the peninsula where the Nam Khan meets the Mekong, and watched the monks collect alms along a side street with nobody photographing them, the only sounds bare feet and the lids of rice baskets. Nothing about that was hidden. It simply needed me to have been there long enough to stop looking for it.",
        ar: "الأماكن لا تبوح بنفسها في الأيام الأولى. لوانغ برابانغ، حين نزلتُ أخيرًا من ذلك القارب، لها يومٌ أول كأي مكان: المعبد ذو السقوف المنسدلة، وصعود جبل فوسي عند الغروب مع مئتي شخص آخرين. وفي الصباح الرابع نهضتُ في العتمة بلا سبب، ومشيتُ إلى طرف شبه الجزيرة حيث يلتقي نهر نام خان بالميكونغ، وراقبتُ الرهبان يجمعون الصدقات في شارع جانبي لا يصوّرهم فيه أحد، ولا صوت إلا وقع الأقدام الحافية وأغطية سلال الأرز. لم يكن في ذلك شيء مخفيّ. كان يحتاج فقط إلى أن أكون قد أقمتُ هناك زمنًا يكفي لأكفّ عن البحث عنه.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/the-case-for-going-slowly/01.webp",
        alt: {
          en: "A line of monks in orange robes receiving alms at dawn along a brick pavement beside a white temple wall in Luang Prabang",
          ar: "صفّ من الرهبان بأرديتهم البرتقالية يتلقّون الصدقات فجرًا على رصيف من الطوب بمحاذاة سور معبد أبيض في لوانغ برابانغ",
        },
        caption: {
          en: "The morning alms round in Luang Prabang. Watch from across the street, and leave the flash off.",
          ar: "جولة الصدقات الصباحية في لوانغ برابانغ. راقبها من الجهة المقابلة للشارع، وأطفئ الفلاش.",
        },
      },
    },
    { type: "h2", text: { en: "What the day-trippers miss", ar: "ما يفوت زوّار اليوم الواحد" } },
    {
      type: "p",
      text: {
        en: "Nara is the clearest example I know. It is forty-five minutes by train from Kyoto, and almost everyone sees it as a day trip: off the train at ten, the Great Buddha, a photograph with a deer, back by five. I once stayed three nights instead. At six in the evening the park emptied as if a plug had been pulled. The deer, no longer performing for crackers, lay down in the long grass under the cedars. I walked up to the wooden balcony of Nigatsu-do, which never closes, and watched the lights come on across the basin with two students and a cat. In the morning there was mist between the stone lanterns on the path to Kasuga shrine, and the only other person was a priest with a broom. It was the same Nara. It was not the same visit.",
        ar: "نارا أوضح مثال أعرفه. تبعد خمسًا وأربعين دقيقة بالقطار عن كيوتو، ويراها الجميع تقريبًا في رحلة يوم واحد: نزول من القطار في العاشرة، ثم تمثال بوذا العظيم، وصورة مع غزال، والعودة في الخامسة. أقمتُ فيها مرةً ثلاث ليالٍ. في السادسة مساءً فرغت الحديقة كأن سدادةً نُزعت. والغزلان، وقد كفّت عن الاستعراض طلبًا للبسكويت، استلقت في العشب الطويل تحت أشجار الأرز. صعدتُ إلى الشرفة الخشبية لقاعة نيغاتسو-دو، التي لا تُغلَق أبدًا، وراقبتُ الأضواء تشتعل في الحوض كله مع طالبين وقطة. وفي الصباح كان الضباب بين الفوانيس الحجرية على الدرب إلى مزار كاسوغا، ولم يكن هناك سواي إلا كاهن يحمل مكنسة. كانت نارا نفسها. ولم تكن الزيارة نفسها.",
      },
    },
    {
      type: "quote",
      text: {
        en: "We do not remember itineraries. We remember the afternoon when nothing was planned and something happened.",
        ar: "نحن لا نتذكّر برامج الرحلات. نتذكّر العصر الذي لم يكن فيه شيء مخطَّط، ثم حدث شيء.",
      },
    },
    {
      type: "p",
      text: {
        en: "There is an honest objection, and I want to meet it. Most people have two or three weeks of holiday a year, and a long-haul ticket costs what it costs. If you may never come back, is it not reasonable to see as much as you can? I used to think so. But seeing is not the same as collecting, and I notice that the trips my friends describe with the most feeling are almost never the ones with the most stops. They are the week in one valley, the ten days on one island. A place visited for four nights becomes part of your life. Four places visited for one night each become a slideshow.",
        ar: "ثمة اعتراض وجيه، وأريد أن أواجهه. لمعظم الناس أسبوعان أو ثلاثة من الإجازة في السنة، وتذكرة الرحلة البعيدة ثمنها ما هو. فإن كنتَ قد لا تعود أبدًا، أليس معقولًا أن ترى أكثر ما تستطيع؟ كنتُ أظنّ ذلك. لكن الرؤية غير الجمع، وألاحظ أن الرحلات التي يصفها أصدقائي بأكبر قدر من الشعور تكاد لا تكون أبدًا أكثرها محطات. هي الأسبوع في وادٍ واحد، والأيام العشرة في جزيرة واحدة. المكان الذي تزوره أربع ليالٍ يصير جزءًا من حياتك. والأماكن الأربعة التي تزور كلًّا منها ليلةً واحدة تصير عرض شرائح.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/the-case-for-going-slowly/02.webp",
        alt: {
          en: "A stepped lane between honey-coloured stone houses with green shutters and potted plants in Fornalutx, Mallorca",
          ar: "زقاق مدرّج بين بيوت حجرية عسلية اللون بمصاريع خضراء وأصص نباتات في فورنالوتش بمايوركا",
        },
        caption: {
          en: "Fornalutx, in the Serra de Tramuntana: a village best seen at the speed of its own staircases.",
          ar: "فورنالوتش، في جبال سييرا دي ترامونتانا: قرية أفضل ما تُرى بسرعة أدراجها.",
        },
      },
    },
    { type: "h2", text: { en: "Four rules, loosely held", ar: "أربع قواعد، بلا تشدّد" } },
    {
      type: "p",
      text: {
        en: "So here is what I actually do. First, I halve the list. Whatever number of places the plan contains, I cut it in two and give the saved days to what remains. Second, three nights is my minimum anywhere, because that is the shortest stay with a middle. Third, one thing a day: one walk, one museum, one long lunch. The rest of the day is left empty on purpose, and it fills itself. On Mallorca that meant a single stretch of the dry-stone route through the Serra de Tramuntana each morning, then an afternoon in a village square in Deià or Fornalutx doing nothing I could put in a caption.",
        ar: "فهذا ما أفعله في الواقع. أولًا، أشطر القائمة نصفين. أيًّا كان عدد الأماكن في الخطة، أقسمه على اثنين وأمنح الأيام الموفَّرة لما يبقى. ثانيًا، ثلاث ليالٍ حدّي الأدنى في أي مكان، لأنها أقصر إقامة لها وسط. ثالثًا، شيء واحد في اليوم: نزهة واحدة، أو متحف واحد، أو غداء طويل واحد. وباقي اليوم يُترَك فارغًا عن قصد، فيمتلئ من تلقاء نفسه. في مايوركا كان معنى ذلك مقطعًا واحدًا كل صباح من درب الحجر الجاف عبر جبال سييرا دي ترامونتانا، ثم عصرًا في ساحة قرية في دَيّا أو فورنالوتش لا أفعل فيه شيئًا يصلح تعليقًا على صورة.",
      },
    },
    {
      type: "p",
      text: {
        en: "Fourth, once per trip, I arrive the slow way: by boat, by local train, on foot over the last hill. The Azores taught me this as well as the Mekong did. On São Miguel there is a stew, cozido, that is lowered in a pot into the hot volcanic ground at Furnas and left for six hours. You cannot hurry it and nobody tries. You go for a walk around the lake, you come back, and it is ready when it is ready. I have rarely eaten anything that made its point so clearly.",
        ar: "رابعًا، مرةً في كل رحلة، أصل بالطريقة البطيئة: بالقارب، أو بالقطار المحلي، أو مشيًا فوق التل الأخير. علّمتني جزر الأزور ذلك كما علّمني إياه الميكونغ. في جزيرة ساو ميغيل يخنة اسمها «كوزيدو»، تُنزَل في قِدر إلى باطن الأرض البركانية الساخنة في فورناس وتُترك ست ساعات. لا يمكنك استعجالها ولا أحد يحاول. تتمشّى حول البحيرة ثم تعود، وهي تنضج حين تنضج. قلّما أكلتُ شيئًا يوضّح مقصده بهذا الجلاء.",
      },
    },
    {
      type: "p",
      text: {
        en: "None of this is a moral position. Going slowly happens to be kinder to the places we visit, since it means fewer flights and more money spent in one street. But I recommend it for a selfish reason. It works. You come home with less to show and more that stays. The boat reaches Luang Prabang either way. The only question is who steps off it.",
        ar: "ليس في هذا كله موقف أخلاقي. صحيحٌ أن السفر المتمهّل أرفق بالأماكن التي نزورها، إذ يعني رحلات جوية أقلّ ومالًا أكثر يُنفَق في شارع واحد. لكنني أوصي به لسبب أناني. إنه يُجدي. تعود إلى بيتك بأقلّ مما يُعرَض وأكثر مما يبقى. القارب يبلغ لوانغ برابانغ في الحالين. والسؤال الوحيد: من الذي ينزل منه؟",
      },
    },
  ],
};

export default article;
