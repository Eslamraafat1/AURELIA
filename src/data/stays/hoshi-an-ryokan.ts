import type { Accommodation } from "@/lib/types";

const hoshiAnRyokan: Accommodation = {
  slug: "hoshi-an-ryokan",
  name: { en: "Hoshi-an Ryokan", ar: "ريوكان هوشي-آن" },
  destinationSlug: "kyoto",
  type: "boutique-hotel",
  tagline: {
    en: "Nine tatami rooms beside the Shirakawa canal",
    ar: "تسع غرف من التاتامي على ضفة قناة شيراكاوا",
  },
  description: [
    {
      en: "You find Hoshi-an by its noren, an indigo curtain the width of a single door on a lane in Gion where the Shirakawa canal runs shallow over stones and willows lean in from both banks. Shoes come off on the granite step. After that the building does what a good ryokan has always done: it lowers your voice, slows your walk and narrows your attention to a scroll, a single camellia, the sound of water somewhere behind a paper screen.",
      ar: "تعرف هوشي-آن من «النورِن»، ستارة نيلية بعرض باب واحد في زقاق من أزقّة غيون، حيث تجري قناة شيراكاوا ضحلةً فوق الحصى ويميل الصفصاف عليها من الضفتين. تُخلع الأحذية عند العتبة الغرانيتية، ثم يفعل المبنى ما يفعله كل ريوكان أصيل منذ القِدم: يخفض صوتك، ويبطئ خطوتك، ويحصر انتباهك في لفافة معلّقة، وزهرة كاميليا وحيدة، وخرير ماء في مكان ما خلف حاجز ورقي.",
    },
    {
      en: "The house is a restored machiya of cedar and clay plaster with nine rooms arranged around a moss garden no bigger than a parking space and more absorbing than most parks. Futons are laid out while you are at dinner, which is kaiseki in eight or nine small courses — yuba from a maker near Nishiki Market, river fish grilled over binchotan, rice cooked in an iron pot and brought to your room. Breakfast, just as carefully made, arrives on a lacquer tray at whatever hour you asked for it.",
      ar: "البيت «ماتشيا» مرمَّمة من خشب الأرز والجصّ الطيني، فيها تسع غرف تلتفّ حول حديقة طحالب لا تزيد مساحتها على موقف سيارة، وتشغل النظر أكثر من أغلب الحدائق العامة. يُفرش الفوتون وأنت على العشاء، والعشاء «كايسيكي» من ثمانية أطباق صغيرة أو تسعة: «يوبا» من صانع قرب سوق نيشيكي، وسمك نهري مشويّ على فحم البينتشوتان، وأرز يُطهى في قِدر حديدية ويُحمل إلى غرفتك. أما الفطور، وهو لا يقلّ عناية، فيصل على صينية من اللَّكّ في الساعة التي طلبتها.",
    },
    {
      en: "The bath is hinoki cypress, filled fresh each evening and reserved by the half hour. Step outside before seven and Gion belongs to delivery bicycles and the occasional heron; Yasaka Shrine is eight minutes on foot, Kennin-ji ten, and by the time the day-trippers arrive you can be back behind the curtain with a bowl of matcha.",
      ar: "حوض الاستحمام من خشب سرو «الهينوكي»، يُملأ بماء جديد كل مساء ويُحجز بنصف الساعة. اخرج قبل السابعة صباحًا تجد غيون ملكًا لدرّاجات التوصيل ولطائر بلشون عابر؛ ضريح ياساكا على بُعد ثماني دقائق سيرًا، ومعبد كينّين-جي عشر دقائق، وحين يصل زوّار اليوم الواحد تكون قد عدت خلف الستارة مع قدح من الماتشا.",
    },
  ],
  locationLabel: {
    en: "Gion Shirakawa, 8 minutes' walk from Yasaka Shrine",
    ar: "غيون شيراكاوا، على بُعد 8 دقائق سيرًا من ضريح ياساكا",
  },
  coords: { lat: 35.005, lng: 135.775 },
  images: [
    {
      src: "/images/stays/hoshi-an-ryokan/01.webp",
      alt: {
        en: "Dim tatami room with open shoji screens framing red autumn maples in a garden",
        ar: "غرفة تاتامي خافتة الضوء بحواجز شوجي مفتوحة تؤطّر أشجار قيقب خريفية حمراء في حديقة",
      },
      caption: {
        en: "Screens open, the garden becomes the room's only picture.",
        ar: "حين تُفتح الحواجز تصير الحديقة لوحة الغرفة الوحيدة.",
      },
    },
    {
      src: "/images/stays/hoshi-an-ryokan/02.webp",
      alt: {
        en: "Low wooden facade of a traditional Kyoto inn with tiled eaves, clay walls and bamboo fencing along a quiet street",
        ar: "واجهة خشبية منخفضة لنُزل تقليدي في كيوتو بأفاريز قرميدية وجدران طينية وسياج من الخيزران على شارع هادئ",
      },
      caption: {
        en: "From the street, a Kyoto ryokan gives very little away.",
        ar: "من الشارع، لا يبوح الريوكان الكيوتي إلا بالقليل.",
      },
    },
    {
      src: "/images/stays/hoshi-an-ryokan/03.webp",
      alt: {
        en: "Traditional Japanese breakfast on a lacquer tray: grilled fish, rolled omelette, rice, pickles and tofu simmering in a paper pot",
        ar: "فطور ياباني تقليدي على صينية من اللَّكّ: سمك مشويّ وعجّة ملفوفة وأرز ومخلّلات وتوفو يغلي في قِدر ورقية",
      },
      caption: {
        en: "Breakfast, Kyoto style, arrives on a single tray.",
        ar: "الفطور على الطريقة الكيوتية يصل على صينية واحدة.",
      },
    },
  ],
  maxGuests: 22,
  amenities: ["breakfast", "restaurant", "garden", "hot-tub", "wifi", "air-conditioning"],
  rating: 4.9,
  ratingLabel: {
    en: "Exceptional — AURELIA editors' score",
    ar: "استثنائي — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "tsuboniwa-room",
      name: { en: "Tsuboniwa Room", ar: "غرفة تسوبونيوا" },
      description: {
        en: "Eight tatami mats on the ground floor, with sliding screens that open onto the moss garden. The quietest rooms in the house; you will hear rain before you see it.",
        ar: "ثماني حصائر تاتامي في الطابق الأرضي، بحواجز منزلقة تنفتح على حديقة الطحالب. أهدأ غرف البيت؛ تسمع فيها المطر قبل أن تراه.",
      },
      sleeps: 2,
      beds: { en: "2 futons on tatami", ar: "فوتونان على التاتامي" },
      sizeSqm: 26,
      pricePerNight: 540,
    },
    {
      id: "shirakawa-room",
      name: { en: "Shirakawa Room", ar: "غرفة شيراكاوا" },
      description: {
        en: "Upstairs, with a low window seat directly over the canal and the willows. In early April the cherry trees along the water are lit after dark and the room needs no other decoration.",
        ar: "في الطابق العلوي، بمقعد منخفض عند نافذة تطلّ مباشرة على القناة وأشجار الصفصاف. في مطلع أبريل تُضاء أشجار الكرز على الماء بعد الغروب، فلا تحتاج الغرفة إلى زينة أخرى.",
      },
      sleeps: 3,
      beds: { en: "3 futons on tatami", ar: "ثلاثة فوتونات على التاتامي" },
      sizeSqm: 34,
      pricePerNight: 720,
    },
    {
      id: "hoshi-suite",
      name: { en: "Hoshi Suite", ar: "جناح هوشي" },
      description: {
        en: "Two tatami rooms and a wooden engawa veranda at the back of the house, with its own cypress soaking tub open to a private corner of garden. Dinner is served here by default.",
        ar: "غرفتا تاتامي وشرفة خشبية «إنغاوا» في مؤخرة البيت، مع حوض خاص من خشب السرو ينفتح على ركن منفرد من الحديقة. يُقدَّم العشاء هنا في العادة.",
      },
      sleeps: 4,
      beds: { en: "4 futons on tatami", ar: "أربعة فوتونات على التاتامي" },
      sizeSqm: 58,
      pricePerNight: 1180,
    },
  ],
  featured: true,
};

export default hoshiAnRyokan;
