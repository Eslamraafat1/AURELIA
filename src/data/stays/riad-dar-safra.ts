import type { Accommodation } from "@/lib/types";

const riadDarSafra: Accommodation = {
  slug: "riad-dar-safra",
  name: { en: "Riad Dar Safra", ar: "رياض دار الصفراء" },
  destinationSlug: "marrakech",
  type: "boutique-hotel",
  tagline: {
    en: "A saffron-walled courtyard house deep in the medina",
    ar: "بيت بفناء زعفراني الجدران في قلب المدينة العتيقة",
  },
  description: [
    {
      en: "The door is studded cedar in a blank pink wall, at the end of a derb in the Mouassine quarter too narrow for anything wider than a handcart. Behind it the noise of the medina stops as if someone had closed a book. Dar Safra — the yellow house — takes its name from the saffron-tinted tadelakt of its courtyard, polished by hand with river stones until the walls hold the light like the inside of a shell.",
      ar: "الباب من خشب الأرز المرصّع بالمسامير، في جدار وردي أصمّ عند نهاية درب في حيّ المواسين لا يتّسع لما هو أعرض من عربة يد. وخلفه ينقطع ضجيج المدينة كأن أحدًا أغلق كتابًا. تأخذ «دار الصفراء» اسمها من «التادلاكت» الزعفراني الذي يكسو فناءها، وقد صُقل باليد بحصى الوادي حتى صارت الجدران تحفظ الضوء كباطن صدَفة.",
    },
    {
      en: "It is a true riad: four orange trees, a zellige fountain at the centre, and seven rooms opening onto galleries of carved cedar on two floors. Breakfast is laid in the courtyard — msemen off the griddle, amlou, orange juice pressed while you wait — and dinner, ordered in the morning, might be a lamb tagine with prunes or a seven-vegetable couscous on Fridays. Downstairs there is a small hammam with a marble slab and black soap; upstairs, a plunge pool tiled in bottle green.",
      ar: "هو رياض بالمعنى الأصيل: أربع شجرات برتقال، ونافورة من الزليج في الوسط، وسبع غرف تنفتح على أروقة من الأرز المنقوش في طابقين. يُمدّ الفطور في الفناء: مسمّن ساخن من الصاج، وأملو، وعصير برتقال يُعصر أمامك؛ أما العشاء، ويُطلب في الصباح، فقد يكون طاجين لحم بالبرقوق، أو كسكسًا بسبع خضار أيام الجمعة. في الأسفل حمّام صغير بمصطبة رخامية وصابون بلدي، وفي الأعلى حوض للغطس مبلّط بأخضر قاتم.",
    },
    {
      en: "The roof is where the house keeps its view: storks on the ramparts, the Koutoubia minaret to the south and, on a clear winter morning, the whole snow line of the High Atlas. The Mouassine fountain is two minutes away, the dyers' souk five, Jemaa el-Fna ten — and someone from the house will walk you the first time, because nobody finds the door twice without help.",
      ar: "وفي السطح يحتفظ البيت بإطلالته: لقالق على الأسوار، وصومعة الكتبية جنوبًا، وفي صباح شتوي صافٍ خطّ الثلج كاملًا على قمم الأطلس الكبير. سقاية المواسين على بُعد دقيقتين، وسوق الصبّاغين خمس دقائق، وساحة جامع الفنا عشر؛ وسيرافقك أحد أهل الدار في المرة الأولى، فلا أحد يهتدي إلى الباب مرتين بلا دليل.",
    },
  ],
  locationLabel: {
    en: "Mouassine, 10 minutes' walk from Jemaa el-Fna",
    ar: "حيّ المواسين، على بُعد 10 دقائق سيرًا من ساحة جامع الفنا",
  },
  coords: { lat: 31.63, lng: -7.99 },
  images: [
    {
      src: "/images/stays/riad-dar-safra/01.webp",
      alt: {
        en: "Riad courtyard in Marrakech with slender trees, a stone fountain strewn with rose petals and a green zellige wall panel",
        ar: "فناء رياض في مراكش فيه أشجار نحيلة ونافورة حجرية تنتثر عليها بتلات الورد ولوحة جدارية من الزليج الأخضر",
      },
      caption: {
        en: "Trees, a fountain, zellige: the grammar of a Marrakech courtyard.",
        ar: "شجر ونافورة وزليج: أبجدية الفناء المراكشي.",
      },
    },
    {
      src: "/images/stays/riad-dar-safra/02.webp",
      alt: {
        en: "Planted riad courtyard seen from the upper gallery, with a round table and white chairs on a tiled floor",
        ar: "فناء رياض مزروع يُرى من الرواق العلوي، وفيه مائدة مستديرة وكراسٍ بيضاء على أرضية مبلّطة",
      },
      caption: {
        en: "Breakfast is laid in the courtyard, under the orange leaves.",
        ar: "يُمدّ الفطور في الفناء، تحت أوراق البرتقال.",
      },
    },
    {
      src: "/images/stays/riad-dar-safra/03.webp",
      alt: {
        en: "Riad suite with a tadelakt fireplace, a carved lantern, tall shuttered windows and a bed beneath a mezzanine",
        ar: "جناح في رياض بموقد من التادلاكت وفانوس منقوش ونوافذ عالية ذات مصاريع وسرير تحت طابق نصفي",
      },
      caption: {
        en: "A fireplace for January, when the medina nights turn cold.",
        ar: "موقد لشهر يناير، حين تبرد ليالي المدينة العتيقة.",
      },
    },
  ],
  maxGuests: 15,
  amenities: ["breakfast", "restaurant", "hammam", "pool", "fireplace", "wifi", "air-conditioning", "airport-transfer"],
  rating: 4.8,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "courtyard-room",
      name: { en: "Courtyard Room", ar: "غرفة الفناء" },
      description: {
        en: "On the ground floor behind tall painted doors, with a carved plaster frieze, a brass lantern and the sound of the fountain. Cool and dim through the hottest afternoons.",
        ar: "في الطابق الأرضي خلف أبواب عالية مزخرفة، بإفريز من الجبس المنقوش وفانوس نحاسي وخرير النافورة. باردة خافتة الضوء في أشدّ ساعات الظهيرة حرًّا.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 22,
      pricePerNight: 210,
    },
    {
      id: "gallery-room",
      name: { en: "Gallery Room", ar: "غرفة الرواق" },
      description: {
        en: "Upstairs on the cedar gallery, with a painted zouak ceiling, a writing table at the window and a tadelakt bathroom the colour of terracotta.",
        ar: "في الطابق العلوي على رواق الأرز، بسقف مرسوم بفنّ «الزواق»، وطاولة للكتابة عند النافذة، وحمّام من التادلاكت بلون الطين المحروق.",
      },
      sleeps: 2,
      beds: { en: "1 king bed or 2 single beds", ar: "سرير كينغ أو سريران مفردان" },
      sizeSqm: 28,
      pricePerNight: 290,
    },
    {
      id: "safra-suite",
      name: { en: "Safra Suite", ar: "جناح الصفراء" },
      description: {
        en: "The old reception salon of the house: six-metre ceilings, a fireplace for January nights, a sitting alcove piled with Beni Ourain rugs and a private stair to the roof terrace.",
        ar: "صالون الاستقبال القديم في الدار: سقف بارتفاع ستة أمتار، وموقد لليالي يناير، وركن جلوس تتراكم فيه سجاجيد بني وراين، ودرج خاص يصعد إلى السطح.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 daybed", ar: "سرير كينغ وأريكة سرير" },
      sizeSqm: 46,
      pricePerNight: 430,
    },
  ],
  featured: true,
};

export default riadDarSafra;
