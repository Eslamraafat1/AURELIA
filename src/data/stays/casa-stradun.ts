import type { Accommodation } from "@/lib/types";

const casaStradun: Accommodation = {
  slug: "casa-stradun",
  name: { en: "Casa Stradun", ar: "كازا سترادون" },
  destinationSlug: "dubrovnik",
  type: "boutique-hotel",
  tagline: {
    en: "A merchant's townhouse one lane off the Stradun",
    ar: "بيت تاجر قديم على بُعد زقاق واحد من شارع سترادون",
  },
  description: [
    {
      en: "Dubrovnik's main street, the Stradun, is paved in limestone polished so smooth by seven centuries of feet that it shines like water after rain. Casa Stradun stands twenty paces up one of the stepped lanes on its northern side, a narrow baroque townhouse rebuilt, like most of the city, after the earthquake of 1667. Four floors, eight rooms, one stone staircase worn into shallow dishes, and green shutters that open onto washing lines, swifts and a slice of terracotta roof.",
      ar: "شارع دوبروفنيك الرئيسي، سترادون، مرصوف بحجر جيري صقلته الأقدام سبعة قرون حتى صار يلمع كالماء بعد المطر. وعلى بُعد عشرين خطوة صعودًا في أحد الأزقّة المدرَّجة على جانبه الشمالي يقوم «كازا سترادون»: بيت باروكي ضيّق أُعيد بناؤه، شأن معظم المدينة، بعد زلزال عام 1667. أربعة طوابق، وثماني غرف، ودرج حجري واحد حفرت فيه الخطى تجاويف خفيفة، ومصاريع خضراء تنفتح على حبال غسيل وطيور سنونو وشريحة من سقف قرميدي.",
    },
    {
      en: "The restoration was done with a light hand. Walls are bare stone or soft white lime; floors are wide oak boards; the furniture mixes Dalmatian walnut chests with good modern lamps. There is no restaurant, by choice — the city is the restaurant — but breakfast is generous and local: Pag cheese, prosciutto from the Dalmatian hinterland, figs, and warm bread from the bakery by the Franciscan monastery. In the evening the ground-floor bar pours Pošip and Plavac Mali from the Pelješac peninsula.",
      ar: "جرى الترميم بيد خفيفة. الجدران من الحجر العاري أو الجير الأبيض الناعم؛ والأرضيات ألواح عريضة من البلّوط؛ والأثاث يجمع صناديق الجوز الدلماسية إلى مصابيح حديثة حسنة الاختيار. لا مطعم هنا، وذلك عن قصد، فالمدينة هي المطعم؛ لكن الفطور سخيّ ومحلي: جبن جزيرة باغ، ولحم مقدَّد من ريف دلماسيا، وتين، وخبز دافئ من المخبز المجاور لدير الفرنسيسكان. وفي المساء يسكب بار الطابق الأرضي نبيذَي «بوشيب» و«بلافاتس مالي» من شبه جزيرة بيلييشاتس.",
    },
    {
      en: "Living inside the walls means having the city at the hours it is most itself: before eight, when the Stradun is being hosed down, and after the cruise ships have sailed. Walk the ramparts at opening time, swim off the rocks below the southern wall at noon, take the boat to Lokrum when the lanes fill up. The old town is closed to cars; a porter meets you at Pile Gate, four minutes away, with a handcart.",
      ar: "أن تسكن داخل الأسوار معناه أن تكون المدينة لك في الساعات التي تشبه فيها نفسها: قبل الثامنة، حين يُغسل سترادون بخراطيم الماء، وبعد أن تبحر سفن الرحلات. امشِ على الأسوار ساعة فتحها، واسبح من على الصخور تحت السور الجنوبي عند الظهيرة، واركب القارب إلى جزيرة لوكروم حين تمتلئ الأزقّة. البلدة القديمة مغلقة أمام السيارات؛ يستقبلك حمّال عند بوابة بيلِه، على بُعد أربع دقائق، ومعه عربة يد.",
    },
  ],
  locationLabel: {
    en: "Old Town, 4 minutes' walk from Pile Gate",
    ar: "البلدة القديمة، على بُعد 4 دقائق سيرًا من بوابة بيلِه",
  },
  coords: { lat: 42.641, lng: 18.108 },
  images: [
    {
      src: "/images/stays/casa-stradun/01.webp",
      alt: {
        en: "Washing strung between stone houses on a narrow lane in Dubrovnik's Old Town",
        ar: "غسيل منشور بين بيوت حجرية في زقاق ضيّق بالبلدة القديمة في دوبروفنيك",
      },
      caption: {
        en: "The view from a shuttered window, one lane off the Stradun.",
        ar: "الإطلالة من نافذة ذات مصاريع، على بُعد زقاق واحد من سترادون.",
      },
    },
    {
      src: "/images/stays/casa-stradun/02.webp",
      alt: {
        en: "Terracotta rooftops of Dubrovnik's Old Town with the Franciscan monastery tower and the Adriatic beyond",
        ar: "أسطح قرميدية في البلدة القديمة بدوبروفنيك، وبرج دير الفرنسيسكان والبحر الأدرياتيكي من ورائها",
      },
      caption: {
        en: "From the loft terrace: tiles, bell towers, sea.",
        ar: "من شرفة العلّية: قرميد وأبراج أجراس وبحر.",
      },
    },
    {
      src: "/images/stays/casa-stradun/03.webp",
      alt: {
        en: "Empty limestone lane between high stone walls in Dubrovnik's Old Town",
        ar: "زقاق خالٍ من الحجر الجيري بين جدران حجرية عالية في البلدة القديمة بدوبروفنيك مع أول الضوء",
      },
      caption: {
        en: "Before eight, the old town belongs to those who sleep in it.",
        ar: "قبل الثامنة، البلدة القديمة ملكٌ لمن يبيتون فيها.",
      },
    },
  ],
  maxGuests: 17,
  amenities: ["breakfast", "bar", "wifi", "air-conditioning", "sea-view", "airport-transfer"],
  rating: 4.5,
  ratingLabel: {
    en: "Excellent — AURELIA editors' score",
    ar: "ممتاز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "shutter-room",
      name: { en: "Shutter Room", ar: "غرفة المصاريع" },
      description: {
        en: "On the first and second floors, facing the lane. Compact and cleverly planned, with a stone window seat and shutters that turn the midday sun into stripes.",
        ar: "في الطابقين الأول والثاني، قبالة الزقاق. صغيرة ومدروسة بذكاء، بمقعد حجري عند النافذة ومصاريع تحوّل شمس الظهيرة إلى خطوط.",
      },
      sleeps: 2,
      beds: { en: "1 queen bed", ar: "سرير كوين واحد" },
      sizeSqm: 19,
      pricePerNight: 260,
    },
    {
      id: "stone-vault-room",
      name: { en: "Stone Vault Room", ar: "غرفة القبو الحجري" },
      description: {
        en: "The former storeroom of the merchant's house, under a low stone vault, with a walk-in shower behind an iron-framed screen. Cool on the hottest August night.",
        ar: "مخزن بيت التاجر سابقًا، تحت قبو حجري منخفض، بدُشّ واسع خلف حاجز بإطار حديدي. باردة في أشدّ ليالي أغسطس حرًّا.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 27,
      pricePerNight: 340,
    },
    {
      id: "lokrum-loft",
      name: { en: "Lokrum Loft", ar: "علّية لوكروم" },
      description: {
        en: "The attic, opened up under old pine beams, with a small roof terrace cut into the tiles. From it: a sea of rooftops, the cathedral dome, and the island of Lokrum on the Adriatic beyond.",
        ar: "العلّية وقد فُتحت تحت عوارض الصنوبر القديمة، بشرفة سطح صغيرة مقتطعة من القرميد. ومنها: بحر من الأسطح، وقبّة الكاتدرائية، وجزيرة لوكروم في الأدرياتيكي من ورائها.",
      },
      sleeps: 3,
      beds: { en: "1 king bed, 1 single bed", ar: "سرير كينغ وسرير مفرد" },
      sizeSqm: 40,
      pricePerNight: 590,
    },
  ],
  featured: false,
};

export default casaStradun;
