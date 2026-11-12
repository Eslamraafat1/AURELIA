import type { Experience } from "@/lib/types";

const santoriniVineyardTasting: Experience = {
  slug: "santorini-vineyard-tasting",
  title: {
    en: "Vines Like Nests: A Volcanic Vineyard Tasting",
    ar: "كروم كالأعشاش: تذوّق في كرمة بركانية",
  },
  destinationSlug: "santorini",
  category: "culinary",
  summary: {
    en: "Walk among centuries-old basket vines on Santorini's ash fields with a fourth-generation grower, then taste Assyrtiko and Vinsanto in a cave cellar with a table of island dishes.",
    ar: "تمشي بين كروم معمّرة مجدولة كالسلال في حقول الرماد بسانتوريني برفقة مزارعة من الجيل الرابع، ثم تتذوّق الأسيرتيكو والفينسانتو في قبو منحوت في الصخر مع مائدة من أطباق الجزيرة.",
  },
  description: [
    {
      en: "The first surprise is that you cannot see the vineyard. There are no rows, no posts, no wires; only a field of pale pumice scattered with what look like green wreaths left lying on the ground. Each one is a kouloura, a vine woven year after year into a low basket so the grapes can ripen inside it, sheltered from the meltemi wind and the midsummer sun. Kneel beside one and you find the trunk as thick as a wrist. Some of these root systems are older than the Greek state.",
      ar: "أول ما يدهشك أنك لا ترى الكرمة. لا صفوف ولا أوتاد ولا أسلاك؛ مجرد حقل من الخفّاف الباهت تتناثر فيه أشكال كأنها أكاليل خضراء تُركت على الأرض. كل واحدة منها «كولورا»: دالية تُجدل عامًا بعد عام سلّةً واطئة لينضج العنب في جوفها، محتميًا من ريح الميلتيمي ومن شمس منتصف الصيف. اجثُ بجانب إحداها فتجد جذعها بغلظ المعصم. وبعض هذه الجذور أقدم من الدولة اليونانية نفسها.",
    },
    {
      en: "Eleni's family has farmed these plots near Akrotiri for four generations. She explains how the island grows wine with almost no rain: the porous volcanic soil drinks the sea mist that rolls in at night, and because phylloxera never survived in it, the vines here were never grafted. She shows you how a basket is woven, lets you taste a grape of Assyrtiko, all lemon and salt, and tells you what harvest is like when it starts in early August, before dawn, by hand.",
      ar: "تزرع عائلة إيليني هذه القطع قرب أكروتيري منذ أربعة أجيال. تشرح كيف تُنبت الجزيرة نبيذها بلا مطر يُذكر: التربة البركانية المسامية تشرب ضباب البحر الذي يزحف ليلًا، ولأن حشرة الفيلوكسرا لم تعش فيها قط، لم تُطعَّم الكروم هنا يومًا. تريك كيف تُجدل السلّة، وتذيقك حبّة من عنب الأسيرتيكو، كلّها ليمون وملح، وتحكي لك عن القطاف حين يبدأ مطلع أغسطس، قبل الفجر، باليد.",
    },
    {
      en: "The tasting is in a canava, a vaulted cellar dug into the soft rock of Megalochori, cool even in July. Five wines: two Assyrtikos, one bone-dry and one aged in oak; the floral Aidani; a red Mavrotragano; and Vinsanto, the amber sweet wine made from grapes dried in the sun for two weeks. With them come fava purée with capers, tomato fritters, white aubergine and fresh chloro cheese. You finish on the terrace as the fields turn gold. Grape must and local sodas are poured for anyone not drinking.",
      ar: "يجري التذوّق في «كانافا»، قبو معقود محفور في صخر ميغالوخوري الليّن، بارد حتى في يوليو. خمسة أنواع من النبيذ: أسيرتيكو بوجهين، أحدهما جافّ صِرف والآخر معتّق في البلوط؛ وأيداني العَطِر؛ وأحمر من مافروتراغانو؛ ثم فينسانتو، النبيذ الحلو الكهرماني المصنوع من عنب جُفّف في الشمس أسبوعين. ومعها مهروس الفافا بالكبر، وأقراص الطماطم المقلية، والباذنجان الأبيض، وجبن «خلورو» الطازج. وتختم على الشرفة والحقول تكتسي ذهبًا. ولمن لا يشرب الكحول عصير عنب طازج ومشروبات محلية.",
    },
  ],
  durationHours: 4,
  groupSizeMax: 8,
  pricePerPerson: 150,
  images: [
    {
      src: "/images/experiences/santorini-vineyard-tasting/01.webp",
      alt: {
        en: "Low basket-trained vines on pale volcanic soil behind a dry-stone wall, with the white houses of Akrotiri climbing the hill beyond",
        ar: "كروم واطئة مجدولة كالسلال في تربة بركانية باهتة خلف جدار من حجر جافّ، وبيوت أكروتيري البيضاء تصعد التلّة من ورائها",
      },
      caption: {
        en: "Akrotiri: a vineyard with no rows, posts or wires.",
        ar: "أكروتيري: كرمة بلا صفوف ولا أوتاد ولا أسلاك.",
      },
    },
    {
      src: "/images/experiences/santorini-vineyard-tasting/02.webp",
      alt: {
        en: "A gnarled old vine coiled close to dark volcanic soil, its first green shoots backlit by the sun",
        ar: "دالية عتيقة ملتوية تلتفّ قرب تربة بركانية داكنة، وبراعمها الخضراء الأولى يضيئها نور الشمس من الخلف",
      },
      caption: {
        en: "In spring the old wood wakes: a kouloura before its leaves close over.",
        ar: "في الربيع يستيقظ الخشب القديم: «كولورا» قبل أن تكسوها أوراقها.",
      },
    },
  ],
  highlights: [
    {
      en: "A walk through ungrafted basket vines with the grower who tends them",
      ar: "جولة بين كروم مجدولة غير مطعَّمة برفقة المزارعة التي ترعاها",
    },
    {
      en: "Five wines, from mineral Assyrtiko to sun-dried Vinsanto",
      ar: "خمسة أنواع من النبيذ، من الأسيرتيكو المعدني إلى الفينسانتو المجفَّف بالشمس",
    },
    {
      en: "A vaulted canava cellar cut into volcanic rock",
      ar: "قبو «كانافا» معقود منحوت في الصخر البركاني",
    },
    {
      en: "Island meze: fava, tomato fritters, capers, white aubergine",
      ar: "مازة الجزيرة: فافا وأقراص طماطم وكبر وباذنجان أبيض",
    },
    {
      en: "Golden hour on the terrace above the vineyards",
      ar: "ساعة ذهبية على الشرفة فوق الكروم",
    },
  ],
  schedule: [
    {
      time: "16:30",
      title: { en: "Megalochori square", ar: "ساحة ميغالوخوري" },
      body: {
        en: "Meet Eleni under the plane trees by the bell tower and drive ten minutes to the family plots near Akrotiri.",
        ar: "تلتقي إيليني تحت أشجار الدلب قرب برج الجرس، ثم عشر دقائق بالسيارة إلى أراضي العائلة قرب أكروتيري.",
      },
    },
    {
      time: "16:50",
      title: { en: "Among the kouloures", ar: "بين الكولورات" },
      body: {
        en: "An hour in the field: soil in your hands, the weaving of a basket, and the difference between a vine of twenty years and one of two hundred.",
        ar: "ساعة في الحقل: التربة بين يديك، وجدل السلّة، والفرق بين دالية عمرها عشرون عامًا وأخرى عمرها مئتان.",
      },
    },
    {
      time: "18:00",
      title: { en: "Down into the canava", ar: "النزول إلى الكانافا" },
      body: {
        en: "Back in Megalochori, see the old stone treading floor and the barrels where Vinsanto spends its years.",
        ar: "في ميغالوخوري من جديد، ترى معصرة الدوس الحجرية القديمة والبراميل التي يقضي فيها الفينسانتو سنواته.",
      },
    },
    {
      time: "18:30",
      title: { en: "The tasting", ar: "التذوّق" },
      body: {
        en: "Five wines poured in order with a plate matched to each, at one long table.",
        ar: "خمسة أنواع تُصبّ بالترتيب، ومع كل منها طبق يلائمه، على مائدة طويلة واحدة.",
      },
    },
    {
      time: "19:45",
      title: { en: "Terrace at dusk", ar: "الشرفة عند الغسق" },
      body: {
        en: "A last glass outside as the light drops, finishing around 20:30. Timings move with the season's sunset.",
        ar: "كأس أخيرة في الخارج والضوء ينخفض، وينتهي اللقاء نحو 20:30. تتغيّر المواعيد مع وقت الغروب في كل موسم.",
      },
    },
  ],
  included: [
    { en: "Vineyard walk with the grower", ar: "جولة في الكرمة مع المزارعة" },
    { en: "Guided tasting of five Santorini wines", ar: "تذوّق خمسة أنواع من نبيذ سانتوريني مع الشرح" },
    { en: "Plate of island meze paired to the wines", ar: "أطباق مازة من الجزيرة تلائم كل نوع" },
    { en: "Non-alcoholic alternatives on request", ar: "بدائل غير كحولية عند الطلب" },
    { en: "Transfer between Megalochori and the vineyard", ar: "النقل بين ميغالوخوري والكرمة" },
  ],
  meetingPoint: {
    label: {
      en: "Main square of Megalochori, by the bell tower",
      ar: "الساحة الرئيسية في ميغالوخوري، قرب برج الجرس",
    },
    coords: { lat: 36.375, lng: 25.431 },
  },
  featured: false,
};

export default santoriniVineyardTasting;
