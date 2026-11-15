import type { Accommodation } from "@/lib/types";

const kayaStoneHouse: Accommodation = {
  slug: "kaya-stone-house",
  name: { en: "Kaya Stone House", ar: "بيت كايا الحجري" },
  destinationSlug: "cappadocia",
  type: "boutique-hotel",
  tagline: {
    en: "Rooms carved into the rock below Uçhisar's citadel",
    ar: "غرف منحوتة في الصخر تحت قلعة أوتشيسار",
  },
  description: [
    {
      en: "Kaya means rock, and the name is a plain description. Half of this house was built, in honey-coloured ashlar with carved lintels; the other half was dug, room by room, into the soft volcanic tuff of the hill that ends in Uçhisar's citadel. Eleven rooms now occupy what were stables, a grape press and a family's winter quarters. The walls still carry the chisel marks, and the temperature inside barely moves between a July afternoon and a January night.",
      ar: "«كايا» تعني الصخر بالتركية، والاسم وصف مباشر لا أكثر. نصف هذا البيت مبنيّ بحجر منحوت بلون العسل وأعتاب مزخرفة؛ ونصفه الآخر محفور، غرفةً غرفة، في حجر التوف البركاني الطريّ للتلّ الذي ينتهي بقلعة أوتشيسار. إحدى عشرة غرفة تشغل اليوم ما كان إسطبلات ومعصرة عنب ومأوى شتويًا لعائلة. ما زالت الجدران تحمل آثار الإزميل، والحرارة في الداخل لا تكاد تتغيّر بين ظهيرة يوليو وليلة يناير.",
    },
    {
      en: "The terraces step down toward Pigeon Valley, and the morning ritual is the same for everyone: coffee in a blanket at six, the sky turning apricot, then a hundred balloons lifting out of the Göreme valleys and drifting past at eye level. Breakfast follows on the same terrace — clotted kaymak with honeycomb, village cheeses, menemen in a copper pan, bread from the wood oven by the gate.",
      ar: "تنحدر المصاطب درجةً درجة نحو وادي الحمام، وطقس الصباح واحد للجميع: قهوة وأنت ملتفّ ببطانية عند السادسة، وسماء تميل إلى لون المشمش، ثم مئة منطاد ترتفع من وديان غوريمِه وتمرّ أمامك في مستوى النظر. يليها الفطور على المصطبة نفسها: قيمر مع قرص العسل، وأجبان القرية، و«مينيمِن» في مقلاة نحاسية، وخبز من الفرن الحطبي عند البوابة.",
    },
    {
      en: "Uçhisar is the highest village in the region and quieter than Göreme, ten minutes away by road. A footpath from the bottom of the garden drops into Pigeon Valley and comes out in Göreme about an hour later. In the evening there is a small hammam cut into the rock, a fire in the vaulted sitting room, and local Emir and Öküzgözü wines poured by people who know the growers.",
      ar: "أوتشيسار أعلى قرى المنطقة وأهدأ من غوريمِه التي تبعد عشر دقائق بالسيارة. من أسفل الحديقة ينزل درب للمشاة إلى وادي الحمام ويخرج في غوريمِه بعد نحو ساعة. وفي المساء حمّام صغير محفور في الصخر، ونار في الصالون المعقود، ونبيذ محلي من عنب «إمير» و«أوكوزغوزو» يسكبه لك مَن يعرفون أصحاب الكروم بأسمائهم.",
    },
  ],
  locationLabel: {
    en: "Uçhisar, 10 minutes from Göreme",
    ar: "أوتشيسار، على بُعد 10 دقائق من غوريمِه",
  },
  coords: { lat: 38.63, lng: 34.806 },
  images: [
    {
      src: "/images/stays/kaya-stone-house/01.webp",
      alt: {
        en: "Stone cave house built against pale fairy chimneys under a deep blue Cappadocian sky",
        ar: "بيت كهفي حجري ملتصق بمداخن الجنّيات الشاحبة تحت سماء كبادوكيا شديدة الزرقة",
      },
      caption: {
        en: "Half built, half carved: a cave house in the tuff.",
        ar: "نصفه مبنيّ ونصفه منحوت: بيت كهفي في حجر التوف.",
      },
    },
    {
      src: "/images/stays/kaya-stone-house/02.webp",
      alt: {
        en: "Stone-paved hotel terrace in Uçhisar with wooden tables, clay jars and a glazed breakfast room",
        ar: "مصطبة فندق مبلّطة بالحجر في أوتشيسار، عليها طاولات خشبية وجرار فخارية وقاعة فطور زجاجية",
      },
      caption: {
        en: "The breakfast terrace, open to the whole valley.",
        ar: "مصطبة الفطور، مفتوحة على الوادي كله.",
      },
    },
    {
      src: "/images/stays/kaya-stone-house/03.webp",
      alt: {
        en: "Stone houses of Uçhisar stacked on the slope beneath the village's honeycombed rock citadel",
        ar: "بيوت أوتشيسار الحجرية متراصّة على السفح تحت قلعة القرية الصخرية المثقَّبة كقرص العسل",
      },
      caption: {
        en: "Uçhisar, climbing toward its citadel of rock.",
        ar: "أوتشيسار، صاعدةً نحو قلعتها الصخرية.",
      },
    },
  ],
  maxGuests: 24,
  amenities: ["breakfast", "restaurant", "hammam", "fireplace", "mountain-view", "garden", "wifi", "airport-transfer"],
  rating: 4.8,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "arch-room",
      name: { en: "Stone Arch Room", ar: "غرفة القوس الحجري" },
      description: {
        en: "In the built wing, under a barrel vault of cut stone, with kilims on the floor and a window framing the citadel. Bright, simple and the easiest on anyone wary of sleeping underground.",
        ar: "في الجناح المبنيّ، تحت قبو من الحجر المنحوت، بسجّاد كِليم على الأرض ونافذة تؤطّر القلعة. مضيئة وبسيطة، وهي الأنسب لمن يتهيّب النوم تحت الأرض.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 24,
      pricePerNight: 230,
    },
    {
      id: "cave-suite",
      name: { en: "Cave Suite", ar: "جناح الكهف" },
      description: {
        en: "A true cave: bed alcove, niches for lamps and a deep stone bath, all carved from one mass of tuff. Silent, dark when you want it, and always around 18 degrees.",
        ar: "كهف حقيقي: تجويف للسرير، ومشاكٍ للمصابيح، وحوض حجري عميق، كلها منحوتة من كتلة واحدة من التوف. صامت، معتم متى شئت، وحرارته نحو 18 درجة على الدوام.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 38,
      pricePerNight: 370,
    },
    {
      id: "pigeon-valley-terrace-suite",
      name: { en: "Pigeon Valley Terrace Suite", ar: "جناح مصطبة وادي الحمام" },
      description: {
        en: "Two cave rooms joined by an arch, with a fireplace and a private terrace on the valley edge — the best seat in the house for the balloons, and you need not leave your bed for it.",
        ar: "غرفتان كهفيتان يصل بينهما قوس، مع موقد ومصطبة خاصة على حافة الوادي؛ أفضل مقعد في البيت لمشاهدة المناطيد، ولا حاجة إلى مغادرة السرير من أجلها.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 daybed", ar: "سرير كينغ وأريكة سرير" },
      sizeSqm: 56,
      pricePerNight: 560,
    },
  ],
  featured: true,
};

export default kayaStoneHouse;
