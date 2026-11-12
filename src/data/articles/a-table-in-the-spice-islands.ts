import type { Article } from "@/lib/types";

const article: Article = {
  slug: "a-table-in-the-spice-islands",
  title: {
    en: "A Table in the Spice Islands",
    ar: "مائدة في جزر التوابل",
  },
  subtitle: {
    en: "Zanzibar’s cooking is the Indian Ocean on a plate: Omani rice, Gujarati snacks, Bantu coconut and a clove tree that changed everything.",
    ar: "مطبخ زنجبار هو المحيط الهندي في طبق: أرزٌّ عُماني، ومقبّلات غوجاراتية، وجوز هند أفريقي، وشجرة قرنفل غيّرت كل شيء.",
  },
  excerpt: {
    en: "To understand why a bowl of soup in Stone Town contains mango, turmeric, chickpea fritters and lime, you have to follow the monsoon.",
    ar: "لتفهم لماذا يحتوي صحن حساء في المدينة الحجرية على المانجو والكركم وفطائر الحمّص والليمون الأخضر، عليك أن تتبع الرياح الموسمية.",
  },
  category: "food",
  author: {
    name: { en: "Idris Okello", ar: "إدريس أوكيلو" },
    role: { en: "Food writer, East Africa", ar: "كاتب في شؤون الطعام، شرق أفريقيا" },
  },
  date: "2026-01-29",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/a-table-in-the-spice-islands/cover.webp",
    alt: {
      en: "A man in an embroidered kofia cap beside open sacks of beans, lentils and grains under a spreading tree at Darajani market in Stone Town",
      ar: "رجل يعتمر قبعة الكوفية المطرّزة بجوار أكياس مفتوحة من الفاصولياء والعدس والحبوب تحت شجرة وارفة في سوق داراجاني بالمدينة الحجرية",
    },
    caption: {
      en: "Darajani market, where the island still shops by the scoop and the handful.",
      ar: "سوق داراجاني، حيث ما زالت الجزيرة تتسوّق بالمغرفة والحفنة.",
    },
  },
  destinationSlug: "zanzibar",
  relatedSlugs: ["what-the-souk-teaches", "the-lemon-terraces-of-amalfi", "the-case-for-going-slowly"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "Breakfast, on my first morning in Stone Town, is a bowl of urojo eaten standing up. The woman who sells it has a table under a mango tree near Darajani market and a pot the size of a drum. She ladles out a thin, sour, turmeric-yellow soup, then builds on top of it: two chickpea fritters, a potato dumpling, a spoon of shredded green mango, crisps of fried cassava, a streak of red chilli, a squeeze of lime. It costs about a dollar. It tastes Indian, then African, then of somewhere I cannot place, and by the bottom of the bowl I have understood that this island is going to be difficult to summarise.",
        ar: "فطوري، في صباحي الأول في المدينة الحجرية، صحنٌ من «الأوروجو» آكله واقفًا. للمرأة التي تبيعه طاولة تحت شجرة مانجو قرب سوق داراجاني وقِدرٌ بحجم الطبل. تغرف حساءً رقيقًا حامضًا أصفر بلون الكركم، ثم تبني فوقه: فطيرتين من الحمّص، وكرة من البطاطا، وملعقة من المانجو الأخضر المبشور، ورقائق من الكسافا المقلية، وخطًّا من الفلفل الأحمر الحارّ، وعصرة ليمون أخضر. ثمنه نحو دولار. مذاقه هندي، ثم أفريقي، ثم من مكان لا أستطيع تحديده، وحين أبلغ قاع الصحن أكون قد فهمت أن تلخيص هذه الجزيرة لن يكون سهلًا.",
      },
    },
    {
      type: "p",
      text: {
        en: "Urojo is usually sold to visitors as Zanzibar mix, which is an accurate name for the whole cuisine. For a thousand years the monsoon made this archipelago a hinge. From November the kaskazi blew dhows down from Arabia, Persia and the west coast of India; from April the kusi blew them home again. In between, crews waited for months, and waiting men cook. They brought rice and the idea of pilau, cardamom and cumin, flatbreads, sweetmeats, the habit of coffee. The coast they landed on already had coconut, plantain, fish and millet. The Portuguese added cassava and chilli from the Americas. Nobody ever took anything off the table.",
        ar: "يُباع الأوروجو للزوار عادةً باسم «خليط زنجبار»، وهو اسم يصدق على المطبخ كله. على مدى ألف عام جعلت الرياح الموسمية هذا الأرخبيل مفصلًا. من نوفمبر تهبّ «الكاسكازي» فتسوق المراكب الشراعية جنوبًا من جزيرة العرب وفارس والساحل الغربي للهند؛ ومن أبريل تهبّ «الكوسي» فتعيدها إلى أوطانها. وبين الموسمين كان البحّارة ينتظرون شهورًا، والرجال المنتظرون يطبخون. جاؤوا بالأرز وبفكرة البيلاو، وبالهيل والكمّون، وبالخبز الرقيق والحلوى وعادة القهوة. والساحل الذي نزلوا به كان فيه أصلًا جوز الهند والموز والسمك والدُّخن. ثم أضاف البرتغاليون الكسافا والفلفل الحارّ من الأمريكتين. ولم يرفع أحدٌ شيئًا عن المائدة قط.",
      },
    },
    { type: "h2", text: { en: "The market at seven", ar: "السوق في السابعة" } },
    {
      type: "p",
      text: {
        en: "Darajani, the central market, has stood at the edge of Stone Town since 1904, and its fish hall is the best free theatre on the island. The night’s catch comes in from the dhow harbour on bicycles and shoulders: kingfish, tuna, a marlin laid out on the concrete like a fallen column, heaps of small silver dagaa. Octopus are beaten against the floor to tenderise them. An auctioneer works through the lots in rapid Swahili, and the buyers, mostly cooks and guesthouse owners, signal with their eyebrows.",
        ar: "داراجاني، السوق المركزية، قائمة عند طرف المدينة الحجرية منذ 1904، وقاعة السمك فيها أفضل مسرح مجّاني في الجزيرة. يصل صيد الليل من مرفأ المراكب على الدراجات والأكتاف: سمك الكنعد، والتونة، وسمكة مارلين ممدّدة على الخرسانة كعمود سقط، وأكوام من سمك «الداغا» الفضي الصغير. والأخطبوط يُضرَب بالأرض ليطرى. ودلّالٌ يمرّ على الحصص واحدة واحدة بسواحيلية سريعة، والمشترون، ومعظمهم طهاة وأصحاب نُزُل، يشيرون بحواجبهم.",
      },
    },
    {
      type: "p",
      text: {
        en: "Outside, the spice stalls are arranged for tourists, in neat cellophane packets, but the trade behind them is real. A grandmother is buying cinnamon bark by the handful and smelling each piece. A boy weighs out tamarind, ukwaju, in a sticky brown block. I buy cardamom still green in the pod, black pepper that makes me sneeze through the bag, and a twist of newspaper holding cloves, which are the reason any of this is here.",
        ar: "في الخارج، أكشاك التوابل مرتّبة للسياح في أكياس سيلوفان أنيقة، لكن التجارة خلفها حقيقية. جدّةٌ تشتري لحاء القرفة بالحفنة وتشمّ كل قطعة. وصبيّ يزن التمر الهندي، «الأوكواجو»، قالبًا بنيًّا لزجًا. أشتري هيلًا ما زال أخضر في قرونه، وفلفلًا أسود يُعطسني من وراء الكيس، ولفافةً من ورق الجرائد فيها قرنفل، وهو السبب في وجود هذا كله هنا.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/a-table-in-the-spice-islands/01.webp",
        alt: {
          en: "A wooden handcart piled with bright red rambutan and a tray of yellow fruit among traders at Darajani market",
          ar: "عربة يد خشبية محمّلة بثمار الرامبوتان الحمراء الزاهية وصينية من الفاكهة الصفراء بين الباعة في سوق داراجاني",
        },
        caption: {
          en: "Rambutan, known here as shoki shoki, sold from a cart outside the market hall.",
          ar: "الرامبوتان، ويُعرف هنا باسم «شوكي شوكي»، يُباع من عربة خارج قاعة السوق.",
        },
      },
    },
    { type: "h2", text: { en: "The clove’s island", ar: "جزيرة القرنفل" } },
    {
      type: "p",
      text: {
        en: "The clove is not native. It was brought from the Indian Ocean’s eastern side early in the nineteenth century, and it took so well to the red soil of Unguja and its sister island Pemba that in 1840 the Sultan of Oman moved his court from Muscat to Zanzibar to be near the money. For a time these two islands grew most of the world’s cloves. The plantations were worked by enslaved people from the mainland, and the old slave market site in Stone Town, now beneath a cathedral, is a necessary hour of any visit. The sweetness in the air here has a history, and it is not all sweet.",
        ar: "القرنفل ليس من نبات الجزيرة أصلًا. جيء به من الجانب الشرقي للمحيط الهندي في مطلع القرن التاسع عشر، ولاءمته التربة الحمراء في أونغوجا وشقيقتها بيمبا ملاءمةً جعلت سلطان عُمان ينقل بلاطه عام 1840 من مسقط إلى زنجبار ليكون قريبًا من المال. ولزمنٍ كانت هاتان الجزيرتان تنتجان معظم قرنفل العالم. وكان يعمل في المزارع مستعبَدون جيء بهم من البرّ الأفريقي، وموقع سوق العبيد القديم في المدينة الحجرية، وتقوم فوقه اليوم كاتدرائية، ساعةٌ لا غنى عنها في أي زيارة. للحلاوة التي في الهواء هنا تاريخ، وليس كله حلوًا.",
      },
    },
    {
      type: "p",
      text: {
        en: "I drive out to a smallholding near Kizimbani, half an hour inland, with a farmer named Juma who grows a little of everything. A spice farm is a disorienting place for anyone who knows spices as powders. Cinnamon is a tree; Juma shaves a curl of bark with his knife and hands it to me wet. Nutmeg is a yellow fruit that splits to show a black seed wrapped in a scarlet lace of mace. Vanilla is an orchid climbing a post, pollinated by hand, flower by flower. Pepper is a vine. And the clove is the unopened pink bud of a tall, glossy tree, picked by climbers and dried on mats at the roadside until it turns the colour of old wood. In harvest months the whole interior smells like a dentist’s surgery.",
        ar: "أخرج بالسيارة إلى مزرعة صغيرة قرب كيزيمباني، على نصف ساعة إلى الداخل، مع مزارع اسمه جمعة يزرع قليلًا من كل شيء. مزرعة التوابل مكان محيِّر لمن لا يعرف التوابل إلا مساحيق. القرفة شجرة؛ يكشط جمعة لفّةً من اللحاء بسكّينه ويناولني إياها نديّة. وجوزة الطيب ثمرة صفراء تنشقّ عن بذرة سوداء تلفّها شبكة قرمزية هي البسباسة. والفانيلا سحلبية تتسلّق عمودًا وتُلقَّح باليد، زهرةً زهرة. والفلفل نبتة متسلّقة. أما القرنفل فهو البرعم الوردي الذي لم يتفتّح بعد لشجرة عالية لامعة الورق، يقطفه المتسلّقون ويُجفَّف على حُصر عند حافة الطريق حتى يصير بلون الخشب العتيق. وفي أشهر القطاف تفوح من داخل الجزيرة كلها رائحة عيادة طبيب الأسنان.",
      },
    },
    {
      type: "quote",
      text: {
        en: "A tourist asks me which spice is from Zanzibar. I tell him: none of them. Only the cook is from Zanzibar.",
        ar: "يسألني السائح: أيُّ التوابل أصله من زنجبار؟ فأقول له: ولا واحد منها. الطبّاخ وحده من زنجبار.",
      },
      cite: { en: "Juma, a spice farmer near Kizimbani", ar: "جمعة، مزارع توابل قرب كيزيمباني" },
    },
    {
      type: "p",
      text: {
        en: "Lunch is at his house, on a mat, eaten with the right hand. His wife has made pilau, the rice cooked in stock with whole cloves, cinnamon, cardamom and black pepper until each grain is separate and brown, and pweza wa nazi, octopus simmered in coconut milk with lime and turmeric. There is a relish of raw tomato and onion, kachumbari, to cut the richness, and chapati to mop the plate. Nothing is hot with chilli; the heat is in the pepper and the warmth is in the clove. It is one of the best meals I eat all year, and it contains the entire morning.",
        ar: "الغداء في بيته، على حصيرة، يؤكل باليد اليمنى. أعدّت زوجته البيلاو: أرزًّا مطبوخًا في المرق مع حبّات القرنفل الكاملة والقرفة والهيل والفلفل الأسود حتى تنفصل كل حبّة وتسمرّ، و«بويزا وا نازي»، أخطبوطًا مطهوًّا على مهل في حليب جوز الهند مع الليمون الأخضر والكركم. ومعهما سلطة من الطماطم والبصل النيئين، «كاتشومباري»، تكسر الدسامة، وخبز الشباتي لمسح الصحن. لا شيء حارّ بالفلفل الأحمر؛ اللذعة من الفلفل الأسود والدفء من القرنفل. إنها واحدة من أطيب الوجبات التي آكلها طوال العام، وفيها الصباح كله.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/a-table-in-the-spice-islands/02.webp",
        alt: {
          en: "An open hand holding a halved nutmeg fruit, the dark seed wrapped in scarlet mace",
          ar: "كفّ مفتوحة تحمل ثمرة جوزة الطيب مشطورة نصفين، وبذرتها الداكنة ملفوفة بالبسباسة القرمزية",
        },
        caption: {
          en: "Nutmeg as it comes off the tree: one fruit, two spices.",
          ar: "جوزة الطيب كما تُقطف من الشجرة: ثمرة واحدة وتابلان.",
        },
      },
    },
    { type: "h2", text: { en: "After dark at Forodhani", ar: "بعد حلول الظلام في فوروداني" } },
    {
      type: "p",
      text: {
        en: "At sunset the town walks down to Forodhani Gardens, on the seafront below the old fort, where the cooks have been setting up since four. By seven there are fifty tables under paraffin lamps. Skewers of mishkaki, marinated beef, spit over charcoal. Men feed sugarcane through an iron press with a knuckle of ginger and half a lime, and hand over the juice in a glass. The thing called Zanzibar pizza is a thin dough folded around minced meat, egg, onion and a triangle of processed cheese and fried on a griddle, and it is much better than it has any right to be. Local boys run along the sea wall and somersault into the harbour.",
        ar: "عند الغروب تنزل المدينة مشيًا إلى حدائق فوروداني، على الواجهة البحرية أسفل الحصن القديم، حيث يكون الطهاة قد شرعوا في نصب مواقدهم منذ الرابعة. وعند السابعة تكون خمسون طاولة قد اصطفّت تحت مصابيح الكيروسين. أسياخ «المشكاكي»، لحم بقري متبَّل، تطشّ فوق الفحم. ورجال يُمرّرون قصب السكّر في معصرة حديدية مع عقدة زنجبيل ونصف ليمونة خضراء، ويناولونك العصير في كوب. والشيء المسمّى «بيتزا زنجبار» عجينة رقيقة تُطوى على لحم مفروم وبيضة وبصل ومثلث من الجبن المطبوخ وتُقلى على صاج، وهو أطيب كثيرًا مما يحقّ له أن يكون. وصبية الحيّ يركضون على سور البحر ويتشقلبون إلى مياه المرفأ.",
      },
    },
    {
      type: "p",
      text: {
        en: "I finish, as people here do, with coffee. In the lanes behind the waterfront, old men sit on the stone benches called baraza, built into the front of every house, and a vendor moves between them with a conical brass pot on a charcoal stand. The kahawa is black, bitter, sharpened with ginger and poured into a cup the size of an eggcup; you take it with a square of kashata, peanut brittle, and with conversation. An Omani pot, an Ethiopian bean, an Indian spice, an African bench. I sit down. Somebody moves along to make room.",
        ar: "وأختم، كما يختم الناس هنا، بالقهوة. في الأزقة خلف الواجهة البحرية يجلس الشيوخ على المصاطب الحجرية المسمّاة «برازة»، المبنيّة في واجهة كل بيت، وبائعٌ يتنقّل بينهم بدلّة نحاسية مخروطية على موقد فحم. «القهوة» سوداء مُرّة، يشحذها الزنجبيل، وتُصبّ في فنجان بحجم كأس البيضة؛ تتناولها مع مربّع من «الكاشاتا»، حلوى الفول السوداني، ومع الحديث. دلّة عُمانية، وبُنٌّ إثيوبي، وتابل هندي، ومصطبة أفريقية. أجلس. فيتزحزح أحدهم ليُفسح لي مكانًا.",
      },
    },
  ],
};

export default article;
