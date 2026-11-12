import type { Experience } from "@/lib/types";

const amalfiSunsetBoat: Experience = {
  slug: "amalfi-sunset-boat",
  title: {
    en: "The Coast from the Water: A Private Sunset Journey",
    ar: "الساحل من الماء: رحلة خاصة عند الغروب",
  },
  destinationSlug: "amalfi-coast",
  category: "nature",
  summary: {
    en: "Three hours aboard a classic wooden gozzo out of Positano: the fjord at Furore, a swim in a cove no road reaches, and aperitivo off the Li Galli islets as the sun goes down.",
    ar: "ثلاث ساعات على متن قارب «غوتسو» خشبي كلاسيكي من بوزيتانو: مضيق فورورِه، وسباحة في خليج لا يبلغه طريق، ثم مقبّلات الغروب قبالة جُزيرات لي غالّي.",
  },
  description: [
    {
      en: "The Amalfi Coast was built to be seen from the sea. From the road it is a sequence of hairpins and bus mirrors; from the water it finally makes sense, a wall of limestone a kilometre high with villages pinned to it like swallows' nests and lemon terraces stepping down to the spray line. You leave Positano's pier at five, when the day boats are coming home and the light has begun to soften.",
      ar: "ساحل أمالفي بُني ليُرى من البحر. من الطريق هو سلسلة من المنعطفات الحادّة ومرايا الحافلات؛ أما من الماء فيتّضح معناه أخيرًا: جدار من الحجر الجيري يعلو كيلومترًا، علقت به القرى كأعشاش السنونو، ومدرّجات الليمون تنزل حتى خطّ الرذاذ. تغادر رصيف بوزيتانو في الخامسة، والقوارب النهارية عائدة والضوء بدأ يلين.",
    },
    {
      en: "Salvatore's boat is a gozzo sorrentino, the broad-beamed wooden fishing hull this coast has built for two centuries, with teak decks and cushions on the bow. He runs east first, close under the cliffs past Praiano and the watchtower at Marina di Praia, and noses into the Fiordo di Furore beneath its high stone bridge. Then he cuts the engine in a cove he will not name on the radio, drops the ladder, and lets the boat swing while you swim in water the colour of a wine bottle.",
      ar: "قارب سالفاتوري «غوتسو سورّنتينو»، هيكل الصيد الخشبي العريض الذي يصنعه هذا الساحل منذ قرنين، بسطح من خشب الساج ووسائد على المقدّمة. يتّجه شرقًا أولًا، لصيقًا بالجروف، مارًّا ببرايانو وبرج المراقبة في مارينا دي برايا، ثم يدسّ مقدّمة القارب في مضيق فورورِه تحت جسره الحجري العالي. بعدها يطفئ المحرّك في خليج لا يذكر اسمه على اللاسلكي، ويُنزل السلّم، ويترك القارب يتأرجح وأنت تسبح في ماء بلون زجاجة نبيذ.",
    },
    {
      en: "For the last hour he turns west and idles off Li Galli, the three islets where Homer's sirens were said to sing. A table appears: chilled Costa d'Amalfi white, mozzarella from Agerola, anchovies from Cetara, slices of sfusato lemon eaten with a pinch of sugar. The sun drops behind the Sorrento peninsula, Positano's lights come on one terrace at a time, and you run home across water gone copper and then slate.",
      ar: "في الساعة الأخيرة يستدير غربًا ويتمهّل قبالة لي غالّي، الجُزيرات الثلاث التي قيل إن حوريات هوميروس كنّ يغنّين عندها. تُمدّ مائدة: نبيذ أبيض مبرّد من كوستا دامالفي (أو عصير ليمون طازج)، وموتزاريلا من أجيرولا، وأنشوفة من تشيتارا، وشرائح ليمون «سفوزاتو» تؤكل برشّة سكّر. تنزل الشمس خلف شبه جزيرة سورّنتو، وتضيء بوزيتانو مصابيحها شرفةً بعد شرفة، وتعود إلى المرسى على ماء صار نحاسيًا ثم أردوازيًا.",
    },
  ],
  durationHours: 3,
  groupSizeMax: 8,
  pricePerPerson: 260,
  images: [
    {
      src: "/images/experiences/amalfi-sunset-boat/01.webp",
      alt: {
        en: "The sun setting into the sea beyond the dark headland of Positano, its houses catching the last light under streaked cloud",
        ar: "الشمس تغرب في البحر خلف رأس بوزيتانو الداكن، وبيوتها تلتقط آخر الضوء تحت غيوم مخطّطة",
      },
      caption: {
        en: "Positano at the moment the sea takes the sun.",
        ar: "بوزيتانو لحظةَ يأخذ البحرُ الشمس.",
      },
    },
    {
      src: "/images/experiences/amalfi-sunset-boat/02.webp",
      alt: {
        en: "A varnished wooden boat moored in clear green harbour water on the Amalfi Coast, with the town and cliffs behind",
        ar: "قارب خشبي ملمَّع راسٍ في ماء مرفأ أخضر صافٍ على ساحل أمالفي، ومن خلفه البلدة والجروف",
      },
      caption: {
        en: "Varnished wood and clear water: the coast's boats are built to be looked at too.",
        ar: "خشب ملمَّع وماء صافٍ: قوارب هذا الساحل صُنعت لتُتأمَّل أيضًا.",
      },
    },
  ],
  highlights: [
    {
      en: "A private wooden gozzo with skipper, for your party only",
      ar: "قارب غوتسو خشبي خاص مع ربّانه، لمجموعتك وحدها",
    },
    {
      en: "Into the Fiordo di Furore and along the cliffs of Praiano",
      ar: "دخول مضيق فورورِه والإبحار بمحاذاة جروف برايانو",
    },
    {
      en: "A swim stop in a cove reachable only by boat",
      ar: "وقفة سباحة في خليج لا يوصَل إليه إلا بالقارب",
    },
    {
      en: "Aperitivo of local wine, Agerola mozzarella and Cetara anchovies",
      ar: "مقبّلات من نبيذ محلي وموتزاريلا أجيرولا وأنشوفة تشيتارا",
    },
    {
      en: "Sunset off the Li Galli islets, then Positano lit up on the way home",
      ar: "الغروب قبالة جُزيرات لي غالّي، ثم بوزيتانو مضاءةً في طريق العودة",
    },
  ],
  schedule: [
    {
      time: "17:00",
      title: { en: "Cast off from Positano", ar: "الإبحار من بوزيتانو" },
      body: {
        en: "Board at the main pier on Spiaggia Grande. Shoes go in a basket; a cold drink goes in your hand.",
        ar: "الصعود من الرصيف الرئيسي في سبياجّا غرانده. الأحذية في سلّة، ومشروب بارد في يدك.",
      },
    },
    {
      time: "17:30",
      title: { en: "Praiano and the fjord", ar: "برايانو والمضيق" },
      body: {
        en: "East under the cliffs, past sea caves and Saracen towers, to the narrow inlet at Furore.",
        ar: "شرقًا تحت الجروف، بين كهوف بحرية وأبراج المراقبة القديمة، إلى الخليج الضيّق في فورورِه.",
      },
    },
    {
      time: "18:10",
      title: { en: "Swim stop", ar: "وقفة السباحة" },
      body: {
        en: "Anchor in a sheltered cove. Masks, towels and a freshwater shower are on board.",
        ar: "رسوّ في خليج محميّ. الأقنعة والمناشف ودشّ الماء العذب متوفرة على القارب.",
      },
    },
    {
      time: "19:00",
      title: { en: "Aperitivo off Li Galli", ar: "مقبّلات قبالة لي غالّي" },
      body: {
        en: "Salvatore sets the table on the stern and tells the islets' stories while the sun lowers toward Punta Campanella.",
        ar: "يمدّ سالفاتوري المائدة عند المؤخّرة ويروي حكايات الجُزيرات، والشمس تميل نحو بونتا كامبانيلّا.",
      },
    },
    {
      time: "20:00",
      title: { en: "Return by twilight", ar: "العودة في الشفق" },
      body: {
        en: "A slow run back to the pier with the town's lights reflected ahead of the bow. Times shift with the season's sunset.",
        ar: "عودة متمهّلة إلى الرصيف وأضواء البلدة تنعكس أمام المقدّمة. تتغيّر المواعيد بحسب وقت الغروب في كل موسم.",
      },
    },
  ],
  included: [
    { en: "Private boat, skipper and fuel", ar: "قارب خاص وربّان ووقود" },
    { en: "Aperitivo with local wine, soft drinks and coastal produce", ar: "مقبّلات مع نبيذ محلي ومشروبات غازية ومنتجات الساحل" },
    { en: "Snorkelling masks and beach towels", ar: "أقنعة غطس ومناشف" },
    { en: "Freshwater deck shower", ar: "دشّ ماء عذب على السطح" },
    { en: "Light blankets for the ride home", ar: "أغطية خفيفة لطريق العودة" },
  ],
  meetingPoint: {
    label: {
      en: "Main pier (Molo), Spiaggia Grande, Positano",
      ar: "الرصيف الرئيسي (مولو)، سبياجّا غرانده، بوزيتانو",
    },
    coords: { lat: 40.628, lng: 14.487 },
  },
  featured: true,
};

export default amalfiSunsetBoat;
