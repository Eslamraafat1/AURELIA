import type { Destination } from "@/lib/types";

const dubrovnik: Destination = {
  slug: "dubrovnik",
  name: { en: "Dubrovnik", ar: "دوبروفنيك" },
  countryCode: "HR",
  region: { en: "Southern Dalmatia, Adriatic coast", ar: "جنوب دالماتيا، ساحل البحر الأدرياتيكي" },
  continent: "europe",
  group: "mediterranean",
  theme: "coastal",
  climate: "mediterranean",
  styles: ["culture", "romantic", "family"],
  interests: ["architecture", "culture", "beaches"],
  feelings: ["culture", "sun"],
  budgetTier: 2,
  adventureLevel: 1,
  featured: false,
  coords: { lat: 42.641, lng: 18.108 },
  tagline: { en: "A walled republic on the Adriatic", ar: "جمهورية مسوّرة على الأدرياتيكي" },
  summary: {
    en: "A complete walled city of pale limestone and terracotta roofs set on a rock above clear Adriatic water, with islands and oyster bays a short boat ride away.",
    ar: "مدينة مسوّرة مكتملة من الحجر الكلسي الشاحب والسقوف القرميدية، قائمة على صخرة فوق مياه الأدرياتيكي الصافية، وعلى مقربة منها جزر وخلجان محار تبلغها بقارب.",
  },
  intro: [
    {
      en: "For four and a half centuries Dubrovnik was Ragusa, a merchant republic small enough to walk across in ten minutes and shrewd enough to stay free between Venice and the Ottomans. Its wealth went into stone. The walls that still enclose the old town run for almost two kilometres, rise to twenty-five metres and have never been breached; inside them, after the earthquake of 1667, the city rebuilt itself in one calm Baroque style, street after street of the same cream limestone.",
      ar: "طوال أربعة قرون ونصف القرن كانت دوبروفنيك هي راغوزا، جمهورية تجّار صغيرة تقطعها سيراً في عشر دقائق، وحصيفة بما يكفي لتبقى حرّة بين البندقية والعثمانيين. وقد صبّت ثروتها في الحجر. الأسوار التي ما زالت تطوّق البلدة القديمة تمتد قرابة كيلومترين وتعلو إلى خمسة وعشرين متراً ولم تُخترق قط؛ وفي داخلها، بعد زلزال عام 1667، أعادت المدينة بناء نفسها على طراز باروكي هادئ واحد، شارعاً بعد شارع من الحجر الكلسي القشدي نفسه.",
    },
    {
      en: "The main street, Stradun, has been polished by feet until it shines like wet marble. Side lanes climb from it in steep flights of steps hung with washing and bougainvillea. Early in the morning you share it with delivery carts and nuns; at dusk the swifts take over, screaming in circles above the bell tower. In between, do as residents do and get out on the water. The sea below the walls is deep, cold and startlingly clear, and there are ladders bolted to the rocks.",
      ar: "الشارع الرئيسي، سترادون، صقلته الأقدام حتى صار يلمع كالرخام المبلول. تتفرع منه أزقة جانبية تصعد أدراجاً شديدة الانحدار يتدلى فوقها الغسيل وأغصان الجهنمية. في الصباح الباكر تتقاسمه مع عربات التوريد والراهبات؛ وعند الغسق تستولي عليه طيور السمامة وهي تصيح دائرةً فوق برج الجرس. وبين الوقتين افعل ما يفعله أهل المدينة واخرج إلى الماء. البحر تحت الأسوار عميق بارد مدهش الصفاء، وفي الصخور سلالم مثبّتة للنزول إليه.",
    },
    {
      en: "The city was shelled in 1991 and 1992, and the brighter orange among the roof tiles marks what had to be replaced. The repair was meticulous and Dubrovnik wears it lightly. Give it a few days rather than a few hours: one for the walls and the old town, one for the island of Lokrum or the car-free Elaphiti, one for the oyster beds and salt pans of Ston.",
      ar: "قُصفت المدينة في عامي 1991 و1992، والقرميد البرتقالي الأزهى بين السقوف يدلّ على ما اضطُرّ أهلها إلى استبداله. كان الترميم متقناً، ودوبروفنيك تحمل أثره بخفّة. امنحها أياماً لا ساعات: يوماً للأسوار والبلدة القديمة، ويوماً لجزيرة لوكروم أو لجزر إيلافيتي الخالية من السيارات، ويوماً لأحواض المحار وملّاحات ستون.",
    },
  ],
  bestSeasons: { en: "May – June · September – October", ar: "مايو – يونيو · سبتمبر – أكتوبر" },
  bestMonths: [5, 6, 9, 10],
  climateNote: {
    en: "Hot, dry summers and mild, rainy winters. The sea is warm from June into October. July and August bring the heaviest crowds; late September keeps the swimming and loses the queues.",
    ar: "صيف حار جاف وشتاء معتدل ماطر. يدفأ البحر من يونيو حتى أكتوبر. يوليو وأغسطس أشدّ الشهور ازدحاماً؛ وأواخر سبتمبر تُبقي السباحة وتُذهب الطوابير.",
  },
  climateData: [
    { month: 1, highC: 12, lowC: 6, rainMm: 100 },
    { month: 2, highC: 13, lowC: 7, rainMm: 90 },
    { month: 3, highC: 15, lowC: 9, rainMm: 95 },
    { month: 4, highC: 18, lowC: 11, rainMm: 90 },
    { month: 5, highC: 22, lowC: 15, rainMm: 70 },
    { month: 6, highC: 26, lowC: 19, rainMm: 45 },
    { month: 7, highC: 29, lowC: 22, rainMm: 25 },
    { month: 8, highC: 29, lowC: 22, rainMm: 60 },
    { month: 9, highC: 25, lowC: 18, rainMm: 90 },
    { month: 10, highC: 21, lowC: 15, rainMm: 120 },
    { month: 11, highC: 16, lowC: 11, rainMm: 140 },
    { month: 12, highC: 13, lowC: 8, rainMm: 125 },
  ],
  priceFrom: 200,
  priceTo: 560,
  cover: {
    src: "/images/destinations/dubrovnik/cover.webp",
    alt: {
      en: "The walled old town of Dubrovnik with its terracotta roofs and harbour seen from Mount Srđ, surrounded by the deep blue Adriatic",
      ar: "بلدة دوبروفنيك القديمة المسوّرة بسقوفها القرميدية ومرفئها كما تُرى من جبل سرج، يحيط بها الأدرياتيكي بزرقته العميقة",
    },
    caption: {
      en: "Dubrovnik from Mount Srđ: the whole of the old republic inside one ring of wall.",
      ar: "دوبروفنيك من جبل سرج: الجمهورية القديمة كلها داخل طوق واحد من الأسوار.",
    },
  },
  gallery: [
    {
      src: "/images/destinations/dubrovnik/01.webp",
      alt: {
        en: "The pale stone city walls of Dubrovnik running along the top of a sea cliff, with waves breaking on the rocks below",
        ar: "أسوار دوبروفنيك الحجرية الشاحبة تمتد على قمة جرف بحري، والأمواج تتكسر على الصخور تحتها",
      },
      caption: {
        en: "The seaward walls, built straight up from the cliff edge.",
        ar: "الأسوار المواجهة للبحر، مرفوعة من حافة الجرف مباشرة.",
      },
    },
    {
      src: "/images/destinations/dubrovnik/02.webp",
      alt: {
        en: "Stradun seen from above, running between terracotta roofs past the Franciscan bell tower towards the clock tower",
        ar: "شارع سترادون من الأعلى، يمتد بين السقوف القرميدية بمحاذاة برج أجراس دير الفرنسيسكان نحو برج الساعة",
      },
      caption: {
        en: "Stradun from the walls above the Pile Gate, the Franciscan bell tower in the foreground.",
        ar: "سترادون من الأسوار فوق بوابة بيله، وفي المقدمة برج أجراس الفرنسيسكان.",
      },
    },
    {
      src: "/images/destinations/dubrovnik/03.webp",
      alt: {
        en: "Small boats moored in the old harbour of Dubrovnik beneath the Fortress of St John, with the wooded island of Lokrum beyond",
        ar: "قوارب صغيرة راسية في مرفأ دوبروفنيك القديم عند أسفل حصن القديس يوحنا، ومن ورائه جزيرة لوكروم المشجّرة",
      },
      caption: {
        en: "The old harbour, with Lokrum ten minutes away across the water.",
        ar: "المرفأ القديم، ولوكروم على عشر دقائق عبر الماء.",
      },
    },
  ],
  thingsToDo: [
    {
      title: { en: "Walk the walls at opening time", ar: "امشِ على الأسوار ساعة فتحها" },
      body: {
        en: "The full circuit takes about ninety minutes and is best done first thing, before the heat and the cruise groups. Go anticlockwise from the Pile Gate so the climb to the Minčeta Tower comes at the end, with the whole roofscape below.",
        ar: "الدورة الكاملة تستغرق نحو ساعة ونصف، وأفضل أوقاتها أول الصباح قبل الحرّ وأفواج السفن السياحية. ابدأ من بوابة بيله عكس اتجاه عقارب الساعة ليكون الصعود إلى برج مينتشيتا في الختام، ومشهد السقوف كله تحتك.",
      },
    },
    {
      title: { en: "Swim from the rocks", ar: "اسبح من الصخور" },
      body: {
        en: "A doorway in the southern wall leads out to terraces on the cliff where locals dive straight into open sea. For shade and calmer water, take the ten-minute ferry to Lokrum and float in its sheltered salt lake.",
        ar: "باب في السور الجنوبي يفضي إلى مصاطب على الجرف يقفز منها أهل المدينة إلى عرض البحر مباشرة. وإن أردت الظل والهدوء فاركب العبّارة عشر دقائق إلى لوكروم واطفُ في بحيرتها المالحة المحمية.",
      },
    },
    {
      title: { en: "Ride up Mount Srđ before sunset", ar: "اصعد جبل سرج قبل الغروب" },
      body: {
        en: "The cable car climbs 400 metres in under four minutes. From the top the old town looks like a model of itself, with the Elaphiti islands lined up to the north-west as the light goes gold.",
        ar: "يصعد التلفريك 400 متر في أقل من أربع دقائق. ومن القمة تبدو البلدة القديمة كأنها مجسَّم لنفسها، وجزر إيلافيتي مصطفّة إلى الشمال الغربي والضوء يكتسي ذهباً.",
      },
    },
    {
      title: { en: "Eat oysters in Ston", ar: "تذوّق المحار في ستون" },
      body: {
        en: "An hour up the coast, the bay of Mali Ston has farmed flat oysters since Roman times. Eat them opened at the water's edge with lemon, then walk a section of the town's five-kilometre defensive wall, built to protect its salt.",
        ar: "على بعد ساعة شمالاً على الساحل، يُربّى المحار المسطّح في خليج مالي ستون منذ العهد الروماني. كُله مفتوحاً للتوّ عند حافة الماء مع الليمون، ثم امشِ مقطعاً من سور البلدة الدفاعي الممتد خمسة كيلومترات، وقد بُني لحماية ملحها.",
      },
    },
    {
      title: { en: "Shop the morning market", ar: "تسوّق في سوق الصباح" },
      body: {
        en: "Gundulić Square fills each morning with stalls of dried figs, candied orange peel, lavender and olive oil from the Konavle valley. At noon the pigeons are fed and the square empties; sit down nearby for black cuttlefish risotto.",
        ar: "كل صباح تمتلئ ساحة غوندوليتش ببسطات التين المجفف وقشر البرتقال المسكَّر والخزامى وزيت الزيتون القادم من وادي كونافله. عند الظهر يُطعَم الحمام وتخلو الساحة؛ فاجلس في الجوار إلى طبق ريزوتو أسود بحبر الحبّار.",
      },
    },
  ],
  highlights: [
    {
      id: "city-walls",
      name: { en: "City Walls of Dubrovnik", ar: "أسوار دوبروفنيك" },
      kind: "landmark",
      description: {
        en: "An unbroken ring of medieval fortification 1,940 metres long, with towers, bastions and a walkway along the top that looks into gardens and out to sea.",
        ar: "طوق متصل من التحصينات القروسطية طوله 1940 متراً، بأبراج ومعاقل وممشى علوي يطل على الحدائق من جهة وعلى البحر من الأخرى.",
      },
      coords: { lat: 42.642, lng: 18.108 },
    },
    {
      id: "stradun",
      name: { en: "Stradun", ar: "شارع سترادون" },
      kind: "culture",
      description: {
        en: "The 300-metre limestone main street between the Pile and Ploče gates, lined with uniform Baroque houses and closed at each end by a fountain.",
        ar: "الشارع الرئيسي المرصوف بالحجر الكلسي بطول 300 متر بين بوابتي بيله وبلوتشه، تصطفّ على جانبيه بيوت باروكية متماثلة وتنتهي كل جهة منه بنافورة.",
      },
      coords: { lat: 42.641, lng: 18.109 },
    },
    {
      id: "fort-lovrijenac",
      name: { en: "Fort Lovrijenac", ar: "قلعة لوفرييناتس" },
      kind: "viewpoint",
      description: {
        en: "A fortress on a 37-metre rock outside the western wall, with the republic's motto on freedom carved above its gate and the best side view of the city.",
        ar: "حصن على صخرة بارتفاع 37 متراً خارج السور الغربي، نُقش فوق بوابته شعار الجمهورية في الحرية، ومنه أجمل مشهد جانبي للمدينة.",
      },
      coords: { lat: 42.64, lng: 18.104 },
    },
    {
      id: "mount-srd",
      name: { en: "Mount Srđ", ar: "جبل سرج" },
      kind: "viewpoint",
      description: {
        en: "The 412-metre limestone ridge directly behind the old town, reached by cable car or a zigzag footpath, with a Napoleonic fort on its summit.",
        ar: "حافة كلسية بارتفاع 412 متراً خلف البلدة القديمة مباشرة، يُصعد إليها بالتلفريك أو بدرب متعرّج، وعلى قمتها حصن من العهد النابليوني.",
      },
      coords: { lat: 42.65, lng: 18.112 },
    },
    {
      id: "lokrum",
      name: { en: "Lokrum Island", ar: "جزيرة لوكروم" },
      kind: "nature",
      description: {
        en: "A wooded nature reserve ten minutes offshore, with a ruined Benedictine monastery, a botanical garden, free-roaming peacocks and rocky swimming spots.",
        ar: "محمية طبيعية مشجّرة على عشر دقائق من الشاطئ، فيها دير بندكتي متهدم وحديقة نباتية وطواويس طليقة ومواضع صخرية للسباحة.",
      },
      coords: { lat: 42.626, lng: 18.122 },
    },
    {
      id: "ston",
      name: { en: "Ston and Mali Ston", ar: "ستون ومالي ستون" },
      kind: "food",
      description: {
        en: "Twin villages at the neck of the Pelješac peninsula, joined by a fourteenth-century wall and known for salt pans and oysters.",
        ar: "قريتان توأمان عند عنق شبه جزيرة بيلييشاتس، يصل بينهما سور من القرن الرابع عشر، وتشتهران بالملّاحات والمحار.",
      },
      coords: { lat: 42.838, lng: 17.696 },
    },
  ],
  suggestedItineraries: [
    {
      title: { en: "Three days inside the walls", ar: "ثلاثة أيام داخل الأسوار" },
      days: 3,
      summary: {
        en: "The old town at its quietest hours, with a swim and an island in between.",
        ar: "البلدة القديمة في أهدأ ساعاتها، وبينها سباحة وجزيرة.",
      },
      outline: [
        {
          en: "Day 1 — Arrive; walk Stradun and the harbour at dusk; cable car up Mount Srđ for the last light.",
          ar: "اليوم 1 — الوصول، ثم نزهة في سترادون والمرفأ عند الغسق، والتلفريك إلى جبل سرج لآخر الضوء.",
        },
        {
          en: "Day 2 — The city walls at opening time; the Rector's Palace and Franciscan cloister; afternoon swim from the rocks.",
          ar: "اليوم 2 — أسوار المدينة ساعة فتحها، ثم قصر الحاكم ورواق دير الفرنسيسكان، وسباحة من الصخور بعد الظهر.",
        },
        {
          en: "Day 3 — Morning market, the ferry to Lokrum, and Fort Lovrijenac before departure.",
          ar: "اليوم 3 — سوق الصباح، فالعبّارة إلى لوكروم، ثم قلعة لوفرييناتس قبل المغادرة.",
        },
      ],
    },
    {
      title: { en: "Five days of city, islands and oysters", ar: "خمسة أيام بين المدينة والجزر والمحار" },
      days: 5,
      summary: {
        en: "Dubrovnik as a base for the southern Dalmatian coast, by ferry and by road.",
        ar: "دوبروفنيك قاعدةً لاستكشاف ساحل دالماتيا الجنوبي بالعبّارة وبالسيارة.",
      },
      outline: [
        {
          en: "Day 1 — Arrive and get your bearings on Stradun; dinner in a stepped side lane.",
          ar: "اليوم 1 — الوصول والتعرّف إلى سترادون، وعشاء في زقاق مدرَّج.",
        },
        {
          en: "Day 2 — Walls, palaces and cloisters in the morning; Mount Srđ at sunset.",
          ar: "اليوم 2 — الأسوار والقصور والأروقة صباحاً، وجبل سرج عند الغروب.",
        },
        {
          en: "Day 3 — Ferry to Lopud in the Elaphiti; walk across the island to the sandy bay of Šunj.",
          ar: "اليوم 3 — العبّارة إلى لوبود في جزر إيلافيتي، ثم عبور الجزيرة سيراً إلى خليج شونج الرملي.",
        },
        {
          en: "Day 4 — Drive to Ston for the walls, the salt pans and an oyster lunch at Mali Ston.",
          ar: "اليوم 4 — بالسيارة إلى ستون: الأسوار والملّاحات وغداء من المحار في مالي ستون.",
        },
        {
          en: "Day 5 — Sea-kayak beneath the walls or swim at Lokrum; a last coffee by the old harbour.",
          ar: "اليوم 5 — تجديف بالكاياك تحت الأسوار أو سباحة في لوكروم، وقهوة أخيرة عند المرفأ القديم.",
        },
      ],
    },
  ],
  language: { en: "Croatian", ar: "الكرواتية" },
  timezone: "Europe/Zagreb",
  idealNights: 4,
};

export default dubrovnik;
