import type { Experience } from "@/lib/types";

const marrakechCookingWorkshop: Experience = {
  slug: "marrakech-cooking-workshop",
  title: {
    en: "Tagine and Tangia: A Day in a Marrakech Kitchen",
    ar: "طاجين وطنجية: يوم في مطبخ مراكشي",
  },
  destinationSlug: "marrakech",
  category: "culinary",
  summary: {
    en: "Shop the spice square with a home cook, carry a sealed tangia to the hammam's fire, then build a chicken tagine with preserved lemon over charcoal in a riad courtyard.",
    ar: "تتسوّق في رحبة العطّارين مع طبّاخة بيت، وتحمل طنجية مختومة إلى نار الحمّام، ثم تُعدّ طاجين الدجاج بالليمون المصيَّر على الفحم في فناء رياض.",
  },
  description: [
    {
      en: "Moroccan cooking begins a long way before the stove. It begins in Rahba Kedima, the old spice square, where Khadija buys cumin by smelling it first and argues gently over the price of saffron. She has cooked for weddings in the medina for twenty-five years, and she shops the way she cooks, by hand and by nose: a fistful of coriander, a chicken chosen while you watch, olives the colour of violets, preserved lemons lifted soft and glistening out of their brine.",
      ar: "الطبخ المغربي يبدأ قبل الموقد بمسافة طويلة. يبدأ في الرحبة القديمة، ساحة العطّارين، حيث تشتري خديجة الكمّون بعد أن تشمّه، وتساوم برفق على ثمن الزعفران. تطبخ لأعراس المدينة العتيقة منذ خمسة وعشرين عامًا، وتتسوّق كما تطبخ، باليد والأنف: قبضة قزبر، ودجاجة تُختار أمام عينيك، وزيتون بلون البنفسج، وليمون مصيَّر يُرفع طريًّا لامعًا من محلوله.",
    },
    {
      en: "Then the dish that belongs to this city and no other. Tangia is beef shin, garlic, cumin, saffron, preserved lemon and a spoon of aged butter, packed into a clay urn, sealed with paper and string, and carried to the farnatchi, the man who stokes the furnace of the neighbourhood hammam. He buries it in the hot ash, where it will sit for four hours doing nothing visible at all. You hand yours over at the fire door and go back to the riad to cook.",
      ar: "ثم الطبق الذي يخصّ هذه المدينة دون سواها. الطنجية: موزات لحم البقر وثوم وكمّون وزعفران وليمون مصيَّر وملعقة من السمن الحايل، تُرصّ في قلّة من الفخار، وتُختم بالورق والخيط، ثم تُحمل إلى الفرناتشي، الرجل الذي يوقد فرن حمّام الحيّ. يدفنها في الرماد الحارّ، فتمكث أربع ساعات لا يُرى عليها أيّ أثر. تسلّم طنجيتك عند باب النار وتعود إلى الرياض لتطبخ.",
    },
    {
      en: "In the courtyard, under an orange tree, each guest has a charcoal brazier and a tagine. Khadija shows you how to layer it so nothing catches, how to make the chermoula, when to leave the lid alone. While it murmurs you chop zaalouk and taktouka, knead khobz, and learn to pour mint tea from high enough to raise a foam. Lunch is everything you made, and at the end the tangia comes back from the fire and is tipped out onto a plate, dark and falling apart.",
      ar: "في الفناء، تحت شجرة برتقال، لكل ضيف مجمر فحم وطاجين. تريك خديجة كيف ترصّه طبقات حتى لا يلتصق شيء، وكيف تُحضَّر الشرمولة، ومتى تترك الغطاء وشأنه. وبينما يهمس الطاجين على ناره تُعدّ الزعلوك والتكتوكة، وتعجن الخبز، وتتعلّم صبّ أتاي النعناع من علوّ يكفي لتكوين الرغوة. الغداء هو كل ما صنعته يداك، وفي الختام تعود الطنجية من النار وتُقلب في صحن، داكنة تتفتّت من تلقاء نفسها.",
    },
  ],
  durationHours: 5,
  groupSizeMax: 8,
  pricePerPerson: 110,
  images: [
    {
      src: "/images/experiences/marrakech-cooking-workshop/01.webp",
      alt: {
        en: "A glazed clay tagine dish of chicken and vegetables scattered with coriander on a zellige-tiled table, its conical lid set beside it in a garden",
        ar: "طاجين من الفخار المزجَّج فيه دجاج وخضر منثور عليها القزبر على مائدة من الزلّيج، وغطاؤه المخروطي إلى جانبه في حديقة",
      },
      caption: {
        en: "The lid comes off at the table, and not a minute before.",
        ar: "يُرفع الغطاء على المائدة، لا قبلها بدقيقة.",
      },
    },
    {
      src: "/images/experiences/marrakech-cooking-workshop/02.webp",
      alt: {
        en: "Clay tangia urns, their mouths sealed with paper and string and their sides blackened by ash, standing on an iron counter in Marrakech",
        ar: "قِلال الطنجية الفخارية، أفواهها مختومة بالورق والخيط وجوانبها مسودّة بالرماد، مصفوفة على منضدة حديدية في مراكش",
      },
      caption: {
        en: "Tangia urns back from the hammam's embers, still sealed.",
        ar: "قِلال الطنجية عائدة من جمر الحمّام، وما زالت مختومة.",
      },
    },
  ],
  highlights: [
    {
      en: "A guided shop through Rahba Kedima and the Mouassine market stalls",
      ar: "جولة تسوّق في الرحبة القديمة ودكاكين سوق المواسين",
    },
    {
      en: "Prepare a tangia and deliver it to a working hammam furnace",
      ar: "تُعدّ طنجية وتوصلها بنفسك إلى فرن حمّام ما زال يعمل",
    },
    {
      en: "Your own brazier and tagine: chicken with preserved lemon and olives",
      ar: "مجمرك وطاجينك الخاصّان: دجاج بالليمون المصيَّر والزيتون",
    },
    {
      en: "Cooked salads, hand-kneaded bread and the ritual of mint tea",
      ar: "سلطات مطبوخة وخبز معجون باليد وطقس أتاي النعناع",
    },
    {
      en: "A long courtyard lunch, and the recipes to take home",
      ar: "غداء طويل في الفناء، ووصفات تحملها معك",
    },
  ],
  schedule: [
    {
      time: "10:00",
      title: { en: "Mouassine Fountain", ar: "سقاية المواسين" },
      body: {
        en: "Meet Khadija by the sixteenth-century fountain and walk to the spice square with a basket each.",
        ar: "تلتقي خديجة عند السقاية العائدة إلى القرن السادس عشر، وتمشون إلى رحبة العطّارين ولكلٍّ سلّته.",
      },
    },
    {
      time: "10:20",
      title: { en: "Market round", ar: "جولة السوق" },
      body: {
        en: "Spices, herbs, olives, vegetables and meat, with a lesson in telling real saffron from dyed safflower.",
        ar: "توابل وأعشاب وزيتون وخضر ولحم، مع درس في تمييز الزعفران الحرّ من العصفر المصبوغ.",
      },
    },
    {
      time: "11:15",
      title: { en: "Tangia to the fire", ar: "الطنجية إلى النار" },
      body: {
        en: "Fill and seal the urn at the riad, then carry it round the corner to the farnatchi and see the furnace that heats the baths.",
        ar: "تملأ القلّة وتختمها في الرياض، ثم تحملها إلى الفرناتشي عند المنعطف وترى الفرن الذي يسخّن الحمّام.",
      },
    },
    {
      time: "11:45",
      title: { en: "Tagines and salads", ar: "الطواجن والسلطات" },
      body: {
        en: "Charcoal lit, chermoula pounded, tagines layered. While they cook: zaalouk, taktouka and bread for the communal oven.",
        ar: "يُشعل الفحم وتُدقّ الشرمولة وتُرصّ الطواجن. وفي أثناء نضجها: زعلوك وتكتوكة وخبز لفرن الحومة.",
      },
    },
    {
      time: "13:30",
      title: { en: "Lunch in the courtyard", ar: "الغداء في الفناء" },
      body: {
        en: "Everything to the table at once, the tangia last. Mint tea and orange slices with cinnamon to finish, around 15:00.",
        ar: "كل شيء إلى المائدة دفعة واحدة، والطنجية آخرًا. والختام بأتاي النعناع وشرائح برتقال بالقرفة، نحو 15:00.",
      },
    },
  ],
  included: [
    { en: "Market visit and all ingredients", ar: "جولة السوق وجميع المكوّنات" },
    { en: "Hands-on class with your own brazier and tagine", ar: "درس تطبيقي بمجمرك وطاجينك الخاصّين" },
    { en: "Full lunch with mint tea and seasonal fruit", ar: "غداء كامل مع أتاي النعناع وفاكهة الموسم" },
    { en: "Apron and printed recipes in English or Arabic", ar: "مئزر ووصفات مطبوعة بالعربية أو الإنجليزية" },
    { en: "A small pouch of ras el hanout blended in class", ar: "صرّة صغيرة من رأس الحانوت تُمزج في الدرس" },
  ],
  meetingPoint: {
    label: {
      en: "Mouassine Fountain, Mouassine quarter, Marrakech medina",
      ar: "سقاية المواسين، حيّ المواسين، المدينة العتيقة بمراكش",
    },
    coords: { lat: 31.63, lng: -7.99 },
  },
  featured: true,
};

export default marrakechCookingWorkshop;
