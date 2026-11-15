import type { Accommodation } from "@/lib/types";

const calderaWhite: Accommodation = {
  slug: "caldera-white",
  name: { en: "Caldera White", ar: "كالديرا وايت" },
  destinationSlug: "santorini",
  type: "design-hotel",
  tagline: {
    en: "Sixteen cave suites on the highest rim of the caldera",
    ar: "ستة عشر جناحًا كهفيًا على أعلى حافة في الكالديرا",
  },
  description: [
    {
      en: "Imerovigli is the high point of Santorini's caldera rim, three hundred metres straight above the water, and it has the island's widest view with a fraction of Oia's crowds. Caldera White is cut into the cliff just below the village path: sixteen suites in the old yposkafa manner, vaulted rooms dug back into the volcanic ash, each with a terrace that is the roof of the suite beneath. From the sea it reads as a spill of sugar cubes; from inside, it is all curves, shadow and the blue rectangle of the door.",
      ar: "إيميروفيغلي هي أعلى نقطة على حافة كالديرا سانتوريني، ثلاثمئة متر فوق الماء عموديًا، ولها أوسع إطلالة في الجزيرة بجزء يسير من زحام أويا. وقد نُحت «كالديرا وايت» في الجرف تحت ممشى القرية مباشرة: ستة عشر جناحًا على طريقة «إيبوسكافا» القديمة، غرف معقودة محفورة في الرماد البركاني، وشرفة كل جناح هي سقف الجناح الذي تحته. من البحر يبدو كحفنة مكعبات سكّر منثورة؛ ومن الداخل كله انحناءات وظلال، ومستطيل الباب الأزرق.",
    },
    {
      en: "The palette is disciplined — white lime plaster, grey Naxos marble, bleached oak, linen — so that the caldera supplies all the colour: the burnt reds of the cliff, the black lava of Nea Kameni in the middle of the bay, ferries drawing white lines to Thirassia. Breakfast is carried down to your terrace: thick yoghurt, thyme honey, tomato fritters, and the island's white aubergine when it is in season. The infinity pool is small, heated and seems to pour directly into the sea.",
      ar: "لوحة الألوان منضبطة: جصّ جيري أبيض، ورخام ناكسوس الرمادي، وبلّوط مبيَّض، وكتّان؛ كي تتولّى الكالديرا وحدها أمر اللون: حُمرة الجرف المحروقة، والحمم السوداء لجزيرة نيا كاميني في وسط الخليج، وعبّارات ترسم خطوطًا بيضاء نحو ثيراسيا. يُحمل الفطور إلى شرفتك: لبن كثيف، وعسل الزعتر، وأقراص الطماطم المقلية، وباذنجان الجزيرة الأبيض في موسمه. أما المسبح اللامتناهي فصغير ومدفَّأ، ويبدو كأنه ينسكب في البحر مباشرة.",
    },
    {
      en: "Sunset here is watched from your own parapet with a glass of Assyrtiko, with Skaros rock in the foreground and no one's elbow in your ribs. Fira is a twenty-five-minute walk south along the rim path, Oia a three-hour hike north that ranks among the best walks in the Aegean. Be warned that there are steps, a great many of them, and no lift; porters carry the luggage and never seem short of breath.",
      ar: "يُشاهَد الغروب هنا من حاجز شرفتك وفي يدك كأس من نبيذ «أسيرتيكو»، وصخرة سكاروس في مقدمة المشهد، ولا مرفقَ لأحد في خاصرتك. فيرا على بُعد خمس وعشرين دقيقة سيرًا نحو الجنوب على ممشى الحافة، وأويا على بُعد ثلاث ساعات مشيًا نحو الشمال في واحد من أجمل دروب بحر إيجه. ولتعلمْ أن هناك درجات، كثيرة جدًّا، ولا مصعد؛ يحمل الحمّالون الحقائب ولا يبدو عليهم أنهم يلهثون.",
    },
  ],
  locationLabel: {
    en: "Imerovigli, 25 minutes' walk from Fira along the rim",
    ar: "إيميروفيغلي، على بُعد 25 دقيقة سيرًا من فيرا على حافة الكالديرا",
  },
  coords: { lat: 36.433, lng: 25.423 },
  images: [
    {
      src: "/images/stays/caldera-white/01.webp",
      alt: {
        en: "Whitewashed terraces and a blue pool cut into the cliff high above Santorini's caldera",
        ar: "مصاطب مطليّة بالأبيض ومسبح أزرق مقتطَع من الجرف عاليًا فوق كالديرا سانتوريني",
      },
      caption: {
        en: "Three hundred metres of air between the pool and the sea.",
        ar: "ثلاثمئة متر من الهواء بين المسبح والبحر.",
      },
    },
    {
      src: "/images/stays/caldera-white/02.webp",
      alt: {
        en: "Breakfast table on a white terrace overlooking the caldera, with a ship crossing the bay below",
        ar: "مائدة فطور على شرفة بيضاء تطلّ على الكالديرا، وسفينة تعبر الخليج في الأسفل",
      },
      caption: {
        en: "Breakfast is carried down to your own terrace.",
        ar: "يُحمل الفطور إلى شرفتك الخاصة.",
      },
    },
    {
      src: "/images/stays/caldera-white/03.webp",
      alt: {
        en: "White roof terrace with an outdoor sofa on the caldera rim at Imerovigli, looking along the cliffs to Fira",
        ar: "سطح أبيض عليه أريكة خارجية على حافة الكالديرا في إيميروفيغلي، مطلّ على امتداد الجروف حتى فيرا",
      },
      caption: {
        en: "The rim path to Fira starts just beyond the parapet.",
        ar: "ممشى الحافة إلى فيرا يبدأ خلف الحاجز مباشرة.",
      },
    },
  ],
  maxGuests: 36,
  amenities: ["pool", "sea-view", "hot-tub", "spa", "bar", "breakfast", "air-conditioning", "wifi", "airport-transfer"],
  rating: 4.7,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "cave-studio",
      name: { en: "Cave Studio", ar: "استوديو الكهف" },
      description: {
        en: "A single vaulted room with a built-in bed platform, a shower carved into the rock and a terrace with two loungers facing the volcano.",
        ar: "غرفة معقودة واحدة بمصطبة سرير مبنيّة، ودُشّ منحوت في الصخر، وشرفة بكرسيَّي استلقاء قبالة البركان.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 28,
      pricePerNight: 480,
    },
    {
      id: "caldera-plunge-suite",
      name: { en: "Caldera Plunge Suite", ar: "جناح الكالديرا بحوض خاص" },
      description: {
        en: "Bedroom and sitting room in two connected vaults, with a heated plunge pool on the terrace, set so that the waterline and the horizon meet.",
        ar: "غرفة نوم وصالون في قبوين متصلين، وعلى الشرفة حوض غطس مدفَّأ وُضع بحيث يلتقي سطح مائه بخطّ الأفق.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 45,
      pricePerNight: 820,
    },
    {
      id: "skaros-villa",
      name: { en: "Skaros Villa", ar: "فيلا سكاروس" },
      description: {
        en: "A former captain's house at the top of the property: two bedrooms, a kitchen for late suppers, a private pool and a roof terrace with a full sweep from Akrotiri lighthouse to Oia.",
        ar: "بيت قبطان قديم في أعلى المكان: غرفتا نوم، ومطبخ لعشاء متأخر، ومسبح خاص، وسطح يمسح الأفق كله من فنار أكروتيري إلى أويا.",
      },
      sleeps: 4,
      beds: { en: "2 king beds", ar: "سريران كينغ" },
      sizeSqm: 95,
      pricePerNight: 1480,
    },
  ],
  featured: false,
};

export default calderaWhite;
