import type { Collection } from "@/lib/types";

export const collections: Collection[] = [
  {
    slug: "mediterranean-summer",
    title: { en: "Mediterranean Summer", ar: "صيف المتوسط" },
    kicker: { en: "Salt, stone and long lunches", ar: "ملح وحجر وموائد غداء طويلة" },
    description: {
      en: "Four coasts that share a sea and a timetable: swim before breakfast, eat late, sleep through the heat. From the lemon terraces of Amalfi to the limestone walls of Dubrovnik, this is summer as the Mediterranean invented it.",
      ar: "أربعة سواحل يجمعها بحرٌ واحد وإيقاعٌ واحد: سباحة قبل الفطور، وعشاء متأخر، وقيلولة تعبر بها الحرّ. من مدرّجات الليمون في أمالفي إلى أسوار دوبروفنيك الكلسية، هذا هو الصيف كما ابتكره المتوسط.",
    },
    essay: [
      {
        en: "A Mediterranean summer is less a season than a set of habits. The day is built around water and shade. You swim early, off the rocks, when the sea is flat and the ferries have not started. By one o’clock the light is white and the streets are empty, and the only sensible place to be is at a table under a pergola with something cold. The towns come back to life at six, when the stone starts giving its heat back to the air.",
        ar: "صيف المتوسط عاداتٌ أكثر منه فصلًا. اليوم فيه مبنيّ حول الماء والظل. تسبح باكرًا، من فوق الصخور، حين يكون البحر ساكنًا والعبّارات لم تبدأ رحلاتها. وعند الواحدة يصير الضوء أبيض والشوارع خالية، ولا مكان معقول سوى مائدة تحت عريشة أمامها شيء بارد. ثم تعود البلدات إلى الحياة في السادسة، حين يبدأ الحجر يردّ حرارته إلى الهواء.",
      },
      {
        en: "We have chosen four places that keep those habits well. On the Amalfi Coast, the road is the spectacle but the paths above it are the pleasure. Santorini is best understood through its vineyards, where the vines are woven into baskets on the ground to survive the wind. Mallorca’s north-west coast, under the Serra de Tramuntana, hides coves you reach on foot. And Dubrovnik, once the day ships have sailed, is still a city where people hang washing above marble streets.",
        ar: "اخترنا أربعة أماكن تُحسن الحفاظ على تلك العادات. في ساحل أمالفي، الطريق هو الفرجة لكن الدروب التي فوقه هي المتعة. وسانتوريني تُفهم على أفضل وجه من كرومها، حيث تُجدَل الدوالي سلالًا على الأرض لتصمد أمام الريح. والساحل الشمالي الغربي لمايوركا، تحت جبال سييرا دي ترامونتانا، يخبّئ خلجانًا لا تُبلَغ إلا مشيًا. ودوبروفنيك، بعد أن تبحر سفن النهار، ما زالت مدينة ينشر أهلها الغسيل فوق شوارع من الرخام.",
      },
      {
        en: "Go in June or September if you can. The water is warm, the light is softer, and there is room at the table.",
        ar: "اذهب في يونيو أو سبتمبر إن استطعت. الماء دافئ، والضوء ألطف، وعلى المائدة متّسع.",
      },
    ],
    cover: {
      src: "/images/collections/mediterranean-summer.webp",
      alt: {
        en: "The small cove of Cala Deià on Mallorca seen from above, with turquoise water, a pebble beach and stone boathouses under pine-covered slopes",
        ar: "خليج كالا دَيّا الصغير في مايوركا من الأعلى: ماء فيروزي وشاطئ حصوي ومرائب قوارب حجرية تحت منحدرات يكسوها الصنوبر",
      },
      caption: {
        en: "Cala Deià, Mallorca: a cove reached on foot, which is most of its charm.",
        ar: "كالا دَيّا في مايوركا: خليج يُبلَغ مشيًا، وفي ذلك معظم سحره.",
      },
    },
    accent: "sky",
    destinationSlugs: ["amalfi-coast", "santorini", "mallorca", "dubrovnik"],
    staySlugs: ["villa-celeste", "caldera-white", "finca-son-brisa", "casa-stradun"],
    experienceSlugs: ["amalfi-sunset-boat", "amalfi-path-of-the-gods", "santorini-vineyard-tasting"],
    relatedSlugs: ["slow-living", "hidden-islands", "extraordinary-stays"],
  },
  {
    slug: "beyond-the-ordinary",
    title: { en: "Beyond the Ordinary", ar: "أبعد من المألوف" },
    kicker: { en: "Experiences that rearrange a day", ar: "تجارب تعيد ترتيب اليوم" },
    description: {
      en: "A balloon lifting off in the dark over Cappadocia, crampons biting into an Icelandic glacier, a purification rite in a Balinese spring, the Milky Way above the sandstone of AlUla. Journeys built around a single hour you will not confuse with any other.",
      ar: "منطادٌ يرتفع في العتمة فوق كبادوكيا، ومسامير الحذاء تنغرز في نهر جليدي آيسلندي، وطقس تطهّر في نبع باليّ، ودرب التبّانة فوق الحجر الرملي في العُلا. رحلات تُبنى حول ساعة واحدة لن تختلط عليك بسواها.",
    },
    essay: [
      {
        en: "Most of what we remember from a journey is surprisingly small: an hour, sometimes less. The rest is scaffolding. This collection starts from that hour and builds outward. Each of these experiences asks something of you, usually an early alarm and a willingness to feel slightly out of your depth, and gives back a morning or a night that does not resemble the ones on either side of it.",
        ar: "أكثر ما نتذكّره من الرحلة صغيرٌ على نحو مدهش: ساعة، وأحيانًا أقل. والباقي سقالات. هذه المجموعة تنطلق من تلك الساعة وتبني حولها. كلٌّ من هذه التجارب يطلب منك شيئًا، هو في الغالب منبّه مبكر واستعداد لأن تشعر بأنك خارج مألوفك قليلًا، ويمنحك في المقابل صباحًا أو ليلةً لا يشبهان ما قبلهما ولا ما بعدهما.",
      },
      {
        en: "In Cappadocia it is the silence between burner blasts as the valleys turn pink beneath the basket. On the south coast of Iceland it is the sound of meltwater running somewhere under your boots. At Tirta Empul in Bali it is cold spring water over your head while incense burns on the stone. In AlUla it is a sky so dark that the guide points out constellations with a laser and then, sensibly, stops talking.",
        ar: "في كبادوكيا هي الصمت بين نفثات الموقد والأودية تتورّد تحت السلّة. وعلى الساحل الجنوبي لآيسلندا هي صوت ماء الذوبان يجري في مكانٍ ما تحت حذائك. وفي تيرتا إمبول في بالي هي ماء النبع البارد ينسكب على رأسك والبخور يحترق على الحجر. وفي العُلا هي سماءٌ من الحلكة بحيث يشير الدليل إلى الكوكبات بقلم ليزر ثم يكفّ، بحكمة، عن الكلام.",
      },
    ],
    cover: {
      src: "/images/collections/beyond-the-ordinary.webp",
      alt: {
        en: "The silhouette of a person standing inside a glowing blue ice cave in Vatnajökull National Park, Iceland",
        ar: "ظلّ شخص واقف داخل كهف جليدي أزرق متوهّج في متنزّه فاتنايوكول الوطني بآيسلندا",
      },
      caption: {
        en: "Inside the ice at Vatnajökull, where daylight arrives already blue.",
        ar: "داخل الجليد في فاتنايوكول، حيث يصل ضوء النهار أزرق سلفًا.",
      },
    },
    accent: "coral",
    destinationSlugs: ["cappadocia", "iceland", "bali", "alula"],
    staySlugs: ["kaya-stone-house", "black-sand-lodge", "qasr-al-raml"],
    experienceSlugs: [
      "cappadocia-balloon-sunrise",
      "iceland-glacier-hike",
      "bali-water-temple-ritual",
      "alula-desert-stargazing",
    ],
    relatedSlugs: ["a-week-in-the-wild", "the-art-of-escaping", "desert-silence"],
  },
  {
    slug: "architecture-lovers",
    title: { en: "For Architecture Lovers", ar: "لعشّاق العمارة" },
    kicker: { en: "Cities and landscapes to be read", ar: "مدن ومشاهد تُقرأ" },
    description: {
      en: "Five places where the buildings are the reason to go: Kyoto’s timber townhouses, the Mamluk domes of Cairo, the carved rooms of Cappadocia, the courtyards of Marrakech and the rock-cut tombs of AlUla. Bring good shoes and look up.",
      ar: "خمسة أماكن تكون المباني فيها سبب الزيارة: بيوت كيوتو الخشبية، وقباب القاهرة المملوكية، وغرف كبادوكيا المنحوتة، وأفنية مراكش، ومقابر العُلا المنقورة في الصخر. انتعل حذاءً مريحًا وارفع بصرك.",
    },
    essay: [
      {
        en: "Architecture is the one art you cannot avoid on a journey. You sleep in it, eat in it and walk between it all day. The places in this collection reward paying attention to that. None of them is a museum of buildings. They are working answers to climate, material and belief, and you can read each one like a text once you know what to look for.",
        ar: "العمارة هي الفنّ الوحيد الذي لا تستطيع تجنّبه في السفر. تنام فيه وتأكل فيه وتمشي بينه طوال النهار. والأماكن في هذه المجموعة تجازي من ينتبه لذلك. ليس أيٌّ منها متحفًا للمباني. هي إجابات حيّة عن المناخ والمادة والمعتقد، وتستطيع أن تقرأ كلًّا منها كنصّ متى عرفتَ عمّ تبحث.",
      },
      {
        en: "In Kyoto, look at the machiya: narrow street fronts, deep plans and a tiny inner garden that pulls air through the house. In Cairo, walk Al-Muizz Street from Bab al-Futuh and count the centuries by the minarets, then stand in the courtyard of Ibn Tulun, where the proportions have not been improved on since 879. In Marrakech the lesson is the blank outer wall and the courtyard behind it. Cappadocia’s architecture was carved rather than built. And at Hegra, near AlUla, Nabataean masons cut entire classical façades into sandstone outcrops, working from the top down.",
        ar: "في كيوتو، تأمّل الماتشيا: واجهات ضيقة على الشارع، وامتداد عميق إلى الداخل، وحديقة داخلية صغيرة تسحب الهواء عبر البيت. وفي القاهرة، امشِ في شارع المعزّ من باب الفتوح وعُدّ القرون بالمآذن، ثم قف في صحن جامع ابن طولون، حيث لم يُحسِّن أحدٌ النِّسَب منذ عام 879. وفي مراكش الدرس هو الجدار الخارجي الأصمّ والفناء الذي خلفه. وعمارة كبادوكيا نُحتت ولم تُبنَ. وفي الحِجر، قرب العُلا، نقر البنّاؤون الأنباط واجهات كلاسيكية كاملة في نتوءات الحجر الرملي، عاملين من الأعلى إلى الأسفل.",
      },
      {
        en: "The best architectural journeys are slow ones. Choose a guide who will stop at a doorway for ten minutes, and let them.",
        ar: "أفضل رحلات العمارة أبطؤها. اختر دليلًا يتوقف عند عتبة باب عشر دقائق، ودَعه يفعل.",
      },
    ],
    cover: {
      src: "/images/collections/architecture-lovers.webp",
      alt: {
        en: "View through a vast pointed arch hung with chains of lamps into the open courtyard of the Mosque-Madrasa of Sultan Hassan in Cairo",
        ar: "مشهد من خلال عقد مدبّب شاهق تتدلّى منه سلاسل القناديل إلى الصحن المكشوف لمسجد ومدرسة السلطان حسن في القاهرة",
      },
      caption: {
        en: "The Mosque-Madrasa of Sultan Hassan, Cairo: fourteenth-century stone at the scale of a cliff.",
        ar: "مسجد ومدرسة السلطان حسن في القاهرة: حجر من القرن الرابع عشر بمقياس الجرف.",
      },
    },
    accent: "gold",
    destinationSlugs: ["kyoto", "cairo", "cappadocia", "marrakech", "alula"],
    staySlugs: ["hoshi-an-ryokan", "the-nilometer-house", "riad-dar-safra", "kaya-stone-house"],
    experienceSlugs: [
      "kyoto-machiya-walk",
      "cairo-islamic-architecture-walk",
      "marrakech-medina-artisans",
      "giza-pyramids-at-dawn",
    ],
    relatedSlugs: ["extraordinary-stays", "desert-silence", "slow-living"],
  },
  {
    slug: "a-week-in-the-wild",
    title: { en: "A Week in the Wild", ar: "أسبوع في البرّية" },
    kicker: { en: "Weather, distance and big ground", ar: "طقس ومسافات وأرض رحبة" },
    description: {
      en: "Seven days somewhere the landscape sets the terms: the glaciers and black coast of Iceland, the granite of Patagonia, the high passes of the Swiss Alps, the grass plains of the Serengeti. Comfortable beds, serious boots.",
      ar: "سبعة أيام في مكانٍ يضع فيه المشهد الطبيعي الشروط: أنهار آيسلندا الجليدية وساحلها الأسود، وغرانيت باتاغونيا، والممرّات العالية في جبال الألب السويسرية، وسهول سيرينغيتي العشبية. أسرّة مريحة، وأحذية جادّة.",
    },
    essay: [
      {
        en: "A week is the right length for wild country. It takes two days to stop checking a phone that has no signal, and another to start noticing things: which way the wind has gone round, where the light will be at four, what made that track. By day five you are reading the place rather than looking at it. That is when it starts to give something back.",
        ar: "الأسبوع هو المدة الصحيحة للبرّية. تحتاج إلى يومين لتكفّ عن تفقّد هاتف لا إشارة فيه، وإلى يوم آخر لتبدأ ملاحظة الأشياء: إلى أين دارت الريح، وأين سيكون الضوء في الرابعة، وما الذي ترك ذلك الأثر. وفي اليوم الخامس تكون قد صرت تقرأ المكان لا تنظر إليه. وعندها يبدأ يعطيك شيئًا.",
      },
      {
        en: "These four are different kinds of wild. Iceland is young and loud, a country still being made by ice and fire. Patagonia, around El Chaltén, is wind and granite and a trail that ends at a lake below Fitz Roy. The Bernese Alps are wild in a managed, generous way, with a hut and a hot soup at the top of most climbs. The Serengeti is the oldest of them, and the only one where you are not the largest animal in view.",
        ar: "وهذه الأربعة أنواع مختلفة من البرّية. آيسلندا فتيّة صاخبة، بلدٌ ما زال الجليد والنار يصنعانه. وباتاغونيا، حول إل تشالتين، ريحٌ وغرانيت ودربٌ ينتهي عند بحيرة أسفل قمة فيتز روي. وجبال الألب البرنية برّية على نحو مروَّض كريم، فيها كوخ وحساء ساخن عند نهاية معظم الصعود. وسيرينغيتي أقدمها، والوحيدة التي لا تكون فيها أكبر حيوان في المشهد.",
      },
      {
        en: "Pack for four seasons in each of them, and leave a spare day in the plan. The weather will want it.",
        ar: "احزم لأربعة فصول في كلٍّ منها، واترك في الخطة يومًا احتياطيًا. فالطقس سيطلبه.",
      },
    ],
    cover: {
      src: "/images/collections/a-week-in-the-wild.webp",
      alt: {
        en: "A dense herd of wildebeest pouring down a riverbank and crossing the Mara River in the northern Serengeti, with acacia trees behind",
        ar: "قطيع كثيف من حيوانات النو يتدفّق على ضفة نهر مارا ويعبره في شمال سيرينغيتي، وخلفه أشجار السنط",
      },
      caption: {
        en: "The Mara River crossing in the northern Serengeti, the hinge of the great migration.",
        ar: "عبور نهر مارا في شمال سيرينغيتي، مفصل الهجرة الكبرى.",
      },
    },
    accent: "forest",
    destinationSlugs: ["iceland", "patagonia", "swiss-alps", "serengeti"],
    staySlugs: ["black-sand-lodge", "estancia-viento", "chalet-alpenglow"],
    experienceSlugs: ["iceland-glacier-hike", "patagonia-fitz-roy-trek", "swiss-alps-mountain-sunrise"],
    relatedSlugs: ["hidden-islands", "beyond-the-ordinary", "the-art-of-escaping"],
  },
  {
    slug: "desert-silence",
    title: { en: "Desert Silence", ar: "صمت الصحراء" },
    kicker: { en: "Sand, stone and very large skies", ar: "رمل وحجر وسماوات شاسعة" },
    description: {
      en: "Four deserts, four kinds of quiet: the sandstone canyons of AlUla, the salt lakes and palm gardens of Siwa, the Agafay plateau beyond the walls of Marrakech and the tuff valleys of Cappadocia at dawn.",
      ar: "أربع صحارى وأربعة ضروب من السكون: أخاديد الحجر الرملي في العُلا، وبحيرات الملح وبساتين النخيل في سيوة، وهضبة أغافاي خلف أسوار مراكش، وأودية التوف في كبادوكيا عند الفجر.",
    },
    essay: [
      {
        en: "People who have not been to a desert expect emptiness. What they find is clarity. With the trees and the noise taken away, the remaining things become very distinct: a line of tracks, the temperature of a shadow, the exact moment the sun leaves a rock face. Silence in the desert is not an absence. It has a texture, and after a day or two you begin to hear it.",
        ar: "من لم يزر صحراء قط يتوقّع الخواء. وما يجده هو الصفاء. حين تُنزَع الأشجار والضجيج، يصير ما يبقى شديد الوضوح: خطٌّ من آثار الأقدام، وحرارة ظلّ، واللحظة الدقيقة التي تغادر فيها الشمس وجه صخرة. الصمت في الصحراء ليس غيابًا. له ملمس، وبعد يوم أو يومين تبدأ تسمعه.",
      },
      {
        en: "AlUla is the grand version, a valley of red and gold sandstone in north-west Arabia where Nabataean tombs face an oasis of date palms. Siwa, far out in Egypt’s Western Desert, is gentler: you float in a salt pool at noon and sit in a warm spring after dark. Marrakech is here for what lies an hour outside it, the stony Agafay and the first dunes beyond the Atlas. And Cappadocia, high and dry on the Anatolian plateau, is at its most silent in the cold half hour before the balloons rise.",
        ar: "العُلا هي الصيغة المهيبة: وادٍ من الحجر الرملي الأحمر والذهبي في شمال غرب الجزيرة العربية، تواجه فيه المقابر النبطية واحةً من نخيل التمر. وسيوة، في أقاصي صحراء مصر الغربية، ألطف: تطفو في بركة ملح عند الظهيرة وتجلس في عين دافئة بعد حلول الظلام. ومراكش هنا من أجل ما يبعد عنها ساعة: أغافاي الحجرية وأولى الكثبان خلف الأطلس. وكبادوكيا، العالية الجافة على هضبة الأناضول، تبلغ أقصى صمتها في نصف الساعة الباردة قبل أن ترتفع المناطيد.",
      },
      {
        en: "Travel between October and April, carry more water than you think you need, and plan for the nights. They are the reason to come.",
        ar: "سافر بين أكتوبر وأبريل، واحمل من الماء أكثر مما تظنّ أنك تحتاج، وخطّط لليالي. فهي سبب المجيء.",
      },
    ],
    cover: {
      src: "/images/collections/desert-silence.webp",
      alt: {
        en: "Layered sandstone towers rising from rippled sand in Wadi Ashar, AlUla, in soft low light",
        ar: "أبراج من الحجر الرملي المتطبّق ترتفع من رمل متموّج في وادي عشار بالعُلا تحت ضوء منخفض ناعم",
      },
      caption: {
        en: "Wadi Ashar, AlUla. The loudest thing here is the wind moving sand.",
        ar: "وادي عشار في العُلا. أعلى الأصوات هنا صوت الريح وهي تحرّك الرمل.",
      },
    },
    accent: "gold",
    destinationSlugs: ["alula", "siwa-oasis", "marrakech", "cappadocia"],
    staySlugs: ["qasr-al-raml", "tamazirt-eco-lodge", "riad-dar-safra"],
    experienceSlugs: ["alula-desert-stargazing", "siwa-salt-lakes-and-springs", "cappadocia-balloon-sunrise"],
    relatedSlugs: ["architecture-lovers", "the-art-of-escaping", "slow-living"],
  },
  {
    slug: "slow-living",
    title: { en: "Slow Living", ar: "العيش على مهل" },
    kicker: { en: "Places that set their own pace", ar: "أماكن لها إيقاعها الخاص" },
    description: {
      en: "Nara after the day-trippers leave, Luang Prabang at the hour of alms, a stone village in Mallorca’s mountains, a crater lake in the Azores. Four places where the best plan is a short one.",
      ar: "نارا بعد رحيل زوّار اليوم الواحد، ولوانغ برابانغ في ساعة الصدقات، وقرية حجرية في جبال مايوركا، وبحيرة في فوّهة بركان في جزر الأزور. أربعة أماكن أفضل خطة فيها هي أقصرها.",
    },
    essay: [
      {
        en: "Some places resist being hurried. You can try: you can see Nara in an afternoon and Luang Prabang in a day. But you will have seen the outline and missed the substance, which only appears on the second or third morning, when you have stopped trying to get anywhere. This collection is for travellers who would rather know one street well than five cities slightly.",
        ar: "بعض الأماكن يأبى الاستعجال. تستطيع أن تحاول: أن ترى نارا في عصر ولوانغ برابانغ في يوم. لكنك ستكون قد رأيت الخطوط الخارجية وفاتك الجوهر، وهو لا يظهر إلا في الصباح الثاني أو الثالث، حين تكفّ عن محاولة الوصول إلى أي مكان. هذه المجموعة لمسافرين يؤثرون معرفة شارع واحد معرفةً جيدة على معرفة خمس مدن معرفةً عابرة.",
      },
      {
        en: "In Nara, stay the night and walk to Kasuga shrine through the stone lanterns before breakfast. In Luang Prabang, the day is shaped by the river and the temple drum; sit on the bank of the Mekong at five and watch the light go. Mallorca’s slow side lies in the Tramuntana, in villages like Deià and Fornalutx where the terraces are older than the roads. And on São Miguel in the Azores, lunch is cooked for six hours in volcanic ground, which tells you most of what you need to know.",
        ar: "في نارا، بِت ليلتك وامشِ إلى مزار كاسوغا بين الفوانيس الحجرية قبل الفطور. وفي لوانغ برابانغ يتشكّل اليوم بالنهر وطبل المعبد؛ اجلس على ضفة الميكونغ في الخامسة وراقب الضوء يرحل. والوجه المتمهّل لمايوركا في جبال ترامونتانا، في قرى مثل دَيّا وفورنالوتش حيث المدرّجات أقدم من الطرق. وفي ساو ميغيل في جزر الأزور يُطهى الغداء ست ساعات في باطن الأرض البركانية، وفي ذلك معظم ما تحتاج إلى معرفته.",
      },
    ],
    cover: {
      src: "/images/collections/slow-living.webp",
      alt: {
        en: "A long row of moss-covered stone lanterns beside a quiet path under tall trees at Kasuga Taisha shrine in Nara",
        ar: "صفّ طويل من الفوانيس الحجرية المكسوّة بالطحلب بمحاذاة درب هادئ تحت أشجار عالية في مزار كاسوغا تايشا في نارا",
      },
      caption: {
        en: "The lantern path to Kasuga Taisha, Nara, best walked before breakfast.",
        ar: "درب الفوانيس إلى كاسوغا تايشا في نارا، وأجمل ما يُمشى قبل الفطور.",
      },
    },
    accent: "forest",
    destinationSlugs: ["nara", "luang-prabang", "mallorca", "azores"],
    staySlugs: ["finca-son-brisa", "hoshi-an-ryokan", "rumah-ombak"],
    experienceSlugs: ["kyoto-tea-ceremony", "marrakech-cooking-workshop", "siwa-salt-lakes-and-springs"],
    relatedSlugs: ["the-art-of-escaping", "mediterranean-summer", "desert-silence"],
  },
  {
    slug: "hidden-islands",
    title: { en: "Hidden Islands", ar: "جزر متوارية" },
    kicker: { en: "Small land, a great deal of sea", ar: "يابسة صغيرة وبحر كثير" },
    description: {
      en: "Islands that most maps crop out: the green cliffs of the Faroes, the fishing villages of Lofoten above the Arctic Circle, the crater lakes of the Azores in mid-Atlantic and the spice gardens of Zanzibar.",
      ar: "جزرٌ تقصّها معظم الخرائط من أطرافها: أجراف جزر فارو الخضراء، وقرى الصيد في لوفوتين شمال الدائرة القطبية، وبحيرات الفوّهات في جزر الأزور وسط الأطلسي، وبساتين التوابل في زنجبار.",
    },
    essay: [
      {
        en: "An island changes the terms of a journey. There is an edge, and you can usually see it. The weather arrives from the sea with nothing in its way. Supplies come by boat, so people learn to make, mend and wait. Islands that are hard to reach keep these habits longest, and they are the ones we have gathered here.",
        ar: "الجزيرة تغيّر شروط الرحلة. ثمة حافة، وتستطيع في الغالب أن تراها. الطقس يأتي من البحر ولا شيء يعترض طريقه. والمؤن تصل بالقوارب، فيتعلّم الناس أن يصنعوا ويُصلحوا وينتظروا. والجزر العسيرة المنال تحتفظ بهذه العادات أطول من غيرها، وهي التي جمعناها هنا.",
      },
      {
        en: "Three of the four are Atlantic. The Faroe Islands, between Scotland and Iceland, are eighteen steep, treeless islands where sheep outnumber people and a waterfall drops straight off a cliff into the ocean at Gásadalur. Lofoten is a wall of granite peaks rising from the Norwegian Sea, with red fishermen’s cabins on stilts along the shore and racks of cod drying in the wind. The Azores sit a third of the way to America: hydrangea hedges, hot springs, tea growing on the north coast of São Miguel.",
        ar: "ثلاثٌ من الأربع أطلسية. جزر فارو، بين اسكتلندا وآيسلندا، ثماني عشرة جزيرة شديدة الانحدار بلا أشجار، يفوق فيها عدد الأغنام عدد الناس، ويهوي عند غاسادالور شلالٌ من الجرف إلى المحيط مباشرة. ولوفوتين جدارٌ من القمم الغرانيتية ينهض من بحر النرويج، على شاطئه أكواخ الصيادين الحمراء القائمة على ركائز، ومناشر سمك القدّ تجفّ في الريح. وجزر الأزور تقع على ثلث الطريق إلى أمريكا: أسيجة من زهر الكوبية، وينابيع حارّة، وشاي ينمو على الساحل الشمالي لساو ميغيل.",
      },
      {
        en: "The fourth is in another ocean entirely. Zanzibar earns its place for what lies beyond the resort beaches: the lanes of Stone Town, the clove and nutmeg gardens of the interior, and the wooden dhows that still work the channel under lateen sails.",
        ar: "والرابعة في محيط آخر تمامًا. زنجبار تستحق مكانها بما يقع وراء شواطئ المنتجعات: أزقة المدينة الحجرية، وبساتين القرنفل وجوزة الطيب في الداخل، والمراكب الخشبية التي ما زالت تعمل في المضيق بأشرعتها المثلثة.",
      },
    ],
    cover: {
      src: "/images/collections/hidden-islands.webp",
      alt: {
        en: "A tidal lagoon winding between steep green mountainsides towards the sea at Saksun in the Faroe Islands under low cloud",
        ar: "بحيرة مدّية تتلوّى بين سفوح خضراء شديدة الانحدار نحو البحر في ساكسون بجزر فارو تحت غيم منخفض",
      },
      caption: {
        en: "Saksun, on the Faroese island of Streymoy, where the lagoon empties and fills with the tide.",
        ar: "ساكسون، في جزيرة ستريموي الفاروية، حيث تفرغ البحيرة وتمتلئ مع المدّ.",
      },
    },
    accent: "sky",
    destinationSlugs: ["faroe-islands", "lofoten", "azores", "zanzibar"],
    staySlugs: ["rorbu-nord", "mnemba-reef-house"],
    experienceSlugs: ["zanzibar-dhow-and-spice", "iceland-glacier-hike"],
    relatedSlugs: ["a-week-in-the-wild", "slow-living", "mediterranean-summer"],
  },
  {
    slug: "the-art-of-escaping",
    title: { en: "The Art of Escaping", ar: "فنّ الهروب" },
    kicker: { en: "Far enough to hear yourself think", ar: "بعيدًا بما يكفي لتسمع أفكارك" },
    description: {
      en: "For when the point is distance. An oasis nine hours from Cairo, an estancia on the Patagonian steppe, a jungle valley in Bali, a cabin on a Lofoten quay, a reef off Zanzibar. Places that are a little difficult to reach, on purpose.",
      ar: "حين تكون المسافة هي الغاية. واحة على تسع ساعات من القاهرة، ومزرعة في سهوب باتاغونيا، ووادٍ في أدغال بالي، وكوخ على رصيف في لوفوتين، وشعاب مرجانية قبالة زنجبار. أماكن بلوغها صعب قليلًا، عن قصد.",
    },
    essay: [
      {
        en: "Escaping is a skill, and most of us are out of practice. We take the laptop to the beach and the group chat to the mountains, and come home as tired as we left. The places in this collection make it easier by making it harder: they are far from an airport, light on signal and indifferent to your schedule. The effort of getting there is part of the cure.",
        ar: "الهروب مهارة، ومعظمنا فقد مرانه عليها. نأخذ الحاسوب إلى الشاطئ ومجموعة المحادثة إلى الجبال، ونعود متعبين كما ذهبنا. والأماكن في هذه المجموعة تيسّر الأمر بأن تصعّبه: هي بعيدة عن المطارات، ضعيفة الإشارة، غير مكترثة بجدولك. ومشقّة الوصول جزء من العلاج.",
      },
      {
        en: "Siwa lies at the end of a three-hundred-kilometre desert road, and rewards the drive with salt lakes and silence. In Patagonia the horizon is so wide that weather can be seen an hour before it arrives. The river valleys north of Ubud are loud with water and insects and nothing else. In Lofoten in winter there is the sea, a wood stove and, if the sky clears, the aurora. And off the north-east coast of Zanzibar the tide goes out for a kilometre and takes the day’s plans with it.",
        ar: "سيوة تقع عند نهاية طريق صحراوي طوله ثلاثمئة كيلومتر، وتجازي الرحلة ببحيرات الملح والصمت. وفي باتاغونيا يتّسع الأفق حتى يُرى الطقس قبل وصوله بساعة. وأودية الأنهار شمال أوبود تضجّ بالماء والحشرات ولا شيء غيرهما. وفي لوفوتين شتاءً هناك البحر وموقد الحطب، وإن صفت السماء، الشفق القطبي. وقبالة الساحل الشمالي الشرقي لزنجبار ينحسر المدّ كيلومترًا ويأخذ معه خطط اليوم.",
      },
      {
        en: "Our only advice is to stay longer than feels reasonable. The first three days are for arriving.",
        ar: "نصيحتنا الوحيدة أن تمكث أطول مما يبدو معقولًا. فالأيام الثلاثة الأولى هي للوصول.",
      },
    ],
    cover: {
      src: "/images/collections/the-art-of-escaping.webp",
      alt: {
        en: "Kvalvika beach in Lofoten seen from a grassy slope, with lines of surf on pale sand below dark, jagged peaks in low sunlight",
        ar: "شاطئ كفالفيكا في لوفوتين من منحدر عشبي، وخطوط الموج على رمل شاحب أسفل قمم داكنة مسنّنة في ضوء شمس منخفضة",
      },
      caption: {
        en: "Kvalvika, Lofoten. No road reaches it; you walk over the hill.",
        ar: "كفالفيكا في لوفوتين. لا طريق يصل إليه؛ تعبر التل مشيًا.",
      },
    },
    accent: "coral",
    destinationSlugs: ["siwa-oasis", "patagonia", "bali", "lofoten", "zanzibar"],
    staySlugs: ["tamazirt-eco-lodge", "estancia-viento", "rumah-ombak", "mnemba-reef-house"],
    experienceSlugs: [
      "siwa-salt-lakes-and-springs",
      "bali-water-temple-ritual",
      "patagonia-fitz-roy-trek",
      "zanzibar-dhow-and-spice",
    ],
    relatedSlugs: ["slow-living", "desert-silence", "a-week-in-the-wild"],
  },
  {
    slug: "extraordinary-stays",
    title: { en: "Extraordinary Stays", ar: "إقامات استثنائية" },
    kicker: { en: "When the room is the destination", ar: "حين تكون الغرفة هي الوجهة" },
    description: {
      en: "A ryokan in Kyoto, a cave house in Cappadocia, a riad behind an unmarked door, a desert camp in AlUla, a fisherman’s cabin above the Arctic Circle. Places to stay that could not exist anywhere else.",
      ar: "ريوكان في كيوتو، وبيت كهفي في كبادوكيا، ورياض خلف باب بلا لافتة، ومخيّم صحراوي في العُلا، وكوخ صيّاد شمال الدائرة القطبية. أماكن إقامة لا يمكن أن توجد في أي مكان آخر.",
    },
    essay: [
      {
        en: "Most hotel rooms are designed to be the same everywhere, which is a comfort and a waste. The stays in this collection work the other way round. Each is a building type that grew out of one place, shaped by its climate and its materials, and sleeping in one teaches you something about where you are that no tour can.",
        ar: "معظم غرف الفنادق مصمَّمة لتكون هي نفسها في كل مكان، وفي ذلك راحةٌ وخسارة. أما الإقامات في هذه المجموعة فتعمل بالعكس. كلٌّ منها نمطُ بناءٍ نشأ من مكان واحد، وصاغه مناخه وموادّه، والنوم فيه يعلّمك عن موضعك ما لا تعلّمه أي جولة.",
      },
      {
        en: "A ryokan is an education in how little a room needs: tatami, a futon laid out while you are at dinner, a paper screen and a garden framed like a painting. A Cappadocian cave house holds the same cool temperature in August and January, because it is a hillside. A Marrakech riad turns a blank wall to the street and opens inward onto a courtyard, a fountain and orange trees. In AlUla you sleep under canvas among sandstone towers, and in Lofoten in a rorbu, the red cabin on stilts that cod fishermen used for a thousand winters.",
        ar: "الريوكان درسٌ في قلّة ما تحتاج إليه الغرفة: حصير التاتامي، وفراش يُبسَط وأنت على العشاء، وحاجز من ورق، وحديقة مؤطَّرة كلوحة. والبيت الكهفي في كبادوكيا يحافظ على البرودة نفسها في أغسطس ويناير، لأنه سفح تلّ. والرياض المراكشي يدير للشارع جدارًا أصمّ وينفتح إلى الداخل على فناء ونافورة وأشجار نارنج. وفي العُلا تنام تحت القماش بين أبراج الحجر الرملي، وفي لوفوتين في «روربو»، الكوخ الأحمر القائم على ركائز الذي استعمله صيّادو القدّ ألف شتاء.",
      },
      {
        en: "The properties in our pages are illustrative, but the building types are real, and each is worth planning a journey around.",
        ar: "المنشآت الواردة في صفحاتنا توضيحية، لكن أنماط البناء حقيقية، وكلٌّ منها جدير بأن تُخطَّط رحلة حوله.",
      },
    ],
    cover: {
      src: "/images/collections/extraordinary-stays.webp",
      alt: {
        en: "The lamplit courtyard of a Marrakech riad at night, with a marble fountain, slender trees, carved wooden screens and a seating alcove",
        ar: "فناء رياض مراكشي مضاء بالقناديل ليلًا، فيه نافورة رخامية وأشجار نحيلة ومشربيات خشبية منقوشة وإيوان للجلوس",
      },
      caption: {
        en: "A riad courtyard after dark: the blank street wall is forgotten the moment the door closes.",
        ar: "فناء رياض بعد حلول الظلام: يُنسى جدار الشارع الأصمّ لحظة يُغلَق الباب.",
      },
    },
    accent: "gold",
    destinationSlugs: ["kyoto", "cappadocia", "marrakech", "alula", "lofoten"],
    staySlugs: ["hoshi-an-ryokan", "kaya-stone-house", "riad-dar-safra", "qasr-al-raml"],
    experienceSlugs: ["kyoto-tea-ceremony", "cappadocia-balloon-sunrise", "alula-desert-stargazing"],
    relatedSlugs: ["architecture-lovers", "beyond-the-ordinary", "mediterranean-summer"],
  },
];
