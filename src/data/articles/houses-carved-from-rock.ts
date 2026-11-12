import type { Article } from "@/lib/types";

const article: Article = {
  slug: "houses-carved-from-rock",
  title: {
    en: "Houses Carved from Rock",
    ar: "بيوت منحوتة من الصخر",
  },
  subtitle: {
    en: "In Cappadocia, architecture began with subtraction. A walk through the churches, pigeon lofts and buried cities of a landscape that was never built, only hollowed.",
    ar: "في كبادوكيا بدأت العمارة بالطرح لا بالجمع. جولة بين الكنائس وأبراج الحمام والمدن المدفونة في أرضٍ لم تُبنَ قط، بل جُوِّفت.",
  },
  excerpt: {
    en: "Everywhere else, a house is something you add to the ground. Here, for three thousand years, it has been something you take away.",
    ar: "في كل مكان آخر، البيت شيء تضيفه إلى الأرض. أما هنا فهو، منذ ثلاثة آلاف عام، شيء تنتزعه منها.",
  },
  category: "architecture",
  author: {
    name: { en: "Selin Arda", ar: "سيلين أردا" },
    role: { en: "Architecture correspondent", ar: "مراسلة شؤون العمارة" },
  },
  date: "2026-05-14",
  readingMinutes: 6,
  cover: {
    src: "/images/journal/houses-carved-from-rock/cover.webp",
    alt: {
      en: "The rock citadel of Uçhisar riddled with carved windows and doorways, with cone-shaped fairy chimneys and trees in the foreground under a blue sky",
      ar: "قلعة أوتشيسار الصخرية وقد ثقبتها النوافذ والأبواب المنحوتة، وفي المقدمة مداخن الجنيّات المخروطية وأشجار تحت سماء زرقاء",
    },
    caption: {
      en: "Uçhisar: a hill that people moved into, one room at a time.",
      ar: "أوتشيسار: تلٌّ انتقل الناس إلى داخله، غرفةً بعد غرفة.",
    },
  },
  destinationSlug: "cappadocia",
  relatedSlugs: ["siwa-the-oasis-at-the-edge", "what-the-souk-teaches", "kyoto-in-the-quiet-hours"],
  featured: false,
  body: [
    {
      type: "p",
      text: {
        en: "The first thing an architect notices in Cappadocia is that there are no foundations. In Göreme I am shown a room by a man named Kemal, who was born in it. The room is a single volume cut into a cone of rock: a sleeping platform at one end, niches for lamps, a hearth with a flue bored up through the stone, a shelf where the bedding went by day. Nothing in it was assembled. Walls, floor, ceiling and furniture are one continuous piece of the same pale material, and every surface carries the short, curved strokes of the pick that made it. It is less a building than a sculpture of the space a family needed.",
        ar: "أول ما يلاحظه المعماري في كبادوكيا أنه لا أساسات هنا. في غوريمه يُريني رجل اسمه كمال غرفةً وُلد فيها. الغرفة كتلة واحدة محفورة في مخروط صخري: مصطبة للنوم في طرف، وكُوًى للمصابيح، وموقد له مدخنة مثقوبة صعودًا في الحجر، ورفٌّ كانت تُطوى عليه الأفرشة نهارًا. لا شيء فيها رُكِّب تركيبًا. الجدران والأرض والسقف والأثاث قطعة واحدة متصلة من المادة الشاحبة نفسها، وعلى كل سطح أثر الضربات القصيرة المقوّسة للمعول الذي صنعه. هي أقرب إلى منحوتة للفراغ الذي احتاجت إليه أسرة منها إلى مبنى.",
      },
    },
    {
      type: "p",
      text: {
        en: "The material is tuff, volcanic ash laid down millions of years ago by the eruptions of Erciyes, Hasan and their neighbours, then compacted to a depth of a hundred metres or more. Tuff has two properties that decided everything. It is soft enough to carve with hand tools, and it hardens on contact with air, so a freshly cut wall grows a crust. Where a cap of harder basalt protected the ash from rain, erosion left the columns the tourist board calls fairy chimneys. Where people arrived, they simply went inside.",
        ar: "المادة هي التوف: رماد بركاني ألقته قبل ملايين السنين ثورات جبل إرجييس وجبل حسن وجيرانهما، ثم انضغط بسماكة مئة متر أو أكثر. وللتوف خاصيتان حسمتا كل شيء. هو ليّن إلى حدّ يُنحت معه بأدوات اليد، ويتصلّب عند ملامسة الهواء، فالجدار الحديث القطع يكتسي قشرة. وحيث حمت قبعةٌ من البازلت الأصلب الرمادَ من المطر، خلّفت التعرية الأعمدة التي تسميها هيئة السياحة «مداخن الجنيّات». وحيث وصل الناس، دخلوا إلى الداخل ببساطة.",
      },
    },
    { type: "h2", text: { en: "Architecture by subtraction", ar: "عمارة بالطرح" } },
    {
      type: "p",
      text: {
        en: "A carved house reverses the usual order of decisions. A mason can correct a wall; a carver cannot put stone back. So rooms were roughed out small and enlarged over generations, a storeroom here when the harvest was good, a stable there, a second chamber for a married son. The plan of an old Cappadocian dwelling is a family history. It also performs in ways a modern engineer would envy. A few metres into the rock the temperature holds at around fourteen degrees all year, cool in the forty-degree August of the plateau and tolerable in its snowbound January. Lemons trucked up from the Mediterranean coast are still stored in rock-cut depots near Ortahisar for exactly this reason.",
        ar: "البيت المنحوت يقلب الترتيب المألوف للقرارات. البنّاء يستطيع أن يصحّح جدارًا؛ أما النحّات فلا يستطيع أن يعيد الحجر. لذلك كانت الغرف تُحفر صغيرة أولًا ثم تتّسع عبر الأجيال: مخزن هنا حين يجود الحصاد، وإسطبل هناك، وحجرة ثانية لابنٍ تزوّج. مخطط المسكن الكبادوكي القديم سيرة عائلة. وهو كذلك يؤدي أداءً يحسده عليه مهندس اليوم. فعلى عمق أمتار قليلة في الصخر تثبت الحرارة عند نحو أربع عشرة درجة طوال العام: برودة في أغسطس الهضبة ذي الأربعين درجة، ودفء محتمل في ينايرها المكسوّ بالثلج. وما زال الليمون المحمول بالشاحنات من ساحل المتوسط يُخزَّن في مستودعات منحوتة في الصخر قرب أورتاهيسار لهذا السبب تحديدًا.",
      },
    },
    {
      type: "p",
      text: {
        en: "The most ambitious carvers were monks. Between roughly the ninth and the thirteenth centuries the valleys around Göreme filled with churches, and what is strange about them is how faithfully they imitate buildings. The Dark Church has columns, arches, a central dome, an apse. None of them holds anything up. They were cut from the living rock by men who knew what a Byzantine church should look like and reproduced its structure as pure ornament. Because it has one small window, the frescoes inside kept their colour: a blue ground, a stern Christ in the dome, the Betrayal on the vault. You are looking at masonry architecture remembered in a material that has no need of it.",
        ar: "أكثر النحّاتين طموحًا كانوا الرهبان. بين القرن التاسع والقرن الثالث عشر تقريبًا امتلأت الأودية المحيطة بغوريمه بالكنائس، والغريب فيها شدّة إخلاصها في تقليد المباني. في «الكنيسة المظلمة» أعمدة وعقود وقبة مركزية وحنية. وليس فيها ما يحمل شيئًا. قُطعت كلها من الصخر الحيّ على أيدي رجال كانوا يعرفون كيف ينبغي أن تبدو الكنيسة البيزنطية فأعادوا إنشاء هيكلها زخرفةً خالصة. ولأن لها نافذة صغيرة واحدة، احتفظت الجداريات في داخلها بألوانها: أرضية زرقاء، ومسيح صارم الملامح في القبة، ومشهد الخيانة على القبو. أنت تنظر إلى عمارة الحجر المبنيّ وقد استُعيدت من الذاكرة في مادة لا حاجة بها إليها.",
      },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/houses-carved-from-rock/01.webp",
        alt: {
          en: "A pale cliff at Zelve honeycombed with carved rooms, windows and a large arched hollow, with shrubs growing at its foot",
          ar: "جرف شاحب في زلفه تتخلله غرف ونوافذ منحوتة وتجويف مقوّس كبير، وتنمو الشجيرات عند سفحه",
        },
        caption: {
          en: "Zelve, lived in until the 1950s. The cliff is still shedding the rooms cut into it.",
          ar: "زلفه، التي ظلّت مسكونة حتى خمسينيات القرن الماضي. وما زال الجرف يلفظ الغرف المحفورة فيه.",
        },
      },
    },
    { type: "h2", text: { en: "The village that had to leave", ar: "القرية التي اضطرت إلى الرحيل" } },
    {
      type: "p",
      text: {
        en: "For the domestic version, go to Zelve, three converging valleys north of Göreme that were a working village until the early 1950s. Then the cliffs began to come down, and the government moved the inhabitants to a new settlement a couple of kilometres away. What they left is the most complete rock-cut townscape in the region: houses stacked five levels up the valley wall, a mosque with a carved minaret a short walk from a church with carved crosses, a communal mill, dovecotes painted with red ochre patterns to draw the birds in. Pigeon droppings fertilised the vineyards, and a good loft was worth more than a good room.",
        ar: "أما الصيغة المنزلية فتجدها في زلفه: ثلاثة أودية تلتقي شمال غوريمه، كانت قرية عامرة حتى مطلع الخمسينيات. ثم بدأت الأجراف تتهاوى، فنقلت الحكومة السكان إلى تجمّع جديد على بُعد كيلومترين تقريبًا. وما خلّفوه هو أكمل مشهد عمراني منحوت في الصخر في المنطقة: بيوت متراكبة خمسة طوابق على جدار الوادي، ومسجد بمئذنة منحوتة على مسافة قصيرة من كنيسة بصلبان منحوتة، وطاحونة مشتركة، وأبراج حمام مطليّة بزخارف من المَغرة الحمراء لاجتذاب الطيور. كان ذرق الحمام يسمّد الكروم، وكان البرج الجيد أثمن من الغرفة الجيدة.",
      },
    },
    {
      type: "p",
      text: {
        en: "Zelve is also an honest lesson in how this architecture ends. Tuff never stops eroding. Whole house-fronts have sheared away, leaving rooms open in section like a doll’s house: you can see a staircase that now leads into air, a fireplace thirty metres up a blank face. The largest complex in the valley is fenced off as unsafe. A carved building has no maintenance in the ordinary sense, no roof to re-tile. It has a lifespan, set by geology, and then it returns to being landscape.",
        ar: "وزلفه كذلك درسٌ صادق في الكيفية التي تنتهي بها هذه العمارة. التوف لا يكفّ عن التآكل. واجهات بيوت كاملة انسلخت، فبقيت الغرف مكشوفة في مقطع عرضي كبيت الدمى: ترى درجًا يفضي الآن إلى الهواء، وموقدًا على ارتفاع ثلاثين مترًا في وجه أصمّ. وأكبر المجمّعات في الوادي مسيَّج لأنه غير آمن. المبنى المنحوت لا صيانة له بالمعنى المألوف، ولا سقف يُعاد تبليطه. له عمرٌ تحدّده الجيولوجيا، ثم يعود جزءًا من المشهد الطبيعي.",
      },
    },
    {
      type: "quote",
      text: {
        en: "My grandfather did not build this house. He found it inside the rock, the way you find a walnut inside its shell.",
        ar: "جدّي لم يبنِ هذا البيت. وجده داخل الصخر، كما تجد الجوزة داخل قشرتها.",
      },
      cite: { en: "Kemal, a homeowner in Göreme", ar: "كمال، صاحب بيت في غوريمه" },
    },
    {
      type: "image",
      image: {
        src: "/images/journal/houses-carved-from-rock/02.webp",
        alt: {
          en: "A narrow carved passage in the Derinkuyu underground city with a large round stone door beside a flight of steps",
          ar: "ممر منحوت ضيق في مدينة ديرينكويو تحت الأرض وبجوار درجاته باب حجري مستدير كبير",
        },
        caption: {
          en: "Derinkuyu: a rolling stone door, moved only from the inside, beside a stair cut for one person at a time.",
          ar: "ديرينكويو: باب حجري دوّار لا يُحرَّك إلا من الداخل، بجوار درج نُحت ليمرّ فيه شخص واحد.",
        },
      },
    },
    { type: "h2", text: { en: "Eight floors down", ar: "ثمانية طوابق إلى الأسفل" } },
    {
      type: "p",
      text: {
        en: "Thirty kilometres south, under an unremarkable farming town, the same technique was turned to a different purpose. Derinkuyu is a city carved straight down: eight levels are open to visitors, reaching some sixty metres below the surface, with stables and wine presses near the top, then kitchens, wells, a chapel and living quarters beneath. It was rediscovered in 1963, the story goes, when a man renovating his house broke through a wall and found a passage behind it. Estimates of how many people it could shelter run into the thousands, with their animals, for weeks.",
        ar: "على بُعد ثلاثين كيلومترًا جنوبًا، تحت بلدة زراعية لا يميّزها شيء، استُعملت التقنية نفسها لغاية مختلفة. ديرينكويو مدينة منحوتة إلى الأسفل مباشرة: ثمانية طوابق مفتوحة للزوار تبلغ نحو ستين مترًا تحت السطح، إسطبلات ومعاصر نبيذ قرب القمة، ثم مطابخ وآبار ومصلّى ومساكن في الأسفل. ويُروى أنها اكتُشفت من جديد عام 1963، حين هدم رجل جدارًا وهو يرمّم بيته فوجد خلفه ممرًا. وتذهب التقديرات إلى أنها كانت تؤوي آلاف الناس مع مواشيهم أسابيع.",
      },
    },
    {
      type: "p",
      text: {
        en: "This is defensive architecture with no walls to defend. The corridors are deliberately too low to stand in and too narrow for two abreast, so that an intruder arrives bent double and alone. At each level a disc of stone a metre across sits in a slot beside the passage, ready to be rolled shut from within. Ventilation shafts drop the full depth of the city and keep the air on the lowest floor as fresh as the air at the entrance. I find it the most impressive thing in Cappadocia, and the least comfortable: a building designed entirely around fear.",
        ar: "هذه عمارة دفاعية بلا أسوار تُدافع عنها. الدهاليز منخفضة عمدًا فلا يُوقَف فيها، وضيقة فلا يسير فيها اثنان جنبًا إلى جنب، حتى يصل الدخيل منحنيًا وحيدًا. وعند كل طابق قرصٌ من الحجر قطره متر يستقر في شقّ بجوار الممر، جاهزًا ليُدحرَج ويُغلَق من الداخل. وتنزل فتحات التهوية على امتداد عمق المدينة كله، فتُبقي هواء الطابق الأسفل نقيًّا كهواء المدخل. أجدها أروع ما في كبادوكيا، وأقلّه راحة: مبنى صُمِّم كله حول الخوف.",
      },
    },
    {
      type: "p",
      text: {
        en: "Back on the surface, in Uçhisar, the old houses below the rock citadel are being bought, shored up and reopened as hotels. Some of this is done with care and some is not; the region has been a protected World Heritage landscape since 1985, and new cutting is restricted. I spend my last night in one of the careful ones. The room has underfloor heating and good linen, and the wall beside the bed still shows the pick marks. I lie awake for a while counting them. Somebody made each stroke, by lamplight, with no drawing to work from and no way to undo a mistake. It is a humbling way to fall asleep.",
        ar: "وعلى السطح من جديد، في أوتشيسار، تُشترى البيوت القديمة أسفل القلعة الصخرية وتُدعَّم ويُعاد فتحها فنادق. بعض ذلك يُنجز بعناية وبعضه لا؛ فالمنطقة مشهد محميّ مدرج في التراث العالمي منذ 1985، والحفر الجديد مقيَّد. أقضي ليلتي الأخيرة في واحد من المعتنى بها. في الغرفة تدفئة تحت الأرضية وبياضات جيدة، والجدار المحاذي للسرير ما زال يحمل آثار المعول. أبقى مستيقظة برهة أعدّها. أحدهم سدّد كل ضربة منها، على ضوء مصباح، بلا رسم يعمل عليه ولا سبيل إلى محو خطأ. وهي طريقة تبعث على التواضع للخلود إلى النوم.",
      },
    },
  ],
};

export default article;
