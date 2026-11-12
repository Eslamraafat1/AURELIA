import type { Experience } from "@/lib/types";

const kyotoTeaCeremony: Experience = {
  slug: "kyoto-tea-ceremony",
  title: {
    en: "One Bowl, One Meeting: A Private Tea Ceremony",
    ar: "وعاء واحد ولقاء واحد: جلسة شاي خاصة",
  },
  destinationSlug: "kyoto",
  category: "culture",
  summary: {
    en: "Ninety unhurried minutes on tatami in a Higashiyama tea room, where a host trained in the Urasenke tradition prepares matcha for you and then hands you the whisk.",
    ar: "تسعون دقيقة هادئة على حصير التاتامي في غرفة شاي بحيّ هيغاشياما، تُعدّ لك فيها مضيّفة تتلمذت على تقليد أوراسينكه شاي الماتشا، ثم تناولك المخفقة.",
  },
  description: [
    {
      en: "You leave your shoes, your phone and most of your sentences at the door. The room is four and a half mats, lit from one side through paper screens; an iron kettle ticks over charcoal, and a single camellia stands in the alcove under a scroll chosen for the day. Nothing in here is decoration. Each object has been placed for this afternoon and for you, which is what the phrase on the host's lips means: ichi-go ichi-e, one time, one meeting.",
      ar: "تترك عند الباب حذاءك وهاتفك وأكثر كلامك. الغرفة أربع حصائر ونصف، يدخلها الضوء من جهة واحدة عبر حواجز الورق؛ غلاية حديدية تئزّ فوق الفحم، وزهرة كاميليا وحيدة في المشكاة تحت لفيفة خطّ اختيرت لهذا اليوم. لا شيء هنا للزينة. كل غرض وُضع في مكانه من أجل هذه الظهيرة ومن أجلك، وهذا معنى العبارة التي تردّدها المضيّفة: «إيتشي-غو إيتشي-إيه»، مرة واحدة ولقاء واحد.",
    },
    {
      en: "Sayuri has practised tea for thirty years and explains just enough. You watch the silk cloth folded, the bowl warmed, the bamboo scoop tapped twice on the rim. A seasonal sweet from a neighbourhood confectioner comes first, so its sugar can meet the bitterness of the tea. Then the bowl is turned and set in front of you: thick green foam, the smell of cut grass and warm stone.",
      ar: "تمارس سايوري فنّ الشاي منذ ثلاثين عامًا، وتشرح بالقدر الكافي لا أكثر. تراقب طيّ منديل الحرير، وتدفئة الوعاء، ونقرتين بمغرفة الخيزران على حافته. تسبق الشايَ قطعة حلوى موسمية من حلواني الحيّ، ليلاقي سكّرُها مرارةَ الشاي. ثم يُدار الوعاء ويوضع أمامك: رغوة خضراء كثيفة ورائحة عشب مقصوص وحجر دافئ.",
    },
    {
      en: "In the second half the roles reverse. You whisk your own bowl — wrist loose, tracing the letter M — and learn why it is turned twice before drinking. No one will correct your kneeling; a low stool is there if you need it. You walk back out into the lanes below Kōdai-ji hearing the city a little differently.",
      ar: "في النصف الثاني تنقلب الأدوار. تخفق وعاءك بنفسك، بمعصم مرتخٍ يرسم حرف M، وتعرف لماذا يُدار الوعاء مرتين قبل الشرب. لن يصحّح أحد جلستك على ركبتيك؛ وثمة مقعد منخفض إن احتجت إليه. ثم تخرج إلى الأزقة أسفل معبد كوداي-جي وأنت تسمع المدينة على نحو مختلف قليلًا.",
    },
  ],
  durationHours: 1.5,
  groupSizeMax: 6,
  pricePerPerson: 95,
  images: [
    {
      src: "/images/experiences/kyoto-tea-ceremony/01.webp",
      alt: {
        en: "A tea host in a pale kimono kneels on tatami preparing matcha beside an iron kettle, in front of paper screens and a painted pine",
        ar: "مضيّفة شاي بكيمونو فاتح تجثو على التاتامي وتُعدّ الماتشا بجوار غلاية حديدية، أمام حواجز ورقية ولوحة صنوبر",
      },
      caption: {
        en: "Every movement has been practised until it looks like no effort at all.",
        ar: "كل حركة تمرّنت عليها اليد حتى صارت تبدو بلا جهد.",
      },
    },
    {
      src: "/images/experiences/kyoto-tea-ceremony/02.webp",
      alt: {
        en: "A bowl of whisked matcha is set down on tatami in front of seated guests, with more tea bowls lined along the mat",
        ar: "وعاء من الماتشا المخفوق يوضع على التاتامي أمام ضيوف جالسين، وأوعية شاي أخرى مصفوفة على امتداد الحصير",
      },
      caption: {
        en: "The bowl is turned so that its best side faces the guest.",
        ar: "يُدار الوعاء ليكون أجمل وجوهه قبالة الضيف.",
      },
    },
  ],
  highlights: [
    {
      en: "A full temae prepared in front of you by a host of thirty years' practice",
      ar: "طقس «تيماي» كامل تُعدّه أمامك مضيّفة لها ثلاثون عامًا من الممارسة",
    },
    {
      en: "Seasonal wagashi made that morning by a neighbourhood confectioner",
      ar: "حلوى «واغاشي» موسمية صنعها حلواني الحيّ صباح اليوم نفسه",
    },
    {
      en: "Whisk your own bowl of ceremonial-grade Uji matcha",
      ar: "تخفق بيدك وعاءك من ماتشا أوجي الفاخرة المخصّصة للطقوس",
    },
    {
      en: "A quiet tatami room for six guests at most",
      ar: "غرفة تاتامي هادئة لستة ضيوف على الأكثر",
    },
  ],
  schedule: [
    {
      time: "14:00",
      title: { en: "Meet at Yasaka Shrine", ar: "اللقاء عند ضريح ياساكا" },
      body: {
        en: "Your host's assistant meets you at the vermilion west gate and walks you ten minutes through the back lanes to the tea house.",
        ar: "تستقبلك مساعدة المضيّفة عند البوابة الغربية القرمزية، وتمشي معك عشر دقائق في الأزقة الخلفية إلى بيت الشاي.",
      },
    },
    {
      time: "14:15",
      title: { en: "The garden path", ar: "ممرّ الحديقة" },
      body: {
        en: "Rinse your hands at the stone basin, step up onto the tatami, and take a moment with the scroll and the flower in the alcove.",
        ar: "تغسل يديك عند الحوض الحجري، وتصعد إلى التاتامي، وتقف لحظة أمام اللفيفة والزهرة في المشكاة.",
      },
    },
    {
      time: "14:30",
      title: { en: "Sweet, then tea", ar: "الحلوى ثم الشاي" },
      body: {
        en: "Sayuri performs the ceremony in near silence and serves each guest a bowl of usucha, thin whisked matcha.",
        ar: "تؤدّي سايوري الطقس في صمت شبه تام، وتقدّم لكل ضيف وعاءً من «أوسوتشا»، الماتشا الخفيفة المخفوقة.",
      },
    },
    {
      time: "15:00",
      title: { en: "Your turn with the whisk", ar: "دورك مع المخفقة" },
      body: {
        en: "Questions are welcome now. You prepare a bowl yourself and handle the utensils: the bamboo whisk, the scoop, the lacquered caddy.",
        ar: "الأسئلة مرحّب بها الآن. تُعدّ وعاءً بنفسك وتتعرّف إلى الأدوات: مخفقة الخيزران والمغرفة وعلبة الشاي المطليّة.",
      },
    },
    {
      time: "15:30",
      title: { en: "Farewell", ar: "الوداع" },
      body: {
        en: "A bow at the door, and the lanes around Kōdai-ji and Nene-no-Michi are yours for the late afternoon.",
        ar: "انحناءة عند الباب، ثم تصير أزقة كوداي-جي وطريق «نيني-نو-ميتشي» ملكًا لك حتى آخر النهار.",
      },
    },
  ],
  included: [
    { en: "Private tea room and host for your group", ar: "غرفة شاي ومضيّفة خاصتان بمجموعتك" },
    { en: "Ceremonial-grade matcha from Uji", ar: "ماتشا فاخرة من أوجي" },
    { en: "Seasonal wagashi sweet", ar: "حلوى واغاشي موسمية" },
    { en: "English-speaking assistant throughout", ar: "مساعدة تتحدث الإنجليزية طوال الجلسة" },
    { en: "Low stools for guests who prefer not to kneel", ar: "مقاعد منخفضة لمن لا يفضّل الجلوس على الركبتين" },
  ],
  meetingPoint: {
    label: {
      en: "West Gate (Nishi-rōmon) of Yasaka Shrine, Gion",
      ar: "البوابة الغربية (نيشي-رومون) لضريح ياساكا، غيون",
    },
    coords: { lat: 35.004, lng: 135.778 },
  },
  featured: true,
};

export default kyotoTeaCeremony;
