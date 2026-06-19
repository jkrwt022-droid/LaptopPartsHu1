const CATEGORIES = [
  {
    id: "batteries",
    name_ar: "بطاريات لابتوب",
    name_en: "Laptop Batteries",
    image: "https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=500&auto=format&fit=crop&q=60" // battery/power representation
  },
  {
    id: "screens",
    name_ar: "شاشات لابتوب",
    name_en: "Laptop Screens",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&auto=format&fit=crop&q=60" // display
  },
  {
    id: "keyboards",
    name_ar: "لوحات مفاتيح (كيبوردات)",
    name_en: "Laptop Keyboards",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60" // keyboard
  },
  {
    id: "fans",
    name_ar: "مراوح تبريد",
    name_en: "Cooling Fans",
    image: "https://images.unsplash.com/photo-1601524909162-be87252be298?w=500&auto=format&fit=crop&q=60" // fan/cooler
  },
  {
    id: "ram",
    name_ar: "ذاكرة عشوائية (رام)",
    name_en: "RAM Memory",
    image: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=500&auto=format&fit=crop&q=60" // ram
  },
  {
    id: "ssd",
    name_ar: "أقراص SSD",
    name_en: "SSD Storage",
    image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=500&auto=format&fit=crop&q=60" // ssd/storage
  },
  {
    id: "motherboards",
    name_ar: "لوحات أم (Motherboards)",
    name_en: "Motherboards",
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500&auto=format&fit=crop&q=60" // motherboard
  }
];

const BRANDS = [
  { id: "Dell", name: "Dell" },
  { id: "HP", name: "HP" },
  { id: "Lenovo", name: "Lenovo" },
  { id: "ASUS", name: "ASUS" },
  { id: "Acer", name: "Acer" },
  { id: "MSI", name: "MSI" },
  { id: "Apple", name: "Apple MacBook" }
];

const IMAGES_BY_CATEGORY = {
  batteries: [
    "https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1584438784894-089d6a128f3e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=80"
  ],
  screens: [
    "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1551645121-d1034da75057?w=600&auto=format&fit=crop&q=80"
  ],
  keyboards: [
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1626908013351-800ddd734b8a?w=600&auto=format&fit=crop&q=80"
  ],
  fans: [
    "https://images.unsplash.com/photo-1601524909162-be87252be298?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&auto=format&fit=crop&q=80"
  ],
  ram: [
    "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&auto=format&fit=crop&q=80"
  ],
  ssd: [
    "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80"
  ],
  motherboards: [
    "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80"
  ]
};

const PRODUCTS = [
  // Batteries
  {
    id: "dell-battery-42wh",
    name_ar: "بطارية ديل 42 واط ساعي",
    name_en: "Dell Battery 42Wh",
    sku: "BAT-DELL-42WH",
    brand: "Dell",
    category: "batteries",
    price: 35,
    stock: 12,
    rating: 4.5,
    description_ar: "بطارية بديلة أصلية للابتوب ديل بجهد مستقر وسعة 42 واط ساعي. تدوم طويلاً وتوفر أداءً موثوقاً مع حماية مدمجة من التماس الكهربائي والجهد الزائد.",
    description_en: "Premium replacement battery for Dell laptops, 42Wh capacity. Long-lasting, stable voltage, with built-in circuit protection.",
    compatibility_ar: "متوافقة مع Dell Inspiron 15 (3000, 5000), Latitude 3590, Vostro 15 3568.",
    compatibility_en: "Compatible with Dell Inspiron 15 (3000, 5000 series), Latitude 3590, Vostro 15 3568.",
    images: IMAGES_BY_CATEGORY.batteries,
    created_at: "2026-01-15T08:00:00Z",
    updated_at: "2026-06-01T12:00:00Z"
  },
  {
    id: "hp-battery-ht03xl",
    name_ar: "بطارية اتش بي HT03XL",
    name_en: "HP Battery HT03XL",
    sku: "BAT-HP-HT03XL",
    brand: "HP",
    category: "batteries",
    price: 38,
    stock: 8,
    rating: 4.7,
    description_ar: "بطارية لابتوب عالية الجودة متوافقة تماماً مع أجهزة HP Pavilion و 15-dy و 15-dw. مصممة لتوفير كفاءة طاقة ممتازة وعمر تشغيلي افتراضي طويل.",
    description_en: "High-quality laptop battery, fully compatible with HP Pavilion, 15-dy, and 15-dw series. Engineered for optimum energy efficiency.",
    compatibility_ar: "متوافقة مع HP Pavilion 14-ce, 15-cs, HP 15-dw, 15-dy, 250 G7.",
    compatibility_en: "Compatible with HP Pavilion 14-ce, 15-cs, HP 15-dw, 15-dy, 250 G7.",
    images: [
      IMAGES_BY_CATEGORY.batteries[1],
      IMAGES_BY_CATEGORY.batteries[2],
      IMAGES_BY_CATEGORY.batteries[3],
      IMAGES_BY_CATEGORY.batteries[0]
    ],
    created_at: "2026-02-10T09:30:00Z",
    updated_at: "2026-05-18T10:00:00Z"
  },
  {
    id: "lenovo-battery-l17m3pg1",
    name_ar: "بطارية لينوفو L17M3PG1",
    name_en: "Lenovo Battery L17M3PG1",
    sku: "BAT-LENO-L17M3PG1",
    brand: "Lenovo",
    category: "batteries",
    price: 42,
    stock: 5,
    rating: 4.6,
    description_ar: "بطارية لينوفو ليثيوم أيون أصلية لأجهزة Legion وIdeaPad. تتميز بمعدل تفريغ مستقر وتدعم الشحن السريع لحمايتك أثناء اللعب والعمل الشاق.",
    description_en: "Genuine Lenovo Li-ion battery for Legion and IdeaPad series. Features stable discharge rate and fast-charging support for heavy workflows.",
    compatibility_ar: "متوافقة مع Lenovo Legion Y530, Y540, IdeaPad 330S-15.",
    compatibility_en: "Compatible with Lenovo Legion Y530, Y540, IdeaPad 330S-15.",
    images: [
      IMAGES_BY_CATEGORY.batteries[2],
      IMAGES_BY_CATEGORY.batteries[3],
      IMAGES_BY_CATEGORY.batteries[0],
      IMAGES_BY_CATEGORY.batteries[1]
    ],
    created_at: "2026-03-01T11:15:00Z",
    updated_at: "2026-06-10T14:20:00Z"
  },
  {
    id: "asus-battery-c21n1509",
    name_ar: "بطارية أسوس C21N1509",
    name_en: "ASUS Battery C21N1509",
    sku: "BAT-ASUS-C21N1509",
    brand: "ASUS",
    category: "batteries",
    price: 45,
    stock: 15,
    rating: 4.4,
    description_ar: "بطارية لابتوب أسوس ممتازة مصممة خصيصاً لأجهزة Notebook و Vivobook. توفر شحناً آمناً وحماية حرارية متقدمة للحفاظ على سلامة جهازك.",
    description_en: "Premium ASUS laptop battery designed for Notebook and Vivobook series. Provides safe charging with thermal protection controls.",
    compatibility_ar: "متوافقة مع ASUS VivoBook X556, X556UA, A556, F556.",
    compatibility_en: "Compatible with ASUS VivoBook X556, X556UA, A556, F556.",
    images: [
      IMAGES_BY_CATEGORY.batteries[3],
      IMAGES_BY_CATEGORY.batteries[0],
      IMAGES_BY_CATEGORY.batteries[1],
      IMAGES_BY_CATEGORY.batteries[2]
    ],
    created_at: "2026-04-12T14:40:00Z",
    updated_at: "2026-06-15T09:00:00Z"
  },

  // Screens
  {
    id: "dell-screen-15-6-fhd",
    name_ar: "شاشة ديل 15.6 بوصة FHD",
    name_en: "Dell Screen 15.6 FHD",
    sku: "SCR-DELL-156FHD",
    brand: "Dell",
    category: "screens",
    price: 89,
    stock: 6,
    rating: 4.8,
    description_ar: "شاشة لابتوب ديل بديلة قياس 15.6 إنش بدقة Full HD (1920x1080)، من نوع IPS مانعة للتوهج، وتتميز بألوان زاهية وزوايا رؤية واسعة.",
    description_en: "15.6-inch Full HD (1920x1080) IPS replacement screen for Dell. Matte anti-glare finish, rich colors, and wide viewing angles.",
    compatibility_ar: "متوافقة مع Dell Inspiron 15 5570, Latitude 3500, G3 15 3579 (منفذ 30 Pin).",
    compatibility_en: "Compatible with Dell Inspiron 15 5570, Latitude 3500, G3 15 3579 (30-pin connector).",
    images: IMAGES_BY_CATEGORY.screens,
    created_at: "2026-01-20T10:00:00Z",
    updated_at: "2026-06-05T16:00:00Z"
  },
  {
    id: "hp-screen-14-hd",
    name_ar: "شاشة اتش بي 14 بوصة HD",
    name_en: "HP Screen 14 HD",
    sku: "SCR-HP-14HD",
    brand: "HP",
    category: "screens",
    price: 75,
    stock: 9,
    rating: 4.3,
    description_ar: "شاشة لابتوب 14 إنش بدقة HD (1366x768) موفرة للطاقة، تقدم إضاءة خلفية LED ووضوح ممتاز للأعمال اليومية والدراسة.",
    description_en: "14-inch HD (1366x768) energy-efficient replacement LED display for HP. Provides crystal clear visual performance for daily tasks.",
    compatibility_ar: "متوافقة مع HP Stream 14, HP Pavilion 14-dq, EliteBook 840 G3.",
    compatibility_en: "Compatible with HP Stream 14, HP Pavilion 14-dq, EliteBook 840 G3.",
    images: [
      IMAGES_BY_CATEGORY.screens[1],
      IMAGES_BY_CATEGORY.screens[2],
      IMAGES_BY_CATEGORY.screens[3],
      IMAGES_BY_CATEGORY.screens[0]
    ],
    created_at: "2026-02-18T12:00:00Z",
    updated_at: "2026-05-25T11:00:00Z"
  },
  {
    id: "lenovo-screen-ips-15-6",
    name_ar: "شاشة لينوفو IPS 15.6 بوصة",
    name_en: "Lenovo IPS Screen 15.6",
    sku: "SCR-LENO-156IPS",
    brand: "Lenovo",
    category: "screens",
    price: 95,
    stock: 4,
    rating: 4.9,
    description_ar: "شاشة IPS عالية الجودة لأجهزة لينوفو تقدم تدرجاً لونياً غنياً (NTSC 45%)، وتوافق تام مع موديلات ThinkPad و IdeaPad الشهيرة.",
    description_en: "High-grade 15.6-inch Full HD IPS screen for Lenovo. Delivers rich color gamut (45% NTSC) and perfect fit for ThinkPad & IdeaPad models.",
    compatibility_ar: "متوافقة مع Lenovo ThinkPad E15, L15, IdeaPad 3 15IML05.",
    compatibility_en: "Compatible with Lenovo ThinkPad E15, L15, IdeaPad 3 15IML05.",
    images: [
      IMAGES_BY_CATEGORY.screens[2],
      IMAGES_BY_CATEGORY.screens[3],
      IMAGES_BY_CATEGORY.screens[0],
      IMAGES_BY_CATEGORY.screens[1]
    ],
    created_at: "2026-03-15T13:45:00Z",
    updated_at: "2026-06-11T15:30:00Z"
  },
  {
    id: "asus-screen-oled-14",
    name_ar: "شاشة أسوس OLED 14 بوصة",
    name_en: "ASUS OLED Screen 14",
    sku: "SCR-ASUS-14OLED",
    brand: "ASUS",
    category: "screens",
    price: 149,
    stock: 3,
    rating: 5.0,
    description_ar: "شاشة OLED مذهلة بدقة 2.8K توفر درجات لون أسود حقيقية وتدعم النطاق الديناميكي الواسع HDR. خيار ترقية رائع لأجهزة ZenBook الفاخرة.",
    description_en: "Stunning 14-inch 2.8K OLED replacement display. Features true black, infinite contrast, and HDR support for premium ZenBook series.",
    compatibility_ar: "متوافقة مع ASUS ZenBook 14 UX3402, UM3402 (منفذ 40 Pin).",
    compatibility_en: "Compatible with ASUS ZenBook 14 UX3402, UM3402 (40-pin connector).",
    images: [
      IMAGES_BY_CATEGORY.screens[3],
      IMAGES_BY_CATEGORY.screens[0],
      IMAGES_BY_CATEGORY.screens[1],
      IMAGES_BY_CATEGORY.screens[2]
    ],
    created_at: "2026-04-20T16:20:00Z",
    updated_at: "2026-06-14T17:00:00Z"
  },

  // Keyboards
  {
    id: "dell-keyboard",
    name_ar: "لوحة مفاتيح ديل",
    name_en: "Dell Keyboard",
    sku: "KEY-DELL-GEN",
    brand: "Dell",
    category: "keyboards",
    price: 25,
    stock: 20,
    rating: 4.4,
    description_ar: "لوحة مفاتيح بديلة ممتازة لأجهزة لابتوب ديل، تتميز بأزرار مريحة وهادئة أثناء الكتابة مع تصميم عربي/إنجليزي مدمج.",
    description_en: "High-comfort layout replacement keyboard for Dell laptops. Features silent, tactile response keys with Arabic/English print.",
    compatibility_ar: "متوافقة مع Dell Inspiron 15 3511, 3501, 3505, Vostro 3500.",
    compatibility_en: "Compatible with Dell Inspiron 15 3511, 3501, 3505, Vostro 3500.",
    images: IMAGES_BY_CATEGORY.keyboards,
    created_at: "2026-01-10T11:00:00Z",
    updated_at: "2026-05-20T14:00:00Z"
  },
  {
    id: "hp-keyboard",
    name_ar: "لوحة مفاتيح اتش بي",
    name_en: "HP Keyboard",
    sku: "KEY-HP-GEN",
    brand: "HP",
    category: "keyboards",
    price: 22,
    stock: 18,
    rating: 4.2,
    description_ar: "لوحة مفاتيح اتش بي بتصميم قياسي مريح، سهلة التركيب وذات عمر طويل للأزرار. تأتي بنقش عربي/إنجليزي واضح ومقاوم للاهتراء.",
    description_en: "Standard layout HP replacement keyboard. Easy to install, features durable keys and wear-resistant Arabic/English lettering.",
    compatibility_ar: "متوافقة مع HP Pavilion 15-cc, 15-cd, HP ProBook 450 G5.",
    compatibility_en: "Compatible with HP Pavilion 15-cc, 15-cd, HP ProBook 450 G5.",
    images: [
      IMAGES_BY_CATEGORY.keyboards[1],
      IMAGES_BY_CATEGORY.keyboards[2],
      IMAGES_BY_CATEGORY.keyboards[3],
      IMAGES_BY_CATEGORY.keyboards[0]
    ],
    created_at: "2026-02-15T09:00:00Z",
    updated_at: "2026-06-02T10:00:00Z"
  },
  {
    id: "lenovo-keyboard",
    name_ar: "لوحة مفاتيح لينوفو",
    name_en: "Lenovo Keyboard",
    sku: "KEY-LENO-GEN",
    brand: "Lenovo",
    category: "keyboards",
    price: 28,
    stock: 14,
    rating: 4.7,
    description_ar: "لوحة مفاتيح لينوفو بتصميم الأزرار المنحنية الشهير (Ergonomic Smile Design) الذي يوفر دقة متناهية وسرعة فائقة في الكتابة.",
    description_en: "Ergonomic Lenovo replacement keyboard featuring the famous curved key design for supreme typing comfort and speed.",
    compatibility_ar: "متوافقة مع Lenovo ThinkPad T470, T480, A475, A485.",
    compatibility_en: "Compatible with Lenovo ThinkPad T470, T480, A475, A485.",
    images: [
      IMAGES_BY_CATEGORY.keyboards[2],
      IMAGES_BY_CATEGORY.keyboards[3],
      IMAGES_BY_CATEGORY.keyboards[0],
      IMAGES_BY_CATEGORY.keyboards[1]
    ],
    created_at: "2026-03-20T10:30:00Z",
    updated_at: "2026-06-12T11:45:00Z"
  },
  {
    id: "asus-keyboard-rgb",
    name_ar: "لوحة مفاتيح أسوس RGB للألعاب",
    name_en: "ASUS Keyboard RGB",
    sku: "KEY-ASUS-RGB",
    brand: "ASUS",
    category: "keyboards",
    price: 35,
    stock: 7,
    rating: 4.8,
    description_ar: "لوحة مفاتيح ألعاب أصلية بديلة لأجهزة ROG و TUF Gaming مع إضاءة خلفية RGB ملوّنة قابلة للتخصيص وملمس استجابة رائع.",
    description_en: "Replacement RGB gaming keyboard for ASUS ROG and TUF Gaming laptops. Backlit keys with dynamic custom color control.",
    compatibility_ar: "متوافقة مع ASUS TUF Gaming F15 FX506, A15 FA506, ROG Strix G15.",
    compatibility_en: "Compatible with ASUS TUF Gaming F15 FX506, A15 FA506, ROG Strix G15.",
    images: [
      IMAGES_BY_CATEGORY.keyboards[3],
      IMAGES_BY_CATEGORY.keyboards[0],
      IMAGES_BY_CATEGORY.keyboards[1],
      IMAGES_BY_CATEGORY.keyboards[2]
    ],
    created_at: "2026-04-25T14:00:00Z",
    updated_at: "2026-06-16T12:00:00Z"
  },

  // Cooling Fans
  {
    id: "dell-cpu-fan",
    name_ar: "مروحة تبريد معالج ديل",
    name_en: "Dell CPU Fan",
    sku: "FAN-DELL-CPU",
    brand: "Dell",
    category: "fans",
    price: 15,
    stock: 25,
    rating: 4.5,
    description_ar: "مروحة تبريد داخلية للمعالج تضمن تخفيض درجات الحرارة بكفاءة وصمت. مصممة لتلائم أجهزة Inspiron بدقة مع موصل 4 دبابيس.",
    description_en: "Quiet and efficient internal CPU cooling fan for Dell Inspiron series. Standard 4-pin connector for smart speed control.",
    compatibility_ar: "متوافقة مع Dell Inspiron 15 3501, 3505, 3593, Vostro 3590.",
    compatibility_en: "Compatible with Dell Inspiron 15 3501, 3505, 3593, Vostro 3590.",
    images: IMAGES_BY_CATEGORY.fans,
    created_at: "2026-01-05T09:00:00Z",
    updated_at: "2026-05-10T11:00:00Z"
  },
  {
    id: "hp-cooling-fan",
    name_ar: "مروحة تبريد اتش بي",
    name_en: "HP Cooling Fan",
    sku: "FAN-HP-COOL",
    brand: "HP",
    category: "fans",
    price: 16,
    stock: 22,
    rating: 4.3,
    description_ar: "مروحة تبريد بديلة متميزة لأجهزة HP. تقضي على مشاكل ارتفاع درجة الحرارة والضوضاء، مما يطيل من عمر اللابتوب الافتراضي.",
    description_en: "High-performance replacement fan for HP. Prevents overheating and reduces fan noise, extending your device's lifespan.",
    compatibility_ar: "متوافقة مع HP 15-da, 15-db, 250 G6, 255 G6.",
    compatibility_en: "Compatible with HP 15-da, 15-db, 250 G6, 255 G6.",
    images: [
      IMAGES_BY_CATEGORY.fans[1],
      IMAGES_BY_CATEGORY.fans[2],
      IMAGES_BY_CATEGORY.fans[3],
      IMAGES_BY_CATEGORY.fans[0]
    ],
    created_at: "2026-02-12T13:00:00Z",
    updated_at: "2026-06-03T10:30:00Z"
  },
  {
    id: "lenovo-fan",
    name_ar: "مروحة تبريد لينوفو",
    name_en: "Lenovo Fan",
    sku: "FAN-LENO-GEN",
    brand: "Lenovo",
    category: "fans",
    price: 18,
    stock: 15,
    rating: 4.6,
    description_ar: "مروحة تبريد عالية التدفق لأجهزة لينوفو، تدور بسلاسة بمعدل ضوضاء منخفض جداً لتضمن تشغيلاً بارداً للمعالج وبطاقة الرسوميات.",
    description_en: "High airflow cooling fan for Lenovo. Operates smoothly at ultra-low noise levels to keep both CPU and GPU cool.",
    compatibility_ar: "متوافقة مع Lenovo IdeaPad 320-15, 330-15, L340-15.",
    compatibility_en: "Compatible with Lenovo IdeaPad 320-15, 330-15, L340-15.",
    images: [
      IMAGES_BY_CATEGORY.fans[2],
      IMAGES_BY_CATEGORY.fans[3],
      IMAGES_BY_CATEGORY.fans[0],
      IMAGES_BY_CATEGORY.fans[1]
    ],
    created_at: "2026-03-25T15:20:00Z",
    updated_at: "2026-06-13T16:00:00Z"
  },
  {
    id: "asus-fan",
    name_ar: "مروحة تبريد أسوس",
    name_en: "ASUS Fan",
    sku: "FAN-ASUS-GEN",
    brand: "ASUS",
    category: "fans",
    price: 20,
    stock: 12,
    rating: 4.7,
    description_ar: "مروحة تبريد قوية لأجهزة أسوس تدعم الشفرات المتطورة لزيادة ضغط الهواء وتبديد الحرارة بكفاءة أثناء اللعب والاستخدام المكثف.",
    description_en: "Heavy-duty ASUS fan featuring advanced blade design for maximum air pressure. Delivers reliable thermal management during load.",
    compatibility_ar: "متوافقة مع ASUS VivoBook F512, X512, K512, F515.",
    compatibility_en: "Compatible with ASUS VivoBook F512, X512, K512, F515.",
    images: [
      IMAGES_BY_CATEGORY.fans[3],
      IMAGES_BY_CATEGORY.fans[0],
      IMAGES_BY_CATEGORY.fans[1],
      IMAGES_BY_CATEGORY.fans[2]
    ],
    created_at: "2026-04-28T10:00:00Z",
    updated_at: "2026-06-14T09:00:00Z"
  },

  // RAM
  {
    id: "ram-8gb-ddr4",
    name_ar: "ذاكرة عشوائية رام 8 جيجابايت DDR4",
    name_en: "8GB DDR4 RAM",
    sku: "RAM-8GB-DDR4-3200",
    brand: "Crucial", // works for Dell, HP, Lenovo, ASUS, Acer, MSI
    category: "ram",
    price: 18,
    stock: 45,
    rating: 4.8,
    description_ar: "وحدة ذاكرة عشوائية للابتوب DDR4 سعة 8 جيجابايت وبسرعة 3200 ميجاهرتز. ممتازة لزيادة سرعة النظام وتعدد المهام اليومي بسلاسة فائقة.",
    description_en: "8GB DDR4 3200MHz SODIMM laptop memory module. Perfect for boosting system speed and multitasking performance.",
    compatibility_ar: "متوافقة مع كافة أجهزة اللابتوب التي تدعم ذواكر DDR4 SODIMM (Intel & AMD).",
    compatibility_en: "Compatible with all laptop brands supporting DDR4 SODIMM sockets (Intel & AMD platforms).",
    images: IMAGES_BY_CATEGORY.ram,
    created_at: "2026-01-08T08:00:00Z",
    updated_at: "2026-06-01T10:00:00Z"
  },
  {
    id: "ram-16gb-ddr4",
    name_ar: "ذاكرة عشوائية رام 16 جيجابايت DDR4",
    name_en: "16GB DDR4 RAM",
    sku: "RAM-16GB-DDR4-3200",
    brand: "Kingston",
    category: "ram",
    price: 35,
    stock: 30,
    rating: 4.9,
    description_ar: "ذاكرة رام سعة 16 جيجابايت DDR4 بسرعة 3200 ميجاهرتز لتلبية متطلبات البرمجة، المونتاج، والألعاب الثقيلة. جودة عالية واستهلاك طاقة منخفض.",
    description_en: "16GB DDR4 3200MHz SODIMM memory module. Optimal upgrade for developers, content creators, and casual gaming.",
    compatibility_ar: "متوافقة مع معظم اللابتوبات الحديثة الداعمة لذواكر DDR4 (Dell, HP, Lenovo, Acer, ASUS, MSI).",
    compatibility_en: "Compatible with most modern laptops supporting DDR4 memory upgrades.",
    images: [
      IMAGES_BY_CATEGORY.ram[1],
      IMAGES_BY_CATEGORY.ram[2],
      IMAGES_BY_CATEGORY.ram[3],
      IMAGES_BY_CATEGORY.ram[0]
    ],
    created_at: "2026-02-20T11:00:00Z",
    updated_at: "2026-05-30T14:30:00Z"
  },
  {
    id: "ram-32gb-ddr4",
    name_ar: "ذاكرة عشوائية رام 32 جيجابايت DDR4",
    name_en: "32GB DDR4 RAM",
    sku: "RAM-32GB-DDR4-3200",
    brand: "Samsung",
    category: "ram",
    price: 68,
    stock: 15,
    rating: 5.0,
    description_ar: "رام عالية السعة 32 جيجابايت DDR4 للابتوب لتشغيل الآلات الافتراضية، الرندرة الضخمة، والبرامج الهندسية المعقدة دون أي تباطؤ.",
    description_en: "High-capacity 32GB DDR4 3200MHz SODIMM memory by Samsung. Designed for virtual machines, rendering, and complex datasets.",
    compatibility_ar: "متوافقة مع لابتوبات الألعاب ومحطات العمل الاحترافية الداعمة لسعة 32 جيجابايت للقطعة الواحدة.",
    compatibility_en: "Compatible with gaming laptops and workstation laptops supporting 32GB single-stick modules.",
    images: [
      IMAGES_BY_CATEGORY.ram[2],
      IMAGES_BY_CATEGORY.ram[3],
      IMAGES_BY_CATEGORY.ram[0],
      IMAGES_BY_CATEGORY.ram[1]
    ],
    created_at: "2026-03-18T10:00:00Z",
    updated_at: "2026-06-15T15:00:00Z"
  },

  // SSD
  {
    id: "ssd-256gb",
    name_ar: "قرص تخزين SSD سعة 256 جيجابايت NVMe",
    name_en: "SSD 256GB NVMe M.2",
    sku: "SSD-256GB-NVME",
    brand: "Intel",
    category: "ssd",
    price: 25,
    stock: 40,
    rating: 4.6,
    description_ar: "قرص SSD M.2 NVMe سريع جداً يوفر سرعات قراءة ممتازة لبدء تشغيل النظام والبرامج في ثوانٍ معدودة. متانة عالية وعمر طويل.",
    description_en: "Super-fast 256GB NVMe M.2 SSD. Drastically accelerates system boot times, app loading speeds, and overall responsiveness.",
    compatibility_ar: "متوافق مع جميع أجهزة اللابتوب التي تحتوي على منفذ M.2 NVMe PCIe.",
    compatibility_en: "Compatible with all modern laptops featuring an M.2 NVMe PCIe slot.",
    images: IMAGES_BY_CATEGORY.ssd,
    created_at: "2026-01-12T09:00:00Z",
    updated_at: "2026-06-02T11:00:00Z"
  },
  {
    id: "ssd-512gb",
    name_ar: "قرص تخزين SSD سعة 512 جيجابايت NVMe",
    name_en: "SSD 512GB NVMe M.2",
    sku: "SSD-512GB-NVME",
    brand: "Crucial",
    category: "ssd",
    price: 45,
    stock: 35,
    rating: 4.8,
    description_ar: "قرص تخزين M.2 NVMe سعة 512 جيجابايت يوفر التوازن المثالي بين السعة التخزينية والسرعة الفائقة لملفاتك وتطبيقاتك اليومية.",
    description_en: "512GB M.2 NVMe PCIe SSD. The perfect balance between fast storage speed and ample capacity for daily workflows and gaming.",
    compatibility_ar: "متوافق مع معظم أجهزة Dell, HP, Lenovo, ASUS, MSI ذات المنفذ M.2 PCIe.",
    compatibility_en: "Compatible with Dell, HP, Lenovo, ASUS, Acer, and MSI laptops with an M.2 slot.",
    images: [
      IMAGES_BY_CATEGORY.ssd[1],
      IMAGES_BY_CATEGORY.ssd[2],
      IMAGES_BY_CATEGORY.ssd[3],
      IMAGES_BY_CATEGORY.ssd[0]
    ],
    created_at: "2026-02-22T14:00:00Z",
    updated_at: "2026-06-10T13:00:00Z"
  },
  {
    id: "ssd-1tb",
    name_ar: "قرص تخزين SSD سعة 1 تيرابايت NVMe",
    name_en: "SSD 1TB NVMe M.2",
    sku: "SSD-1TB-NVME",
    brand: "Samsung",
    category: "ssd",
    price: 75,
    stock: 20,
    rating: 4.9,
    description_ar: "قرص سامسونج NVMe الأسرع في فئته، يقدم سرعات قراءة تصل إلى 3500 ميجابايت/ثانية. مثالي للمحترفين واللاعبين وعشاق الأداء العالي.",
    description_en: "Samsung NVMe M.2 1TB SSD. Delivers read speeds up to 3500MB/s. Built for hardcore gamers, designers, and power users.",
    compatibility_ar: "يتوافق مع جميع أجهزة اللابتوب التي تدعم ذواكر M.2 2280 NVMe PCIe G3/G4.",
    compatibility_en: "Compatible with any laptop supporting M.2 2280 NVMe PCIe Gen3 or Gen4 standards.",
    images: [
      IMAGES_BY_CATEGORY.ssd[2],
      IMAGES_BY_CATEGORY.ssd[3],
      IMAGES_BY_CATEGORY.ssd[0],
      IMAGES_BY_CATEGORY.ssd[1]
    ],
    created_at: "2026-03-30T10:00:00Z",
    updated_at: "2026-06-16T15:00:00Z"
  },
  {
    id: "ssd-2tb",
    name_ar: "قرص تخزين SSD سعة 2 تيرابايت NVMe",
    name_en: "SSD 2TB NVMe M.2",
    sku: "SSD-2TB-NVME",
    brand: "Lexar",
    category: "ssd",
    price: 140,
    stock: 10,
    rating: 4.8,
    description_ar: "مساحة تخزين هائلة 2 تيرابايت لتخزين مكتبات الألعاب الكبيرة والأفلام والمشاريع الضخمة، مع توفير سرعة استجابة مذهلة للنظام.",
    description_en: "Massive 2TB NVMe SSD for storing massive gaming libraries, content, and heavy project assets. Delivers high sustained speeds.",
    compatibility_ar: "متوافق مع أجهزة اللابتوب المكتبي والألعاب الحديثة التي تدعم سعات التخزين الكبيرة.",
    compatibility_en: "Compatible with modern high-end gaming laptops and creator workstations.",
    images: [
      IMAGES_BY_CATEGORY.ssd[3],
      IMAGES_BY_CATEGORY.ssd[0],
      IMAGES_BY_CATEGORY.ssd[1],
      IMAGES_BY_CATEGORY.ssd[2]
    ],
    created_at: "2026-04-18T16:00:00Z",
    updated_at: "2026-06-17T09:00:00Z"
  },

  // Motherboards (Additional category requested)
  {
    id: "motherboard-dell-inspiron-15",
    name_ar: "لوحة أم للابتوب ديل انسبايرون 15",
    name_en: "Dell Inspiron 15 Motherboard",
    sku: "MB-DELL-INS15",
    brand: "Dell",
    category: "motherboards",
    price: 120,
    stock: 3,
    rating: 4.7,
    description_ar: "لوحة أم بديلة لأجهزة ديل انسبايرون 15 مجهزة بمعالج Intel Core i5 من الجيل الحادي عشر مدمج. مصممة بمعايير مصنعية أصلية.",
    description_en: "Replacement motherboard for Dell Inspiron 15 featuring an integrated 11th Gen Intel Core i5 processor. Factory original build.",
    compatibility_ar: "متوافقة مع Dell Inspiron 15 3501, 3505 (النسخ المزودة بمعالجات Intel).",
    compatibility_en: "Compatible with Dell Inspiron 15 3501, 3505 series (Intel-based models).",
    images: IMAGES_BY_CATEGORY.motherboards,
    created_at: "2026-02-05T10:00:00Z",
    updated_at: "2026-06-01T14:00:00Z"
  },
  {
    id: "motherboard-macbook-air-a2337",
    name_ar: "لوحة أم ماك بوك إير A2337 M1",
    name_en: "MacBook Air A2337 M1 Logic Board",
    sku: "MB-MAC-A2337-M1",
    brand: "Apple",
    category: "motherboards",
    price: 260,
    stock: 2,
    rating: 4.9,
    description_ar: "لوحة أم أصلية (Logic Board) لجهاز ماك بوك إير A2337 مجهزة بشريحة Apple M1 مع 8 جيجابايت ذاكرة موحدة و 256 جيجابايت SSD.",
    description_en: "Original replacement logic board for MacBook Air A2337. Features Apple M1 chip with 8GB unified memory and 256GB SSD storage.",
    compatibility_ar: "متوافقة فقط مع MacBook Air M1 2020 Model A2337.",
    compatibility_en: "Compatible only with MacBook Air M1 2020 Model A2337.",
    images: [
      IMAGES_BY_CATEGORY.motherboards[1],
      IMAGES_BY_CATEGORY.motherboards[2],
      IMAGES_BY_CATEGORY.motherboards[3],
      IMAGES_BY_CATEGORY.motherboards[0]
    ],
    created_at: "2026-03-10T12:00:00Z",
    updated_at: "2026-06-12T16:00:00Z"
  }
];

const REVIEWS = [
  {
    id: 1,
    name_ar: "أحمد العتيبي",
    name_en: "Ahmed Al-Otaibi",
    rating: 5,
    comment_ar: "الخدمة ممتازة وسريعة جداً! اشتريت شاشة Dell 15.6 FHD ووصلتني في حالة ممتازة ومغلفة بشكل احترافي. أنصح بالتعامل معهم بشدة.",
    comment_en: "Excellent and very fast service! I bought the Dell 15.6 FHD screen and it arrived in perfect condition, professionally packed. Recommended!",
    date: "2026-06-10"
  },
  {
    id: 2,
    name_ar: "خالد بن الوليد",
    name_en: "Khalid Bin Waleed",
    rating: 5,
    comment_ar: "البطاريات لديهم ممتازة، اشتريت بطارية لجهاز HP وتعمل الآن بكفاءة ممتازة وتدوم لأكثر من 4 ساعات استخدام متواصل.",
    comment_en: "The batteries are great. I purchased a replacement battery for my HP laptop, it works perfectly and lasts over 4 hours of continuous use.",
    date: "2026-06-12"
  },
  {
    id: 3,
    name_ar: "سارة الشمري",
    name_en: "Sarah Al-Shammari",
    rating: 4,
    comment_ar: "متجر رائع وخدمة عملاء متجاوبة على الواتساب. تتبع الشحنة كان دقيقاً والشحن سريع للدمام. شكراً لكم.",
    comment_en: "Wonderful store and very responsive customer support on WhatsApp. Order tracking was accurate and shipping to Dammam was fast. Thank you.",
    date: "2026-06-15"
  }
];

const COUPONS = [
  { code: "LPT50", discount: 10, type: "percent" },
  { code: "SAVE20", discount: 20, type: "amount" },
  { code: "FREE100", discount: 15, type: "percent" }
];

// Helper to make these structures available globally
if (typeof window !== 'undefined') {
  window.LAPTOP_DATA = {
    CATEGORIES,
    BRANDS,
    PRODUCTS,
    REVIEWS,
    COUPONS
  };
}
