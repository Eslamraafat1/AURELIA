import type { Accommodation } from "@/lib/types";

const rumahOmbak: Accommodation = {
  slug: "rumah-ombak",
  name: { en: "Rumah Ombak", ar: "روماه أومباك" },
  destinationSlug: "bali",
  type: "eco-retreat",
  tagline: {
    en: "Thatched pavilions on a jungle ridge above the Ayung",
    ar: "أجنحة مسقوفة بالقش على حافة غابة فوق نهر أيونغ",
  },
  description: [
    {
      en: "The name means house of waves, and it puzzles people until they see the land. West of Ubud, on the Sayan ridge, rice terraces roll downhill in green swells and break against a wall of jungle; far below, the Ayung river supplies the sound. Eight pavilions stand along the slope on stilts of reclaimed ironwood, roofed in alang-alang grass and open on three sides, so that the first thing you register on waking is the temperature of the air.",
      ar: "يعني الاسم «بيت الأمواج»، ويحار فيه الناس إلى أن يروا الأرض. غربَ أوبود، على حافة سايان، تتدحرج مدرّجات الأرز نزولًا في موجات خضراء وتتكسّر على جدار من الغابة؛ وفي الأسفل البعيد يتكفّل نهر أيونغ بالصوت. ثمانية أجنحة تصطفّ على المنحدر فوق ركائز من خشب الحديد المستعاد، مسقوفة بعشب «ألانغ-ألانغ» ومفتوحة من ثلاث جهات، حتى إن أول ما تدركه عند الاستيقاظ هو حرارة الهواء.",
    },
    {
      en: "There is no air-conditioning and nobody misses it: ceiling fans, cross-breezes and a mosquito net do the work, and the ridge is cool after dark. Water comes from a spring on the property and returns to the paddies through reed beds; the kitchen cooks mostly from its own garden — jackfruit rendang, fern-tip salad with grated coconut, black rice pudding at breakfast. The pool is lined in green Sukabumi stone and is fed by the same spring.",
      ar: "لا مكيّفات هنا ولا أحد يفتقدها: مراوح السقف وتيارات الهواء والناموسية تكفي، والحافة تبرد بعد الغروب. يأتي الماء من نبع في أرض المكان ويعود إلى حقول الأرز عبر أحواض القصب؛ والمطبخ يطهو في معظمه من بستانه: «رندانغ» ثمرة الجاك، وسلطة براعم السرخس بجوز الهند المبشور، ومهلبية الأرز الأسود على الفطور. أما المسبح فمبطّن بحجر سوكابومي الأخضر ويغذّيه النبع نفسه.",
    },
    {
      en: "Days organise themselves around the yoga shala at seven, the walk along the subak irrigation channels to the next village, and a Balinese massage in the afternoon rain. Ubud's galleries and the Campuhan ridge walk are fifteen minutes away by the house car, which is far enough that the scooters cannot be heard.",
      ar: "تنتظم الأيام من تلقاء نفسها حول صالة اليوغا في السابعة صباحًا، والمشي بمحاذاة قنوات الريّ «سوباك» حتى القرية المجاورة، وجلسة تدليك باليّة تحت مطر العصر. معارض أوبود ودرب حافة تشامبوهان على بُعد ربع ساعة بسيارة البيت، وهي مسافة كافية كي لا يُسمع هدير الدراجات النارية.",
    },
  ],
  locationLabel: {
    en: "Sayan ridge, 15 minutes west of Ubud",
    ar: "حافة سايان، على بُعد 15 دقيقة غرب أوبود",
  },
  coords: { lat: -8.505, lng: 115.243 },
  images: [
    {
      src: "/images/stays/rumah-ombak/01.webp",
      alt: {
        en: "Long dark-green infinity pool on a jungle ridge near Ubud, lined with white parasols and sunbeds",
        ar: "مسبح لامتناهٍ طويل بلون أخضر داكن على حافة غابة قرب أوبود، تصطفّ بجانبه مظلات بيضاء وأسرّة استلقاء",
      },
      caption: {
        en: "The pool runs out along the ridge and stops at the jungle.",
        ar: "يمتدّ المسبح على طول الحافة ويتوقف عند الغابة.",
      },
    },
    {
      src: "/images/stays/rumah-ombak/02.webp",
      alt: {
        en: "Thatched stone pavilion with a Ganesha statue and a round lily pond above a forested valley in Bali",
        ar: "جناح حجري مسقوف بالقش فيه تمثال غانيشا وبركة مستديرة فوق وادٍ تكسوه الغابة في بالي",
      },
      caption: {
        en: "Thatch, carved stone and a valley of palms.",
        ar: "قش وحجر منحوت ووادٍ من النخيل.",
      },
    },
    {
      src: "/images/stays/rumah-ombak/03.webp",
      alt: {
        en: "Bright green rice paddies near Ubud seen past red heliconia flowers, with palms on the horizon",
        ar: "حقول أرز زاهية الخضرة قرب أوبود تُرى من خلف أزهار هيليكونيا حمراء، والنخيل عند الأفق",
      },
      caption: {
        en: "The paddies begin where the garden ends.",
        ar: "تبدأ حقول الأرز حيث تنتهي الحديقة.",
      },
    },
  ],
  maxGuests: 18,
  amenities: ["pool", "yoga", "spa", "breakfast", "restaurant", "garden", "wifi", "airport-transfer"],
  rating: 4.7,
  ratingLabel: {
    en: "Outstanding — AURELIA editors' score",
    ar: "متميّز — تقييم محرّري AURELIA",
  },
  rooms: [
    {
      id: "paddy-pavilion",
      name: { en: "Paddy Pavilion", ar: "جناح حقول الأرز" },
      description: {
        en: "At the top of the slope, level with the rice. A four-poster under a thatched roof, an outdoor shower walled in river stone, and ducks filing past the veranda at dusk.",
        ar: "في أعلى المنحدر، على مستوى حقول الأرز. سرير بأربعة أعمدة تحت سقف من القش، ودُشّ خارجي مسوَّر بحجر النهر، وبطّ يمرّ في طابور أمام الشرفة عند الغسق.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 42,
      pricePerNight: 260,
    },
    {
      id: "river-pavilion",
      name: { en: "River Pavilion", ar: "جناح النهر" },
      description: {
        en: "Lower down, where the jungle closes in and the Ayung is loud after rain. A deck with a small spring-water plunge pool and a daybed that is hard to argue with.",
        ar: "أسفل المنحدر، حيث تُطبق الغابة ويعلو صوت أيونغ بعد المطر. شرفة خشبية فيها حوض غطس صغير بماء النبع وأريكة استلقاء يصعب مقاومتها.",
      },
      sleeps: 2,
      beds: { en: "1 king bed", ar: "سرير كينغ واحد" },
      sizeSqm: 55,
      pricePerNight: 390,
    },
    {
      id: "banyan-house",
      name: { en: "Banyan House", ar: "بيت البانيان" },
      description: {
        en: "A two-storey bamboo house beside an old banyan, with a bedroom on each floor, an open living deck between them and a kitchenette for early tea. Made for a family or two friends who talk late.",
        ar: "بيت من الخيزران بطابقين قرب شجرة بانيان عتيقة، في كل طابق غرفة نوم، وبينهما شرفة معيشة مفتوحة وركن صغير لإعداد شاي الصباح. يناسب عائلة، أو صديقين يسهران على الحديث.",
      },
      sleeps: 4,
      beds: { en: "1 king bed, 2 single beds", ar: "سرير كينغ وسريران مفردان" },
      sizeSqm: 96,
      pricePerNight: 620,
    },
  ],
  featured: false,
};

export default rumahOmbak;
