import type { Accommodation } from "@/lib/types";

const chaletAlpenglow: Accommodation = {
  slug: "chalet-alpenglow",
  name: { en: "Chalet Alpenglow", ar: "شاليه ألبنغلو" },
  destinationSlug: "swiss-alps",
  type: "mountain-lodge",
  tagline: {
    en: "A sun-darkened chalet on the car-free shelf of Wengen",
    ar: "شاليه لوّحته الشمس على شرفة فينغن الخالية من السيارات",
  },
  description: [
    {
      en: "No road reaches Wengen. You leave the car in Lauterbrunnen and take the rack railway up the valley wall, fourteen minutes of waterfalls and tilted pasture, and when the train pulls away the loudest sound is cowbells. Chalet Alpenglow is a ten-minute walk from the station, at the edge of the village where the meadows begin: a timber house of 1908, its larch boards burnt almost black by a century of sun, with red geraniums on every balcony and the Jungfrau filling the south.",
      ar: "لا طريق يصل إلى فينغن. تترك السيارة في لاوتربرونن وتصعد جدار الوادي بالقطار المسنَّن، أربع عشرة دقيقة من الشلالات والمراعي المائلة، وحين يبتعد القطار يكون أعلى صوت حولك أجراس الأبقار. يبعد «شاليه ألبنغلو» عشر دقائق سيرًا عن المحطة، عند طرف القرية حيث تبدأ المروج: بيت خشبي من عام 1908، سوّدت الشمس ألواحه من خشب الأرزية على مدى قرن، وعلى كل شرفة إبرة الراعي الحمراء، وقمة يونغفراو تملأ الجنوب.",
    },
    {
      en: "The name is the reason to be on the terrace at dusk, when the snowfields above turn from white to rose to ember for a few minutes and the valley has already gone blue. Inside there are twelve rooms panelled in pale spruce, a Stübli with a tiled stove where fondue and rösti are served without irony, and a cellar of Valais and Lake Thun wines. The spa is small and exactly right: a sauna with a window, a steam room, an outdoor tub of hot water in the snow.",
      ar: "والاسم، ومعناه توهّج الألب، هو ما يدعوك إلى الشرفة عند الغسق، حين تتحوّل حقول الثلج في الأعالي من الأبيض إلى الوردي ثم إلى لون الجمر لبضع دقائق، والوادي قد ازرقّ من قبل. في الداخل اثنتا عشرة غرفة مكسوّة بخشب التنّوب الفاتح، و«شتوبلي» بمدفأة خزفية يُقدَّم فيه الفوندو والروشتي بلا تكلّف، وقبو من نبيذ فاليه وبحيرة تون. أما السبا فصغير وفي محلّه تمامًا: ساونا بنافذة، وغرفة بخار، وحوض ماء ساخن في العراء وسط الثلج.",
    },
    {
      en: "In winter the Männlichen cable car leaves from the village and the Lauberhorn run ends nearly at the door. In summer the same lifts open a network of balcony trails toward Kleine Scheidegg, under the north face of the Eiger. Either way, boots are dried overnight and the kitchen packs a rucksack lunch — Bergkäse, dried sausage, a slab of nut tart — if you ask the evening before.",
      ar: "في الشتاء ينطلق تلفريك مانليشن من القرية، وينتهي منحدر لاوبرهورن عند الباب تقريبًا. وفي الصيف تفتح المصاعد نفسها شبكة من الدروب المعلّقة نحو كلاينه شايدِغ، تحت الوجه الشمالي لجبل آيغر. وفي الحالين تُجفَّف الأحذية ليلًا، ويُعدّ المطبخ زاد الطريق في حقيبة ظهر، جبن جبلي ونقانق مجفّفة وقطعة من فطيرة الجوز، إن طلبت ذلك في المساء السابق.",
    },
  ],
  locationLabel: {
    en: "Wengen, 14 minutes by rack railway from Lauterbrunnen",
    ar: "فينغن، على بُعد 14 دقيقة بالقطار المسنَّن من لاوتربرونن",
  },
  coords: { lat: 46.605, lng: 7.922 },
  images: [
    {
      src: "/images/stays/chalet-alpenglow/01.webp",
      alt: {
        en: "Dark timber chalets and the rack railway at Wengen, with the snow-covered Jungfrau above the Lauterbrunnen valley",
        ar: "شاليهات من الخشب الداكن وسكّة القطار المسنَّن في فينغن، وفوق وادي لاوتربرونن قمة يونغفراو المكلَّلة بالثلج",
      },
      caption: {
        en: "Wengen in July: geraniums, cowbells and the Jungfrau.",
        ar: "فينغن في يوليو: إبرة الراعي وأجراس الأبقار ويونغفراو.",
      },
    },
    {
      src: "/images/stays/chalet-alpenglow/02.webp",
      alt: {
        en: "The village of Wengen under snow on its sunny shelf above the valley, ringed by dark spruce forest",
        ar: "قرية فينغن تحت الثلج على شرفتها المشمسة فوق الوادي، تحيط بها غابة التنّوب الداكنة",
      },
      caption: {
        en: "In winter the village goes quiet and white.",
        ar: "في الشتاء تصمت القرية وتبيضّ.",
      },
    },
    {
      src: "/images/stays/chalet-alpenglow/03.webp",
      alt: {
        en: "The glaciated north-west face of the Jungfrau and the Silberhorn seen from Wengernalp",
        ar: "الوجه الشمالي الغربي الجليدي لقمة يونغفراو وقمة زيلبرهورن كما يُريان من فينغرنالب",
      },
      caption: {
        en: "What fills the south-facing windows.",
        ar: "ما يملأ النوافذ المتّجهة جنوبًا.",
      },
    },
  ],
  maxGuests: 26,
  amenities: ["mountain-view", "fireplace", "spa", "hot-tub", "restaurant", "bar", "breakfast", "wifi"],
  rating: 4.7,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "spruce-room",
      name: { en: "Spruce Room", ar: "غرفة التنّوب" },
      description: {
        en: "Under the eaves on the village side, panelled floor to ceiling, with a duvet as thick as a snowdrift and a dormer window onto rooftops and the Männlichen ridge.",
        ar: "تحت السقف المائل من جهة القرية، مكسوّة بالخشب من الأرض إلى السقف، بلحاف سميك ككومة ثلج ونافذة علوية على الأسطح وحافة مانليشن.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 22,
      pricePerNight: 360,
    },
    {
      id: "jungfrau-balcony-room",
      name: { en: "Jungfrau Balcony Room", ar: "غرفة شرفة يونغفراو" },
      description: {
        en: "South-facing, with a carved wooden balcony wide enough for breakfast and an unobstructed line of sight to the Jungfrau and the Lauterbrunnen valley 400 metres below.",
        ar: "تتّجه جنوبًا، بشرفة خشبية منقوشة تتّسع لمائدة الفطور، وخطّ نظر لا يحجبه شيء نحو يونغفراو ووادي لاوتربرونن على عمق 400 متر.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 30,
      pricePerNight: 520,
    },
    {
      id: "alpenglow-suite",
      name: { en: "Alpenglow Suite", ar: "جناح ألبنغلو" },
      description: {
        en: "The top floor of the old house: a bedroom, a bunk room built like a ship's cabin, a sitting room with a soapstone stove, and a corner balcony that catches the last light on the summits.",
        ar: "الطابق العلوي من البيت القديم: غرفة نوم، وغرفة بأسرّة طابقية مبنيّة كقمرة سفينة، وصالون بمدفأة من الحجر الصابوني، وشرفة ركنية تلتقط آخر الضوء على القمم.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 1 bunk bed", ar: "سرير كينغ وسرير بطابقين" },
      sizeSqm: 64,
      pricePerNight: 940,
    },
  ],
  featured: false,
};

export default chaletAlpenglow;
