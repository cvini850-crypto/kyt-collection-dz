export type SizeKey = "small" | "medium" | "large";

export interface BottleSize {
  key: SizeKey;
  labelAr: string;
  shortAr: string;
  detailAr: string;
  price: number;
}

export const BOTTLE_SIZES: BottleSize[] = [
  { key: "small", labelAr: "حجم صغير", shortAr: "صغير", detailAr: "مثالي للتجربة والحقيبة", price: 250 },
  { key: "medium", labelAr: "حجم متوسط", shortAr: "متوسط", detailAr: "الاختيار الأكثر طلباً", price: 300 },
  { key: "large", labelAr: "حجم كبير", shortAr: "كبير", detailAr: "الفخامة الكاملة — ثبات استثنائي", price: 1000 },
];

export type CategoryKey = "all" | "men" | "women" | "niche";

export const CATEGORIES: { key: CategoryKey; labelAr: string; subFr: string }[] = [
  { key: "all", labelAr: "الكل", subFr: "Tous" },
  { key: "men", labelAr: "عطور رجالية", subFr: "Hommes" },
  { key: "women", labelAr: "عطور نسائية", subFr: "Femmes" },
  { key: "niche", labelAr: "عطور نيش وفاخرة", subFr: "Niche et Luxe" },
];

export interface Perfume {
  slug: string;
  nameLatin: string;
  nameAr: string;
  tagAr: string;
  categories: Exclude<CategoryKey, "all">[];
  categoryLabelAr: string;
  notesAr: string;
  notesTop: string;
  notesHeart: string;
  notesBase: string;
  descriptionAr: string;
  image: string;
  accent: string; // gradient accent per card
  badgeAr?: string;
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export const PERFUMES: Perfume[] = [
  {
    slug: "dior-sauvage",
    nameLatin: "Dior Sauvage",
    nameAr: "ديور سوفاج",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "البرغموت الكالابري، الفلفل السيشوان، الأمبروكسان",
    notesTop: "برغموت كالابريا",
    notesHeart: "فلفل سيشوان",
    notesBase: "أمبروكسان وخشب الأرز",
    descriptionAr:
      "الأيقونة الرجالية الأشهر عالمياً — انتعاش نهاري جريء يتحوّل ليلاً إلى غموض آسر. تركيز عالٍ وثبات يفوق 12 ساعة.",
    image: "/images/dior-sauvage.jpg",
    accent: "from-sky-400/30 via-transparent to-amber-500/20",
    badgeAr: "الأكثر مبيعاً",
    rating: 4.9,
    reviewsCount: 842,
    isBestSeller: true,
  },
  {
    slug: "bleu-de-chanel",
    nameLatin: "Bleu de Chanel",
    nameAr: "بلو دو شانيل",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "الحمضيات، البخور، خشب الصندل",
    notesTop: "جريب فروت وليمون",
    notesHeart: "بخور وجوزة الطيب",
    notesBase: "صندل ونجيل الهند",
    descriptionAr:
      "توازن مثالي بين الأناقة والقوة — عطر الرجل الواثق الذي لا يحتاج إلى تعريف. فخامة فرنسية خالدة بلمسة عصرية.",
    image: "/images/bleu-chanel.jpg",
    accent: "from-blue-500/30 via-transparent to-amber-500/20",
    badgeAr: "الأكثر مبيعاً",
    rating: 4.9,
    reviewsCount: 731,
    isBestSeller: true,
  },
  {
    slug: "bois-imperial",
    nameLatin: "Bois Impérial",
    nameAr: "بوا إمبريال",
    tagAr: "نيش",
    categories: ["niche"],
    categoryLabelAr: "عطور نيش وفاخرة",
    notesAr: "الريحان التايلاندي، الباتشولي، نجيل الهند",
    notesTop: "ريحان وفلفل",
    notesHeart: "باتشولي إندونيسي",
    notesBase: "نجيل الهند وخشب الأرز",
    descriptionAr:
      "تحفة النيش التي غزت العالم — فوحان وحشي وثبات أسطوري. عطر النخبة لعشاق التميز الحقيقي.",
    image: "/images/bois-impérial.jpg",
    accent: "from-emerald-400/30 via-transparent to-amber-500/20",
    badgeAr: "نيش فاخر",
    rating: 5.0,
    reviewsCount: 518,
    isBestSeller: true,
  },
  {
    slug: "tygar",
    nameLatin: "Tygar — Louis Vuitton Style",
    nameAr: "تايغر",
    tagAr: "نيش فاخر",
    categories: ["niche"],
    categoryLabelAr: "عطور نيش وفاخرة",
    notesAr: "الجريب فروت، الزنجبيل، المسك والعنبر",
    notesTop: "جريب فروت صقلي",
    notesHeart: "زنجبيل وتوابل",
    notesBase: "مسك أبيض وعنبر",
    descriptionAr:
      "روح التايغر الأسطورية — قوة الحمضيات الملكية مع دفء العنبر. عطر الملوك والأثرياء حول العالم.",
    image: "/images/luis-vuitton-tygar.jpg",
    accent: "from-amber-400/40 via-transparent to-yellow-600/20",
    badgeAr: "نيش فاخر",
    rating: 4.9,
    reviewsCount: 364,
    isBestSeller: true,
  },
  {
    slug: "mancera-rose-vanille",
    nameLatin: "Mancera Roses Vanille",
    nameAr: "مانسيرا روز فانيلا",
    tagAr: "نسائي / نيش",
    categories: ["women", "niche"],
    categoryLabelAr: "عطور نسائية • نيش",
    notesAr: "الورد التركي، الفانيليا، المسك الأبيض",
    notesTop: "ورد تركي وليمون صقلي",
    notesHeart: "فانيليا مدغشقر",
    notesBase: "مسك أبيض وخشب الصندل",
    descriptionAr:
      "العشق في قارورة — مزيج الورد والفانيليا الأكثر طلباً من النساء. أنوثة طاغية تدوم من الصباح حتى المساء.",
    image: "/images/mancera-rose-vanille.jpg",
    accent: "from-rose-400/30 via-transparent to-amber-500/20",
    badgeAr: "الأكثر مبيعاً",
    rating: 5.0,
    reviewsCount: 695,
    isBestSeller: true,
  },
  {
    slug: "lacoste-homme",
    nameLatin: "Lacoste Homme",
    nameAr: "لاكوست أوم",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "البرغموت، الجريب فروت، خشب الأرز",
    notesTop: "برغموت وجريب فروت",
    notesHeart: "تفاح أخضر وقرفة",
    notesBase: "أرز ومسك",
    descriptionAr:
      "الأناقة الرياضية الفرنسية — انتعاش يومي راقٍ يدوم طويلاً. مثالي للعمل والجامعة والمناسبات.",
    image: "/images/lacoste-homme.jpg",
    accent: "from-teal-300/25 via-transparent to-amber-500/20",
    badgeAr: "الأكثر مبيعاً",
    rating: 4.7,
    reviewsCount: 452,
  },
  {
    slug: "lacoste-booster",
    nameLatin: "Lacoste Booster",
    nameAr: "لاكوست بوستر",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "الليمون، النعناع، المسك",
    notesTop: "ليمون أخضر",
    notesHeart: "نعناع وإكليل الجبل",
    notesBase: "مسك وطحالب",
    descriptionAr:
      "دفعة طاقة منعشة — عطر الشباب والحيوية. انفجار حمضي منعش مع قاعدة نظيفة تدوم طوال اليوم.",
    image: "/images/Lacoste-booster.jpg",
    accent: "from-lime-300/25 via-transparent to-amber-500/20",
    rating: 4.6,
    reviewsCount: 318,
  },
  {
    slug: "ananas-pineapple",
    nameLatin: "Ananas — Pineapple",
    nameAr: "باين آبل",
    tagAr: "منعش",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "الأناناس، جوز الهند، الفانيليا",
    notesTop: "أناناس استوائي",
    notesHeart: "جوز الهند والقرفة",
    notesBase: "فانيليا ومسك",
    descriptionAr:
      "الانتعاش الاستوائي بلمسة ملكية — حلاوة الأناناس مع دفء الفانيليا. عطر صيفي لا يُقاوم.",
    image: "/images/pineapple.jpg",
    accent: "from-yellow-300/30 via-transparent to-amber-500/20",
    rating: 4.7,
    reviewsCount: 289,
  },
  {
    slug: "scandale",
    nameLatin: "Scandale",
    nameAr: "سكاندال",
    tagAr: "نسائي",
    categories: ["women"],
    categoryLabelAr: "عطور نسائية",
    notesAr: "العسل، الغاردينيا، الباتشولي",
    notesTop: "عسل وغاردينيا",
    notesHeart: "ياسمين وخوخ",
    notesBase: "باتشولي وشمع العسل",
    descriptionAr:
      "الجرأة الأنثوية في أبهى صورها — عسل دافئ وزهور بيضاء ساحرة. للمرأة التي تلفت كل الأنظار.",
    image: "/images/scandal.jpg",
    accent: "from-pink-400/30 via-transparent to-amber-500/20",
    rating: 4.8,
    reviewsCount: 426,
  },
  {
    slug: "le-male-aviator",
    nameLatin: "Le Mâle Aviator",
    nameAr: "لو مال أفياتور",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "النعناع، اللافندر، الفانيليا",
    notesTop: "نعناع مثلج",
    notesHeart: "لافندر وبرغموت",
    notesBase: "فانيليا وحبوب التونكا",
    descriptionAr:
      "روح الطيار المغامر — انتعاش جوي مع دفء شرقي. عطر الرجل الحر الذي يعشق السماء والمغامرة.",
    image: "/images/Le-Mal-Aviator.jpg",
    accent: "from-cyan-300/25 via-transparent to-amber-500/20",
    rating: 4.7,
    reviewsCount: 274,
  },
  {
    slug: "chanel-platinum",
    nameLatin: "Chanel Platinum Égoïste",
    nameAr: "شانيل بلاتينيوم",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "اللافندر، إكليل الجبل، نجيل الهند",
    notesTop: "لافندر وإكليل الجبل",
    notesHeart: "غالbanum والمريمية",
    notesBase: "نجيل الهند وطحالب",
    descriptionAr:
      "الكلاسيكية البلاتينية الخالدة — أناقة راقية للرجل الأنيق. عطر الاجتماعات المهمة والمناسبات الراقية.",
    image: "/images/chanel-platinum-égoiste.jpg",
    accent: "from-slate-300/25 via-transparent to-amber-500/20",
    rating: 4.8,
    reviewsCount: 391,
  },
  {
    slug: "invictus-onyx",
    nameLatin: "Invictus Onyx",
    nameAr: "إنفيكتوس أونيكس",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "الجريب فروت، أوراق الغار، العنبر الأسود",
    notesTop: "جريب فروت بحري",
    notesHeart: "أوراق الغار والياسمين",
    notesBase: "عنبر أسود وأونيكس",
    descriptionAr:
      "إصدار الأونيكس الأسود المحدود — قوة المنتصر بلمسة داكنة غامضة. للبطل الذي لا يعرف الهزيمة.",
    image: "/images/invictus-onyx.jpg",
    accent: "from-violet-400/30 via-transparent to-amber-500/20",
    badgeAr: "جديد",
    rating: 4.8,
    reviewsCount: 187,
    isNew: true,
  },
  {
    slug: "kajal-almaz",
    nameLatin: "Kajal Almaz",
    nameAr: "كاجال ألماز",
    tagAr: "نيش فاخر",
    categories: ["women", "niche"],
    categoryLabelAr: "عطور نيش وفاخرة",
    notesAr: "البرغموت، الورد الدمشقي، المسك الأبيض",
    notesTop: "برغموت وقرفة",
    notesHeart: "ورد دمشقي وزنبق",
    notesBase: "مسك أبيض وعنبر",
    descriptionAr:
      "ألماسة دار كاجال الفرنسية — عطر نيش استثنائي يليق بالملكات. فخامة نادرة بثبات يتجاوز 24 ساعة.",
    image: "/images/kajal-almaz.jpg",
    accent: "from-fuchsia-300/30 via-transparent to-amber-500/20",
    badgeAr: "نيش فاخر",
    rating: 5.0,
    reviewsCount: 243,
    isNew: true,
  },
  {
    slug: "le-male-elixir",
    nameLatin: "le male elixir",
    nameAr: "لو مال إليكسير",
    tagAr: "رجالي",
    categories: ["men"],
    categoryLabelAr: "عطور رجالية",
    notesAr: "اللافندر، العسل، حبوب التونكا",
    notesTop: "لافندر ونعناع",
    notesHeart: "عسل وبنزوين",
    notesBase: "تونكا وفانيليا داكنة",
    descriptionAr:
      "الإكسير الأقوى في عالم العطور — حلاوة العسل مع عمق التونكا. فوحان مرعب وثبات لأيام على الملابس.",
    image: "/images/le-male-elixir.jpg",
    accent: "from-orange-400/30 via-transparent to-amber-500/20",
    badgeAr: "الأكثر مبيعاً",
    rating: 4.9,
    reviewsCount: 567,
    isBestSeller: true,
  },
];

export const priceOf = (sizeKey: SizeKey): number =>
  BOTTLE_SIZES.find((s) => s.key === sizeKey)?.price ?? 300;

export const sizeLabelOf = (sizeKey: SizeKey): string =>
  BOTTLE_SIZES.find((s) => s.key === sizeKey)?.labelAr ?? "حجم متوسط";

export const formatDZD = (n: number): string =>
  `${n.toLocaleString("fr-DZ")} دج`;
