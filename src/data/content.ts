import { toArabicDigits } from "@/lib/digits";

const newsSource = [
  {
    slug: "senegal-ashura",
    title: "أبو ناصر عبد الله يناقش في برنامج تلفزيوني بالسنغال أحكام عاشوراء وتصحيح المفاهيم الخاطئة",
    date: "27 أغسطس 2024",
    image: "/images/news-2082.jpg",
    location: "السنغال",
    excerpt: "برنامج تلفزيوني يتناول أحكام عاشوراء ويشرح ما يتعلق بها من مفاهيم وممارسات.",
    body: [
      "قدّم الشيخ أبو ناصر عبد الله برنامجًا تلفزيونيًا في السنغال يوم 16 يوليو 2024 تناول فيه الأحكام الشرعية المتعلقة بيوم عاشوراء.",
      "ناقش البرنامج ما يُشرع في هذا اليوم وفق الكتاب والسنة، وتطرق إلى الممارسات والمفاهيم التي رأى أنها تحتاج إلى تصحيح، بهدف توعية المشاهدين بأحكام عاشوراء.",
    ],
    source: "https://wbpsunna.com/?p=2082",
  },
  {
    slug: "ivory-coast-tour",
    title: "جولة دعوية لمواجهة المد الشيعي في ساحل العاج",
    date: "27 أغسطس 2024",
    image: "/images/news-2079.png",
    location: "ساحل العاج",
    excerpt: "جولة في أبيدجان للتعاون مع الدعاة والأئمة ومناقشة سبل العمل الدعوي في المنطقة.",
    body: [
      "وصل أبو ناصر عبد الله، المعروف ببابا جنع السنغالي، إلى أبيدجان في ساحل العاج ضمن جولة دعوية تهدف إلى التعاون مع الدعاة والأئمة.",
      "تركزت الزيارة على مناقشة سبل مواجهة المد الشيعي في إفريقيا، ولا سيما في ساحل العاج، والاستفادة من جهود الشيخ الدكتور أبو الحسين طه الحسين توري في هذا المجال.",
    ],
    source: "https://wbpsunna.com/?p=2079",
  },
  {
    slug: "quran-graduation",
    title: "حفل تخريج الدفعة الثانية من حفظة القرآن الكريم في مركز عمر بن الخطاب",
    date: "27 أغسطس 2024",
    image: "/images/news-2076.jpg",
    location: "غينيا كوناكري",
    excerpt: "المركز يحتفي بتخريج ثلاثة من حفظة القرآن الكريم ضمن الدفعة الثانية.",
    body: [
      "نظّم مركز عمر بن الخطاب لتحفيظ القرآن الكريم يوم الثلاثاء 30 يوليو 2024 حفل تخريج الدفعة الثانية من حفظة القرآن الكريم.",
      "ضمّت هذه الدفعة ثلاثة خريجين من البنين، واحتفى المركز بإتمامهم حفظ كتاب الله.",
    ],
    source: "https://wbpsunna.com/?p=2076",
  },
  {
    slug: "guinea-graduation",
    title: "حفل تخريج الدفعة 19 من مجمع العربي الفرنسي للعلوم الإسلامية والغربية في غينيا كوناكري",
    date: "27 أغسطس 2024",
    image: "/images/news-2072.jpg",
    location: "غينيا كوناكري",
    excerpt: "تخريج 23 طالبًا من المرحلة الثانوية في مجمع العربي الفرنسي للعلوم الإسلامية والغربية.",
    body: [
      "أقام مجمع العربي الفرنسي للعلوم الإسلامية والغربية في غينيا كوناكري يوم الأحد 18 أغسطس 2024 حفل تخريج دفعته التاسعة عشرة من المرحلة الثانوية، وبلغ عدد الخريجين 23 طالبًا.",
      "ذكر المجمع أن عدد طلابه في مراحله المختلفة وصل إلى 2471 طالبًا، بينهم 751 طالبة، وأن عدد المدرسين بلغ 98 مدرسًا من حملة المؤهلات الجامعية في تخصصات متعددة.",
      "ووجّه القائمون على المجمع الشكر للحاج محمد كانكالابي جالو وأسرته على دعمهم المستمر للمجمع.",
    ],
    source: "https://wbpsunna.com/?p=2072",
  },
] as const;

export const newsItems = newsSource.map((item) => ({
  ...item,
  title: toArabicDigits(item.title),
  date: toArabicDigits(item.date),
  excerpt: toArabicDigits(item.excerpt),
  body: item.body.map(toArabicDigits),
}));

const fileSource = [
  { title: "نحو رؤية استراتيجية 2", date: "28 أغسطس 2024", type: "دراسة", href: "/files/report-2200.pdf", size: "627 كيلوبايت" },
  { title: "تقرير إعلامية الهيئة", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2210.pdf", size: "1.5 ميجابايت" },
  { title: "قراءة في استراتيجية نشر التشيع والدور الوظيفي لإيران في الاستراتيجية الأمريكية 3", date: "28 أغسطس 2024", type: "دراسة", href: "/files/report-2170.pdf", size: "1.8 ميجابايت" },
  { title: "محركات السياسة الفارسية", date: "28 أغسطس 2024", type: "دراسة", href: "/files/report-2220.pdf", size: "21.1 ميجابايت" },
  { title: "وثيقة علماء أفريقيا بالعربية", date: "28 أغسطس 2024", type: "وثيقة", href: "/files/report-2242.pdf", size: "213 كيلوبايت" },
  { title: "وثيقة علماء أفريقيا بالفرنسية", date: "28 أغسطس 2024", type: "وثيقة", href: "/files/report-2243.pdf", size: "318 كيلوبايت" },
  { title: "وثيقة علماء أفريقيا بالإنجليزية", date: "28 أغسطس 2024", type: "وثيقة", href: "/files/report-2241.pdf", size: "376 كيلوبايت" },
  { title: "التقرير التأسيسي للهيئة", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2204.pdf", size: "4.8 ميجابايت" },
  { title: "تقرير الهيئة لعام 2019", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2208.pdf", size: "4.9 ميجابايت" },
  { title: "تقرير الهيئة لعام 2017", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2212.pdf", size: "4 ميجابايت" },
  { title: "تقرير الهيئة لعام 2016", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2206.pdf", size: "4.3 ميجابايت" },
  { title: "تقرير الهيئة لعام 2015", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2202.pdf", size: "9.6 ميجابايت" },
  { title: "تقرير الهيئة لعام 2012", date: "28 أغسطس 2024", type: "تقرير", href: "/files/report-2198.pdf", size: "22.8 ميجابايت" },
] as const;

export const fileItems = fileSource.map((item) => ({
  ...item,
  title: toArabicDigits(item.title),
  date: toArabicDigits(item.date),
  size: toArabicDigits(item.size),
}));

export const bookItems = [
  { title: "جواهر الخطابة", image: "/images/book-1644.png", href: "/books/book-1617.pdf" },
  { title: "كيف الموقف من المسلمين", image: "/images/book-1649.png", href: "/books/book-1628.pdf" },
  { title: "راوية الاسلام وأزواجه امهاتهم", image: "/images/book-1640.png", href: "/books/book-1627.pdf" },
  { title: "المهدي المنتظر – الشفاعة – الرجعة", image: "/images/book-1646.png", href: "/books/book-1624.pdf" },
  { title: "مصر والشيعة بين صراع الماضي وخطر المستقبل", image: "/images/book-2031.jpeg", href: "/books/book-2032.pdf" },
  { title: "المصطلحات الوافدة وأثرها على الهوية الاسلامية", image: "/images/book-1647.png", href: "/books/book-1623.pdf" },
  { title: "اصحاب المصطفى القائد والاتباع", image: "/images/book-1645.png", href: "/books/book-1618.pdf" },
  { title: "الحسينيات", image: "/images/book-1643.png", href: "/books/book-1622.pdf" },
  { title: "الاحتفالات الإسلامية", image: "/images/book-1642.png", href: "/books/book-1620.pdf" },
  { title: "الاتباع لا الابتداع", image: "/images/book-1641.png", href: "/books/book-1619.pdf" },
  { title: "ميراث الجاهلية", image: "/images/book-1639.png", href: "/books/book-1632.pdf" },
  { title: "وإنا له لحافظون", image: "/images/book-1638.png", href: "/books/book-1633.pdf" },
  { title: "تعالوا نتفق", image: "/images/book-1637.png", href: "/books/book-1625.pdf" },
  { title: "مصادر الاحكام الشرعية بين الفريقين", image: "/images/book-1636.png", href: "/books/book-1631.pdf" },
  { title: "كيف تكون زيارتنا لها", image: "/images/book-1635.png", href: "/books/book-1629.pdf" },
  { title: "كيف ظهروا ؟", image: "/images/book-1616.png", href: "/books/book-1630.pdf" },
] as const;

export const videoItems = [
  { id: 2228, title: "سلسلة التبيان في كشف حقيقة الأحمدية القاديانية (1) – د. حمدي عبيد", youtubeId: "H95zUB6JBwc", series: "سلسلة التبيان" },
  { id: 2226, title: "سلسلة التبيان في كشف حقيقة الأحمدية القاديانية (2) – د. حمدي عبيد", youtubeId: "ASccv2as4rY", series: "سلسلة التبيان" },
  { id: 2224, title: "سلسلة التبيان في الرد على الأحمدية القاديانية (3) – د. حمدي عبيد", youtubeId: "b_8BhSWgwA4", series: "سلسلة التبيان" },
  { id: 2222, title: "سلسلة التبيان في الرد على الأحمدية القاديانية (4) – د. حمدي عبيد", youtubeId: "kDHx2ulkVIc", series: "سلسلة التبيان" },
  { id: 2132, title: "كلمة الدكتور ماجد بن محمد المرسال في مؤتمر خير أمة", youtubeId: "o7wJtSXq8XI", series: "مؤتمر خير أمة" },
  { id: 2131, title: "كلمة الدكتور عبد الله بن فهد اللحيدان في مؤتمر خير أمة", youtubeId: "B2K8gPXPItI", series: "مؤتمر خير أمة" },
  { id: 2130, title: "كلمة معالي وزير الشؤون الإسلامية الشيخ صالح آل الشيخ في مؤتمر خير أمة", youtubeId: "EmPsaUrkqbs", series: "مؤتمر خير أمة" },
  { id: 2129, title: "كلمة عضو الهيئة أسامة شحادة في مؤتمر خير أمة", youtubeId: "JKPaeaeqVUc", series: "مؤتمر خير أمة" },
  { id: 2116, title: "عمائم الإرهاب – الحلقة 1", youtubeId: "mlGh8ho0NIA", series: "عمائم الإرهاب" },
  { id: 2117, title: "عمائم الإرهاب – الحلقة 2", youtubeId: "ISKiQ5i2z2E", series: "عمائم الإرهاب" },
  { id: 2118, title: "عمائم الإرهاب – الحلقة 3", youtubeId: "2r5enzQ3JV0", series: "عمائم الإرهاب" },
  { id: 2119, title: "عمائم الإرهاب – الحلقة 4", youtubeId: "joFzIUR74ls", series: "عمائم الإرهاب" },
  { id: 2120, title: "عمائم الإرهاب – الحلقة 5", youtubeId: "aNFskPZVV40", series: "عمائم الإرهاب" },
  { id: 2121, title: "عمائم الإرهاب – الحلقة 6", youtubeId: "AisJEUzSuPw", series: "عمائم الإرهاب" },
  { id: 2122, title: "عمائم الإرهاب – الحلقة 7", youtubeId: "usP3VXZCu6M", series: "عمائم الإرهاب" },
  { id: 2123, title: "عمائم الإرهاب – الحلقة 8", youtubeId: "QTWjXAGTRuo", series: "عمائم الإرهاب" },
  { id: 2124, title: "عمائم الإرهاب – الحلقة 9", youtubeId: "42wueTMneos", series: "عمائم الإرهاب" },
  { id: 2125, title: "عمائم الإرهاب – الحلقة 10", youtubeId: "2snVCVRH6_4", series: "عمائم الإرهاب" },
  { id: 2126, title: "عمائم الإرهاب – الحلقة 11", youtubeId: "xG5LH21EabQ", series: "عمائم الإرهاب" },
  { id: 2127, title: "عمائم الإرهاب – الحلقة 12", youtubeId: "7K7Asa5Ke0g", series: "عمائم الإرهاب" },
  { id: 2128, title: "عمائم الإرهاب – الحلقة 13", youtubeId: "dxJGK6aAhB4", series: "عمائم الإرهاب" },
].map((item) => ({ ...item, title: toArabicDigits(item.title), image: `/images/video-${item.id}.jpg`, date: toArabicDigits("28 أغسطس 2024") }));

export const memberItems = [
  { name: "الراصد", image: "/images/member-01.png", background: "#000" },
  { name: "جمعية الآل والأصحاب", image: "/images/member-02.jpg", background: "#0d6904" },
  { name: "مجرة الأعمال الخيرية", image: "/images/member-03.jpg", background: "#cd9862" },
  { name: "مبرة الآل والأصحاب", image: "/images/member-04.jpg", background: "#f3f6f8" },
  { name: "البرهان", image: "/images/member-05.jpg", background: "#fff" },
  { name: "مركز التنوير للدراسات الإنسانية", image: "/images/member-06.jpg", background: "#fff" },
] as const;

export const archivePages = {
  news: { eyebrow: "أخبار الهيئة", title: "أخبار الهيئة", intro: "أرشيف الأخبار المنشورة على موقع الهيئة.", items: newsItems },
  files: { eyebrow: "المكتبة", title: "ملفات وتقارير", intro: "الوثائق والتقارير المنشورة ضمن مكتبة الهيئة.", items: fileItems },
  books: { eyebrow: "الإصدارات", title: "كتب وإصدارات", intro: "عناوين مختارة من الكتب والإصدارات المنشورة.", items: bookItems },
  videos: { eyebrow: "المرئيات", title: "مرئيات", intro: "مواد مرئية.", items: videoItems },
  statements: { eyebrow: "البيانات", title: "بيانات صادرة", intro: "مساحة للبيانات الرسمية الصادرة عن الهيئة.", items: [] },
} as const;
