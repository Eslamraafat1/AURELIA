import type { Article } from "@/lib/types";

const article: Article = {
  slug: "chasing-blue-hour-in-iceland",
  title: {
    en: "Chasing Blue Hour in Iceland",
    ar: "مطاردة الساعة الزرقاء في آيسلندا",
  },
  subtitle: {
    en: "In midwinter the south coast gets four hours of sun and almost three of twilight. A photographer’s notes on working in the best bad light in Europe.",
    ar: "في عزّ الشتاء ينال الساحل الجنوبي أربع ساعات من الشمس ونحو ثلاث من الشفق. ملاحظات مصوّرة عن العمل في أجمل ضوء رديء في أوروبا.",
  },
  excerpt: {
    en: "Everyone told me December was the wrong month. They were right about the weather and wrong about everything else.",
    ar: "قال لي الجميع إن ديسمبر هو الشهر الخطأ. أصابوا في أمر الطقس وأخطأوا في كل ما عداه.",
  },
  category: "photography",
  author: {
    name: { en: "Marit Solheim", ar: "ماريت سولهايم" },
    role: { en: "Photographer and editor-at-large", ar: "مصوّرة ومحررة متجوّلة" },
  },
  date: "2025-12-18",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/chasing-blue-hour-in-iceland/cover.webp",
    alt: {
      en: "Icebergs and thin sheet ice on the Jökulsárlón glacier lagoon at dusk, the whole scene tinted deep blue",
      ar: "جبال جليدية وصفائح جليد رقيقة على بحيرة يوكولسارلون الجليدية عند الغسق، والمشهد كله مصطبغ بأزرق عميق",
    },
    caption: {
      en: "Jökulsárlón at dusk, when ice, water and air settle into the same blue.",
      ar: "يوكولسارلون عند الغسق، حين يستقرّ الجليد والماء والهواء على الأزرق نفسه.",
    },
  },
  destinationSlug: "iceland",
  relatedSlugs: ["kyoto-in-the-quiet-hours", "the-case-for-going-slowly", "siwa-the-oasis-at-the-edge"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "At 9:40 on a December morning the car park at Jökulsárlón is dark enough that I set up the tripod by headtorch. There is no sunrise to speak of yet, and there will not be one for another hour and a half. But the sky over the Vatnajökull ice cap has begun to separate from the mountain, and the lagoon in front of me, which a moment ago was simply black, now holds a faint, even, sourceless glow. Icebergs the size of houses are drifting towards the sea at walking pace. They are blue. So is the water, the snow, the air between me and the far shore, and the back of my own glove. I open the shutter for thirty seconds and listen to the ice tick.",
        ar: "في التاسعة وأربعين دقيقة من صباح ديسمبري يكون موقف السيارات في يوكولسارلون من العتمة بحيث أنصب الحامل الثلاثي على ضوء مصباح الرأس. لا شروق يُذكر بعد، ولن يكون قبل ساعة ونصف أخرى. لكن السماء فوق قلنسوة فاتنايوكول الجليدية بدأت تنفصل عن الجبل، والبحيرة أمامي، وقد كانت قبل لحظة سوداء فحسب، تحمل الآن وهجًا خافتًا متساويًا لا مصدر له. جبال جليدية بحجم البيوت تنجرف نحو البحر بسرعة الماشي. وهي زرقاء. وكذلك الماء والثلج والهواء بيني وبين الضفة البعيدة، وظاهر قفّازي. أفتح الغالق ثلاثين ثانية وأصغي إلى طقطقة الجليد.",
      },
    },
    {
      type: "p",
      text: {
        en: "Photographers talk about blue hour as the short interval before sunrise and after sunset when the sun is a few degrees below the horizon and the only light is what the upper atmosphere scatters back down. In Rome it lasts twenty-five minutes, and you spend it running. Iceland in midwinter is another proposition. At sixty-four degrees north the sun does not so much rise as slide, at a shallow angle, along the southern horizon. On the shortest days Reykjavík gets a little over four hours of direct sun, but the twilight on either side of it stretches to well over an hour. The country that is supposed to have no light in December has, in fact, nearly three hours a day of the light I travel for.",
        ar: "يتحدث المصوّرون عن الساعة الزرقاء على أنها الفاصل القصير قبل الشروق وبعد الغروب، حين تكون الشمس تحت الأفق ببضع درجات ولا ضوء إلا ما تبعثره طبقات الجو العليا نحو الأسفل. في روما تدوم خمسًا وعشرين دقيقة، تقضيها راكضًا. أما آيسلندا في عزّ الشتاء فشأن آخر. عند خط العرض أربعة وستين شمالًا لا تشرق الشمس بقدر ما تنزلق، بزاوية منخفضة، على طول الأفق الجنوبي. في أقصر الأيام تنال ريكيافيك أكثر قليلًا من أربع ساعات من الشمس المباشرة، لكن الشفق على جانبيها يمتد إلى ما يزيد كثيرًا على الساعة. فالبلد الذي يُفترض أنه بلا ضوء في ديسمبر فيه، في الواقع، نحو ثلاث ساعات يوميًا من الضوء الذي أسافر من أجله.",
      },
    },
    { type: "h2", text: { en: "Why the ice is blue", ar: "لماذا الجليد أزرق" } },
    {
      type: "p",
      text: {
        en: "Twilight is half the story. The other half is the ice itself. Glacier ice begins as snow and is compressed over centuries until the air bubbles are squeezed out of it; what remains is dense enough to absorb the red end of the spectrum and send back the blue. A freshly calved berg, or one that has just rolled over and shown its underside, can be the colour of window cleaner. After a few days in the air its surface crazes, fills with tiny fractures and turns white. So the blue you photograph is always new, and never the same two mornings running.",
        ar: "الشفق نصف الحكاية. والنصف الآخر هو الجليد نفسه. يبدأ جليد الأنهار الجليدية ثلجًا ثم ينضغط عبر القرون حتى تُعصَر منه فقاعات الهواء؛ وما يبقى يكون من الكثافة بحيث يمتصّ الطرف الأحمر من الطيف ويعيد الأزرق. الجبل الجليدي الحديث الانفصال، أو الذي انقلب لتوّه فأظهر باطنه، قد يكون بلون سائل تنظيف الزجاج. وبعد أيام قليلة في الهواء يتشقق سطحه ويمتلئ بكسور دقيقة ويبيضّ. فالأزرق الذي تصوّره جديد دائمًا، ولا يتكرّر صباحين متتاليين.",
      },
    },
    {
      type: "p",
      text: {
        en: "Jökulsárlón did not exist a century ago. The lagoon began to form in the 1930s as the Breiðamerkurjökull glacier pulled back from the coast, and it has been growing ever since; it is now among the deepest lakes in the country. I find that hard to forget while I work. The scene is beautiful in the way a fire is beautiful, and every photograph of it is also a measurement.",
        ar: "يوكولسارلون لم تكن موجودة قبل قرن. بدأت البحيرة تتكوّن في ثلاثينيات القرن الماضي مع تراجع نهر برايداميركوريوكول الجليدي عن الساحل، وهي تتّسع منذ ذلك الحين؛ وهي اليوم من أعمق بحيرات البلاد. يصعب عليّ أن أنسى ذلك وأنا أعمل. المشهد جميل على النحو الذي تكون به النار جميلة، وكل صورة له هي قياسٌ أيضًا.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/chasing-blue-hour-in-iceland/01.webp",
        alt: {
          en: "Pale blue icebergs floating on still water at Jökulsárlón at dawn, under violet cloud with pink light on distant snowy mountains",
          ar: "جبال جليدية بزرقة شاحبة تطفو على ماء ساكن في يوكولسارلون عند الفجر، تحت سحب بنفسجية وضوء وردي على جبال ثلجية بعيدة",
        },
        caption: {
          en: "Dawn on the lagoon: the first warm light reaches the ice cap while the water is still in twilight.",
          ar: "الفجر على البحيرة: أول ضوء دافئ يبلغ القلنسوة الجليدية والماء ما زال في الشفق.",
        },
      },
    },
    { type: "h2", text: { en: "Ice on black sand", ar: "جليد على رمل أسود" } },
    {
      type: "p",
      text: {
        en: "Cross the road bridge and walk two minutes to the shore, and the same ice is doing something different. The bergs that make it out through the channel are broken up by the North Atlantic and thrown back onto Breiðamerkursandur, a beach of black volcanic sand. Some pieces are the size of a car; most are the size of a loaf, worn smooth and clear as glass. In the blue hour they seem lit from inside. This is the place for a long exposure. With the tripod low and the shutter open for one or two seconds, a retreating wave draws white lines through the frame and the ice stays sharp. Keep one hand on the tripod and one eye on the sea. The waves here do not announce themselves.",
        ar: "اعبر جسر الطريق وامشِ دقيقتين إلى الشاطئ، تجد الجليد نفسه يفعل شيئًا مختلفًا. الجبال الجليدية التي تنجح في الخروج من القناة يحطّمها شمال الأطلسي ويقذفها من جديد على برايداميركورساندور، شاطئ من الرمل البركاني الأسود. بعض القطع بحجم سيارة؛ ومعظمها بحجم رغيف، مصقول شفّاف كالزجاج. في الساعة الزرقاء تبدو مضاءة من داخلها. هذا موضع التعريض الطويل. والحامل منخفض والغالق مفتوح ثانية أو ثانيتين، ترسم الموجة المنحسرة خطوطًا بيضاء في الإطار ويبقى الجليد حادًّا. أبقِ يدًا على الحامل وعينًا على البحر. فالأمواج هنا لا تُنذر بقدومها.",
      },
    },
    {
      type: "quote",
      text: {
        en: "Good light is usually an argument for hurrying. Blue hour in the north is the only good light I know that tells you to slow down.",
        ar: "الضوء الجيد حجّةٌ للاستعجال في العادة. والساعة الزرقاء في الشمال هي الضوء الجيد الوحيد الذي أعرفه ويقول لك: تمهّل.",
      },
    },
    {
      type: "p",
      text: {
        en: "I spend five days on the stretch of Route 1 between Vík and Höfn, and settle into a routine the light dictates. Up at eight, on location by half past nine. Shoot through the long dawn until the sun clears the horizon around eleven, low and gold and, frankly, less interesting. Drive during the middle of the day, when the roads are visible. Be somewhere by three: the basalt columns and sea stacks at Reynisfjara, the turf-roofed church at Hof, the dunes at Stokksnes with Vestrahorn behind them. Then the second blue hour, which fades so slowly that I am usually beaten by my fingers before the light.",
        ar: "أقضي خمسة أيام على المقطع من الطريق رقم 1 بين فيك وهوفن، وأستقرّ على روتين يُمليه الضوء. استيقاظ في الثامنة، وفي الموقع عند التاسعة والنصف. تصوير طوال الفجر الطويل حتى ترتفع الشمس عن الأفق قرابة الحادية عشرة، منخفضةً ذهبيةً، وبصراحة، أقلّ إثارة. ثم قيادة في منتصف النهار، حين تكون الطرق مرئية. والوصول إلى مكانٍ ما عند الثالثة: الأعمدة البازلتية والصخور البحرية في رينيسفيارا، أو الكنيسة ذات السقف العشبي في هوف، أو كثبان ستوكسنيس وخلفها جبل فيسترهورن. ثم الساعة الزرقاء الثانية، التي تخبو ببطء شديد حتى إن أصابعي تهزمني عادةً قبل أن يهزمني الضوء.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/chasing-blue-hour-in-iceland/02.webp",
        alt: {
          en: "Chunks of clear blue glacier ice scattered along a black sand beach at the water’s edge near Jökulsárlón under an overcast sky",
          ar: "قطع من جليد الأنهار الجليدية الأزرق الشفاف متناثرة على شاطئ من الرمل الأسود عند حافة الماء قرب يوكولسارلون تحت سماء ملبّدة",
        },
        caption: {
          en: "Breiðamerkursandur, where the Atlantic hands the icebergs back in pieces.",
          ar: "برايداميركورساندور، حيث يعيد الأطلسي الجبال الجليدية قطعًا.",
        },
      },
    },
    { type: "h2", text: { en: "Working notes", ar: "ملاحظات عمل" } },
    {
      type: "p",
      text: {
        en: "A few things I learned the cold way. Take the camera off automatic white balance, which will see all that blue as a mistake and correct it to grey; set it to daylight and let the scene be the colour it is. A tripod is not optional, and neither are the spikes that pull over your boots, because every car park is sheet ice. Batteries lose half their charge at minus five, so carry three and keep two inside your jacket. Expect spray: pack more lens cloths than seems reasonable. Base ISO, an aperture around f/8, and whatever shutter speed that gives you, which will be anything from two to thirty seconds.",
        ar: "أشياء قليلة تعلّمتها على طريقة البرد. أخرج الكاميرا من توازن الأبيض التلقائي، فهو سيرى كل ذلك الأزرق خطأً ويصحّحه إلى الرمادي؛ اضبطه على «ضوء النهار» ودَع المشهد بلونه. الحامل الثلاثي ليس خيارًا، ولا المسامير التي تُلبَس فوق الحذاء، فكل موقف سيارات صفيحة جليد. والبطاريات تفقد نصف شحنتها عند خمس درجات تحت الصفر، فاحمل ثلاثًا وأبقِ اثنتين داخل سترتك. توقّع الرذاذ: خذ من مناديل العدسات أكثر مما يبدو معقولًا. حساسية ISO الأساسية، وفتحة عدسة نحو f/8، وأي سرعة غالق ينتج عنها ذلك، وستكون بين ثانيتين وثلاثين ثانية.",
      },
    },
    {
      type: "p",
      text: {
        en: "And respect the weather more than the plan. Check the road and forecast services every morning, before coffee. A yellow wind warning on the south coast means gusts that can take a car door off its hinges. I lost a whole day to a closed road at Skeiðarársandur and spent it in a guesthouse kitchen in Kirkjubæjarklaustur, eating skyr and watching horizontal snow, and I do not count it as lost.",
        ar: "واحترم الطقس أكثر من الخطة. راجع خدمات الطرق والتنبؤات الجوية كل صباح، قبل القهوة. تحذير الرياح الأصفر على الساحل الجنوبي يعني هبّات قادرة على خلع باب السيارة من مفاصله. خسرتُ يومًا كاملًا بسبب طريق مغلق عند سكيدارارساندور، وأمضيته في مطبخ نُزُل في كيركيوبايارلاوستور، آكل «السكير» وأتفرّج على ثلج يهطل أفقيًا، ولا أعدّه يومًا ضائعًا.",
      },
    },
    {
      type: "p",
      text: {
        en: "On the last afternoon I go back to the lagoon. The sun has set at half past three, and for the next hour the blue deepens by degrees I can watch but not quite catch, from the colour of a vein to the colour of ink. A seal surfaces between two bergs, looks at me and goes under. I make perhaps six exposures. Then I put the cap on the lens and stand there until I cannot see the far shore, which is the part no one tells you about blue hour: that the best frame of the day is usually the one you decide not to take.",
        ar: "في العصر الأخير أعود إلى البحيرة. غربت الشمس في الثالثة والنصف، وعلى مدى الساعة التالية يتعمّق الأزرق بدرجات أستطيع مراقبتها ولا أكاد ألتقطها، من لون الوريد إلى لون الحبر. تطفو فقمة بين جبلين جليديين، تنظر إليّ ثم تغوص. ألتقط ربما ستة تعريضات. ثم أضع الغطاء على العدسة وأقف هناك حتى تغيب عني الضفة البعيدة، وذلك ما لا يخبرك به أحد عن الساعة الزرقاء: أن أفضل لقطة في اليوم هي في الغالب تلك التي تقرّر ألّا تأخذها.",
      },
    },
  ],
};

export default article;
