import type { Experience } from "@/lib/types";

const patagoniaFitzRoyTrek: Experience = {
  slug: "patagonia-fitz-roy-trek",
  title: {
    en: "To the Foot of Fitz Roy: Laguna de los Tres",
    ar: "إلى قدم فيتز روي: بحيرة لاغونا دي لوس تريس",
  },
  destinationSlug: "patagonia",
  category: "adventure",
  summary: {
    en: "A full day on Patagonia's finest trail: out of El Chaltén before dawn, first light on the granite from Laguna Capri, and a steep last hour to a glacial lake directly beneath Fitz Roy.",
    ar: "يوم كامل على أجمل دروب باتاغونيا: خروج من إل تشالتين قبل الفجر، وأول الضوء على الغرانيت من بحيرة كابري، ثم ساعة أخيرة شديدة الانحدار إلى بحيرة جليدية تحت فيتز روي مباشرة.",
  },
  description: [
    {
      en: "The Tehuelche called the mountain Chaltén, the one that smokes, for the banner of cloud that usually trails from its summit. On a clear morning there is no smoke at all, only 3,405 metres of granite going from violet to ember-orange while the valley below is still dark. We leave the village by headlamp to be in the right place for that, on the shore of Laguna Capri with a thermos open, when the first sun reaches the spires.",
      ar: "سمّى شعب التيويلتشه الجبل «تشالتين»، أي الجبل الذي يدخّن، لراية الغيم التي تجرّها قمته في أغلب الأيام. في صباح صافٍ لا دخان البتّة؛ فقط 3405 أمتار من الغرانيت تتحوّل من البنفسجي إلى برتقالي الجمر والوادي تحتها ما زال معتمًا. نغادر القرية على ضوء مصابيح الرأس لنكون في الموضع المناسب لذلك: على ضفة بحيرة كابري، والترمس مفتوح، حين تبلغ أولى أشعة الشمس الأبراج الصخرية.",
    },
    {
      en: "From there the trail is a long, kind walk through forest of lenga and ñire, bent and silvered by the wind, across plank bridges over milky streams, with the massif growing at the end of every clearing. Martina has guided here for nine seasons and walks with her ears open: she will stop you for the knock of a Magellanic woodpecker, or point up at a condor turning on a thermal. At the Río Blanco the character of the day changes. The last kilometre climbs four hundred metres over rock steps and scree, and it asks for patience more than strength.",
      ar: "من هناك يصير الدرب مسيرًا طويلًا رفيقًا في غابة من أشجار اللينغا والنييري، لوتها الريح وفضّضتها، فوق جسور من ألواح تعبر جداول حليبية اللون، والكتلة الجبلية تكبر في نهاية كل فسحة. مارتينا تعمل مرشدة هنا منذ تسعة مواسم وتمشي مرهفة السمع: توقفك لتصغي إلى نقر نقّار الخشب الماجلاني، أو تشير إلى كوندور يدور على تيار صاعد. وعند نهر ريو بلانكو يتبدّل طبع النهار. الكيلومتر الأخير يصعد أربعمئة متر على درجات صخرية وحصى منهال، ويطلب الصبر أكثر ممّا يطلب القوة.",
    },
    {
      en: "Then the ground levels, the wind hits you, and Laguna de los Tres is simply there: a bowl of blue-green meltwater, a glacier hanging above it, and the whole east face of Fitz Roy rising straight out of the far shore. We eat lunch in the lee of a boulder and walk over the moraine for the view down into Laguna Sucia. The round trip is about twenty-one kilometres. Patagonian weather has the last word, and on days when the wind closes the upper trail Martina turns the walk toward a lower viewpoint instead.",
      ar: "ثم تستوي الأرض وتصفعك الريح، وإذا بلاغونا دي لوس تريس أمامك: حوض من ماء ذائب أزرق مخضرّ، ونهر جليدي معلّق فوقه، والوجه الشرقي لفيتز روي كله ينهض مباشرة من الضفة البعيدة. نتغدّى في ظل صخرة تحجب الريح، ثم نعبر الركام الجليدي لنطلّ على بحيرة لاغونا سوسيا في الأسفل. المسافة ذهابًا وإيابًا نحو واحد وعشرين كيلومترًا. والكلمة الأخيرة لطقس باتاغونيا؛ ففي الأيام التي تغلق فيها الريح أعلى الدرب، تحوّل مارتينا المسير إلى نقطة مشاهدة أدنى.",
    },
  ],
  durationHours: 10,
  groupSizeMax: 6,
  pricePerPerson: 190,
  images: [
    {
      src: "/images/experiences/patagonia-fitz-roy-trek/01.webp",
      alt: {
        en: "The granite spires of Fitz Roy glowing ember-orange at sunrise against a clear blue sky, the foothills below still in black shadow",
        ar: "أبراج فيتز روي الغرانيتية تتوهّج ببرتقالي الجمر عند الشروق قبالة سماء زرقاء صافية، والتلال أسفلها ما زالت في ظلّ أسود",
      },
      caption: {
        en: "Sunrise at El Chaltén: the valley is still in shadow when the summit catches fire.",
        ar: "الشروق في إل تشالتين: الوادي ما زال في الظل حين تشتعل القمة.",
      },
    },
    {
      src: "/images/experiences/patagonia-fitz-roy-trek/02.webp",
      alt: {
        en: "Fitz Roy and its glaciers above the turquoise waters of Laguna de los Tres and Laguna Sucia, with two hikers small on the rocky moraine",
        ar: "فيتز روي وأنهاره الجليدية فوق المياه الفيروزية لبحيرتَي لاغونا دي لوس تريس ولاغونا سوسيا، ومتنزّهان صغيران على الركام الصخري",
      },
      caption: {
        en: "The end of the trail: two lakes, one mountain, and nowhere higher to walk.",
        ar: "نهاية الدرب: بحيرتان وجبل واحد، ولا مكان أعلى يُمشى إليه.",
      },
    },
  ],
  highlights: [
    {
      en: "First light on Fitz Roy from the shore of Laguna Capri",
      ar: "أول الضوء على فيتز روي من ضفة بحيرة كابري",
    },
    {
      en: "Laguna de los Tres, the closest a walker can stand to the east face",
      ar: "لاغونا دي لوس تريس، أقرب نقطة يبلغها الماشي من الوجه الشرقي",
    },
    {
      en: "Southern beech forest with woodpeckers, condors and wind-shaped trees",
      ar: "غابة الزان الجنوبي بنقّاري الخشب والكوندور وأشجار نحتتها الريح",
    },
    {
      en: "A mountain guide and a group of six at most, walking at the group's pace",
      ar: "مرشدة جبلية ومجموعة من ستة على الأكثر، بإيقاع المجموعة نفسها",
    },
    {
      en: "Trail lunch with empanadas, and mate shared at the lake",
      ar: "غداء على الدرب من فطائر الإمبانادا، ومتّة تُتقاسَم عند البحيرة",
    },
  ],
  schedule: [
    {
      time: "06:00",
      title: { en: "Trailhead, El Chaltén", ar: "بداية الدرب، إل تشالتين" },
      body: {
        en: "Meet Martina at the north end of Avenida San Martín. Headlamps on; the start time moves with the season's sunrise.",
        ar: "تلتقي مارتينا عند الطرف الشمالي لجادّة سان مارتين. مصابيح الرأس مضاءة؛ ويتغيّر موعد الانطلاق مع وقت الشروق في كل موسم.",
      },
    },
    {
      time: "07:30",
      title: { en: "Laguna Capri", ar: "بحيرة كابري" },
      body: {
        en: "Four kilometres in. Coffee and medialunas on the shore while the granite turns from pink to gold.",
        ar: "بعد أربعة كيلومترات. قهوة وكرواسان «ميديالوناس» على الضفة والغرانيت يتحوّل من الوردي إلى الذهبي.",
      },
    },
    {
      time: "09:45",
      title: { en: "Poincenot and the Río Blanco", ar: "بوانسينو ونهر ريو بلانكو" },
      body: {
        en: "Through open valley and old forest to the climbers' camp. Refill bottles from the river before the ascent.",
        ar: "عبر وادٍ مفتوح وغابة عتيقة إلى مخيّم المتسلّقين. نملأ القوارير من النهر قبل الصعود.",
      },
    },
    {
      time: "10:15",
      title: { en: "The final climb", ar: "الصعود الأخير" },
      body: {
        en: "One steep hour, taken slowly with poles, gaining 400 metres to the moraine rim.",
        ar: "ساعة شديدة الانحدار تُقطع على مهل وبعصيّ المشي، نرتفع فيها 400 متر إلى حافة الركام الجليدي.",
      },
    },
    {
      time: "11:15",
      title: { en: "Laguna de los Tres", ar: "لاغونا دي لوس تريس" },
      body: {
        en: "Lunch below the east face, mate passed round, and a short walk to the Laguna Sucia viewpoint.",
        ar: "غداء تحت الوجه الشرقي، والمتّة تدور بين الأيدي، ثم مسير قصير إلى مطلّ لاغونا سوسيا.",
      },
    },
    {
      time: "12:30",
      title: { en: "The long way home", ar: "طريق العودة الطويل" },
      body: {
        en: "Down with care, then the easy forest miles back to the village by about 16:00.",
        ar: "نزول بحذر، ثم كيلومترات الغابة الهيّنة عودةً إلى القرية نحو 16:00.",
      },
    },
  ],
  included: [
    { en: "Certified mountain guide, maximum six guests", ar: "مرشدة جبلية معتمدة، ستة ضيوف على الأكثر" },
    { en: "Trail breakfast, packed lunch and hot drinks", ar: "فطور على الدرب وغداء محمول ومشروبات ساخنة" },
    { en: "Walking poles and headlamp", ar: "عصيّ مشي ومصباح رأس" },
    { en: "National park entrance fee", ar: "رسم دخول المنتزه الوطني" },
    { en: "First-aid kit and satellite communicator carried by the guide", ar: "حقيبة إسعافات أولية وجهاز اتصال بالأقمار الصناعية تحملهما المرشدة" },
  ],
  meetingPoint: {
    label: {
      en: "Fitz Roy trailhead (Sendero al Fitz Roy), north end of Avenida San Martín, El Chaltén",
      ar: "بداية درب فيتز روي (سينديرو أل فيتز روي)، الطرف الشمالي لجادّة سان مارتين، إل تشالتين",
    },
    coords: { lat: -49.32, lng: -72.893 },
  },
  featured: true,
};

export default patagoniaFitzRoyTrek;
