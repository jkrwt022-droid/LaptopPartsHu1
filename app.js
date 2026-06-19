// E-commerce state
const state = {
  lang: localStorage.getItem("lph_lang") || "ar",
  theme: localStorage.getItem("lph_theme") || "light",
  cart: JSON.parse(localStorage.getItem("lph_cart")) || [],
  orders: JSON.parse(localStorage.getItem("lph_orders")) || [
    // Pre-populate one order for demonstration
    {
      id: "LPH-4821-99",
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      status: "shipped",
      total_price: 112,
      shipping_cost: 10,
      discount: 10,
      payment_method: "paypal",
      customer: {
        name: "عبد الله المالكي",
        email: "abdullah@gmail.com",
        phone: "+967776075600",
        address: "سوق الهنود، الحديدة"
      },
      items: [
        { id: "hp-screen-14-hd", name_ar: "شاشة اتش بي 14 بوصة HD", name_en: "HP Screen 14 HD", price: 75, quantity: 1 },
        { id: "hp-battery-ht03xl", name_ar: "بطارية اتش بي HT03XL", name_en: "HP Battery HT03XL", price: 38, quantity: 1 }
      ]
    }
  ],
  activePage: "home",
  activeProduct: null,
  coupon: null,
  filters: {
    search: "",
    categories: [],
    brands: [],
    priceMin: 0,
    priceMax: 300,
    sortBy: "default"
  }
};

// UI Translations
const TRANSLATIONS = {
  ar: {
    logoText: "Laptop Parts Hub",
    navHome: "الرئيسية",
    navStore: "المنتجات",
    navTracking: "تتبع الطلب",
    navAbout: "من نحن",
    navContact: "اتصل بنا",
    whatsappSupport: "الدعم المباشر عبر واتساب",
    footerDesc: "متجرنا متخصص في توفير قطع غيار اللابتوبات الأصلية والمضمونة بكافة الفئات والماركات العالمية لضمان تجديد كفاءة أجهزتكم بأفضل الأسعار.",
    footerLinksTitle: "روابط سريعة",
    footerCategoriesTitle: "الأقسام الرئيسية",
    footerContactTitle: "معلومات التواصل",
    footerRights: "جميع الحقوق محفوظة.",
    contactAddress: "سوق الهنود، الحديدة، اليمن",
    catBatteries: "بطاريات لابتوب",
    catScreens: "شاشات لابتوب",
    catKeyboards: "كيبوردات لابتوب",
    catRam: "ذواكر عشوائية (رام)",
    catSsd: "أقراص SSD سريعة",
    
    // Page: Home
    hero1Title: "قطع غيار لابتوب أصلية بضمان حقيقي",
    hero1Desc: "نوفر أوسع تشكيلة من البطاريات، الشاشات، الكيبوردات، وأقراص التخزين لجميع الماركات العالمية مثل Dell, HP, Lenovo.",
    hero2Title: "ضاعف سرعة جهازك الآن!",
    hero2Desc: "ترقية الرام وأقراص SSD تمنح اللابتوب القديم حياة جديدة وأداء أسرع 10 مرات. تصفح عروضنا الحصرية اليوم.",
    hero3Title: "شاشات لابتوب عالية الدقة OLED & IPS",
    hero3Desc: "شاشات بديلة أصلية ومتوافقة بألوان زاهية وتركيب مضمون وموثوق.",
    shopNow: "تسوق الآن",
    discoverMore: "اكتشف المزيد",
    latestArrivals: "أحدث المنتجات",
    bestSellers: "الأكثر مبيعاً",
    featuredCategories: "تصفح حسب الفئة",
    specialOffer: "عروض خاصة",
    specialOfferTitle: "خصم 10% على جميع شواحن وبطاريات اللابتوب",
    specialOfferDesc: "استخدم الكوبون المخصص LPT50 عند الدفع. العرض ساري لفترة محدودة على المنتجات المتوافقة والأصلية.",
    getOffer: "احصل على العرض",
    whatClientsSay: "آراء عملائنا",
    supportedBrands: "الماركات المدعومة",

    // Page: Store/Shop
    searchPlaceholder: "ابحث عن قطعة الغيار...",
    filterTitle: "تصفية المنتجات",
    filterCategory: "الفئة",
    filterBrand: "الماركة",
    filterPrice: "السعر ($)",
    priceMin: "الحد الأدنى",
    priceMax: "الحد الأقصى",
    sortBy: "ترتيب حسب",
    sortDefault: "الافتراضي",
    sortPriceAsc: "السعر: من الأقل للأعلى",
    sortPriceDesc: "السعر: من الأعلى للأقل",
    sortRating: "التقييم: الأعلى أولاً",
    sortName: "الاسم أبجدياً",
    noProductsFound: "لم يتم العثور على منتجات مطابقة لخيارات التصفية الخاصة بك.",
    resetFilters: "إعادة ضبط التصفية",
    compatibility: "التوافق مع الأجهزة",
    inStock: "متوفر في المخزن",
    outOfStock: "غير متوفر",
    addToCart: "إضافة للسلة",
    buyNow: "شراء مباشر",
    ratings: "تقييمات",

    // Page: Product Details
    productSku: "رمز المنتج (SKU)",
    productBrand: "الشركة المصنعة",
    productCategory: "الفئة الرئيسية",
    specsTable: "المواصفات الفنية",
    descriptionTab: "تفاصيل المنتج",
    compatibilityTab: "الأجهزة المتوافقة",
    backToStore: "العودة للمتجر",

    // Page: Cart
    cartTitle: "سلة المشتريات",
    emptyCart: "سلة المشتريات فارغة حالياً. ابدأ بإضافة قطع الغيار التي تحتاجها!",
    cartItem: "المنتج",
    cartPrice: "السعر",
    cartQty: "الكمية",
    cartTotal: "المجموع",
    orderSummary: "ملخص الطلب",
    subtotal: "المجموع الفرعي",
    shipping: "تكلفة الشحن",
    discount: "الخصم",
    total: "إجمالي الطلب",
    couponCode: "كوبون الخصم",
    applyCoupon: "تطبيق",
    proceedCheckout: "الذهاب للدفع",
    couponSuccess: "تم تطبيق الكوبون بنجاح!",
    couponInvalid: "كوبون الخصم غير صالح أو منتهي الصلاحية.",
    couponRemoved: "تم إزالة الكوبون.",
    freeShipping: "شحن مجاني",
    expressShipping: "شحن سريع",

    // Page: Checkout
    checkoutTitle: "إتمام الطلب والدفع",
    billingDetails: "بيانات الشحن والتوصيل",
    fullName: "الاسم الكامل",
    emailAddress: "البريد الإلكتروني",
    phoneNumber: "رقم الجوال",
    fullAddress: "العنوان بالتفصيل (الحي، الشارع، رقم المنزل)",
    city: "المدينة",
    paymentMethod: "طريقة الدفع",
    visaCard: "بطاقة فيزا",
    masterCard: "ماستركارد",
    paypal: "حساب PayPal",
    applePay: "Apple Pay",
    bankTransfer: "تحويل بنكي",
    cardNumber: "رقم البطاقة",
    expiryDate: "تاريخ الانتهاء (MM/YY)",
    cvv: "الرمز السري (CVV)",
    bankTransferInfo: "يرجى تحويل المبلغ الإجمالي إلى حسابنا البنكي في مصرف الراجحي: SA93800000123456789012 وإرسال صورة الإيصال عبر الواتساب مع رقم الطلب الخاص بك.",
    placeOrder: "إتمام عملية الشراء والطلب",
    requiredFields: "يرجى تعبئة جميع الحقول المطلوبة لضمان شحن طلبك بنجاح.",

    // Page: Tracking
    trackTitle: "تتبع حالة شحن الطلب",
    trackInputPlaceholder: "أدخل رقم الطلب الخاص بك (مثال: LPH-4821-99)",
    trackBtn: "تتبع الآن",
    orderNotFound: "عذراً، لم نجد أي طلب مسجل بهذا الرقم. يرجى التأكد من الرقم والمحاولة مجدداً.",
    orderStatus: "حالة الطلب",
    orderDate: "تاريخ الطلب",
    expectedDelivery: "وقت التسليم المتوقع",
    days3to5: "خلال 3 إلى 5 أيام عمل",
    statusPlaced: "تم تقديم الطلب",
    statusProcessing: "قيد التجهيز",
    statusShipped: "تم الشحن",
    statusDelivered: "تم التوصيل",
    statusPending: "بانتظار التحويل البنكي",
    orderItems: "المنتجات المطلوبة",

    // Page: About Us
    aboutTitle: "حول Laptop Parts Hub",
    aboutDesc1: "نحن في Laptop Parts Hub نفخر بكوننا الوجهة الأولى لقطع غيار اللابتوبات الأصلية والمضمونة في المنطقة. تأسس متجرنا لتلبية الاحتياجات المتزايدة لقطع الغيار عالية الجودة التي تضمن إطالة عمر أجهزتكم واستعادة كفاءتها القصوى.",
    aboutDesc2: "فريقنا التقني يقوم بفحص واختبار جميع المنتجات بدقة للتأكد من مطابقتها لأعلى المعايير والمواصفات المصنعية العالمية. نحن ملتزمون بتقديم خدمات شحن سريعة ودعم فني متميز ومستمر بعد البيع.",
    ourValues: "قيمنا ومبادئنا",
    valueQuality: "الجودة العالية والأصالة",
    valueQualityDesc: "نلتزم بتوفير قطع أصلية أو متوافقة ذات كفاءة مصنعية مجربة ومكفولة بضمان حقيقي.",
    valueSupport: "دعم فني متخصص",
    valueSupportDesc: "فريقنا جاهز دائماً لمساعدتك في اختيار القطعة المناسبة والمتوافقة تماماً مع جهازك عبر الواتساب.",
    valueFastShipping: "سرعة في التوصيل",
    valueFastShippingDesc: "نقوم بتغليف قطع الغيار بعناية فائقة وشحنها فوراً لتصلك بأسرع وقت ممكن أينما كنت.",
    statsCustomers: "عميل سعيد",
    statsParts: "قطع غيار متوفرة",
    statsBrands: "ماركة عالمية مدعومة",

    // Page: Contact Us
    contactTitle: "اتصل بنا",
    contactSubtitle: "يسعدنا الإجابة على استفساراتكم ومساعدتكم على مدار الساعة. تواصل معنا بأي طريقة تفضلها.",
    contactFormTitle: "أرسل لنا رسالة مباشرة",
    contactName: "اسمك",
    contactEmail: "بريدك الإلكتروني",
    contactSubject: "موضوع الرسالة",
    contactMessage: "تفاصيل رسالتك أو استفسارك",
    sendBtn: "إرسال الرسالة",
    contactSuccess: "تم إرسال رسالتك بنجاح! سيقوم فريق الدعم الفني بالرد عليك عبر البريد الإلكتروني قريباً.",
    contactDetailsTitle: "موقعنا ومعلومات الاتصال",
    workingHours: "أوقات العمل الرسمي",
    workingHoursVal: "السبت - الخميس: 9:00 صباحاً - 9:00 مساءً",

    // General Toasts
    addedToCart: "تمت إضافة المنتج إلى السلة بنجاح!",
    updatedCart: "تم تحديث كمية المنتج في السلة.",
    removedFromCart: "تم إزالة المنتج من السلة.",
    orderPlacedSuccess: "تم تسجيل طلبك بنجاح! رقم طلبك هو: ",
    invalidForm: "يرجى تعبئة كافة الحقول بشكل صحيح.",
    copiedToClipboard: "تم نسخ رقم الطلب إلى الحافظة."
  },
  en: {
    logoText: "Laptop Parts Hub",
    navHome: "Home",
    navStore: "Shop",
    navTracking: "Track Order",
    navAbout: "About Us",
    navContact: "Contact Us",
    whatsappSupport: "WhatsApp Live Support",
    footerDesc: "Our store specializes in providing genuine and guaranteed laptop spare parts across all categories and global brands to restore your laptops with best pricing.",
    footerLinksTitle: "Quick Links",
    footerCategoriesTitle: "Main Categories",
    footerContactTitle: "Contact Info",
    footerRights: "All rights reserved.",
    contactAddress: "Indian Market, Hodeidah, Yemen",
    catBatteries: "Laptop Batteries",
    catScreens: "Laptop Screens",
    catKeyboards: "Laptop Keyboards",
    catRam: "RAM Memory",
    catSsd: "Fast SSDs",

    // Page: Home
    hero1Title: "Genuine Laptop Spare Parts with Warranty",
    hero1Desc: "We provide the widest selection of batteries, screens, keyboards, and storage for all global brands including Dell, HP, Lenovo.",
    hero2Title: "Double Your Laptop Speed Today!",
    hero2Desc: "Upgrading RAM and SSD gives your old laptop a new life and makes it 10x faster. Browse our exclusive offers today.",
    hero3Title: "High Resolution OLED & IPS Laptop Screens",
    hero3Desc: "Original and compatible replacement screens with vibrant colors and guaranteed, reliable installation.",
    shopNow: "Shop Now",
    discoverMore: "Discover More",
    latestArrivals: "Latest Products",
    bestSellers: "Best Sellers",
    featuredCategories: "Browse by Category",
    specialOffer: "Special Offer",
    specialOfferTitle: "10% Discount on Laptop Chargers & Batteries",
    specialOfferDesc: "Use coupon LPT50 at checkout. Limited time offer valid on original and compatible batteries/chargers.",
    getOffer: "Get Offer",
    whatClientsSay: "Client Reviews",
    supportedBrands: "Supported Brands",

    // Page: Store/Shop
    searchPlaceholder: "Search spare parts...",
    filterTitle: "Filter Products",
    filterCategory: "Category",
    filterBrand: "Brand",
    filterPrice: "Price ($)",
    priceMin: "Min Price",
    priceMax: "Max Price",
    sortBy: "Sort By",
    sortDefault: "Default",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortRating: "Rating: High to Low",
    sortName: "Name: A-Z",
    noProductsFound: "No products matched your filter choices.",
    resetFilters: "Reset Filters",
    compatibility: "Device Compatibility",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    ratings: "reviews",

    // Page: Product Details
    productSku: "SKU Code",
    productBrand: "Manufacturer",
    productCategory: "Category",
    specsTable: "Technical Specifications",
    descriptionTab: "Description",
    compatibilityTab: "Compatible Models",
    backToStore: "Back to Shop",

    // Page: Cart
    cartTitle: "Shopping Cart",
    emptyCart: "Your cart is empty. Start adding laptop parts you need!",
    cartItem: "Item",
    cartPrice: "Price",
    cartQty: "Qty",
    cartTotal: "Total",
    orderSummary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    discount: "Discount",
    total: "Grand Total",
    couponCode: "Coupon Code",
    applyCoupon: "Apply",
    proceedCheckout: "Proceed to Checkout",
    couponSuccess: "Coupon applied successfully!",
    couponInvalid: "Invalid or expired coupon code.",
    couponRemoved: "Coupon removed.",
    freeShipping: "Free Shipping",
    expressShipping: "Express Shipping",

    // Page: Checkout
    checkoutTitle: "Checkout & Payment",
    billingDetails: "Shipping & Delivery Info",
    fullName: "Full Name",
    emailAddress: "Email Address",
    phoneNumber: "Mobile Number",
    fullAddress: "Detailed Address (District, Street, Villa/Apt)",
    city: "City",
    paymentMethod: "Payment Method",
    visaCard: "Visa Card",
    masterCard: "MasterCard",
    paypal: "PayPal Account",
    applePay: "Apple Pay",
    bankTransfer: "Bank Transfer",
    cardNumber: "Card Number",
    expiryDate: "Expiry Date (MM/YY)",
    cvv: "Security Code (CVV)",
    bankTransferInfo: "Please transfer the total amount to our bank account at Al Rajhi Bank: SA93800000123456789012 and send a screenshot of the receipt via WhatsApp with your order number.",
    placeOrder: "Place Order",
    requiredFields: "Please fill out all required fields to ship your order successfully.",

    // Page: Tracking
    trackTitle: "Track Your Shipment",
    trackInputPlaceholder: "Enter your order number (e.g. LPH-4821-99)",
    trackBtn: "Track Now",
    orderNotFound: "Sorry, no order was found with this number. Please check and try again.",
    orderStatus: "Order Status",
    orderDate: "Order Date",
    expectedDelivery: "Expected Delivery",
    days3to5: "Within 3 to 5 business days",
    statusPlaced: "Order Placed",
    statusProcessing: "Processing",
    statusShipped: "Shipped",
    statusDelivered: "Delivered",
    statusPending: "Awaiting Bank Transfer",
    orderItems: "Ordered Items",

    // Page: About Us
    aboutTitle: "About Laptop Parts Hub",
    aboutDesc1: "At Laptop Parts Hub, we pride ourselves on being the premier destination for genuine and guaranteed laptop spare parts in the region. Our store was founded to meet the growing need for high-quality spare parts that extend the life of your devices and restore peak performance.",
    aboutDesc2: "Our technical team carefully inspects and tests all products to ensure they meet the highest global manufacturing specifications. We are committed to fast shipping, safe packaging, and dedicated technical support after sales.",
    ourValues: "Our Values & Principles",
    valueQuality: "Premium Quality & Authenticity",
    valueQualityDesc: "We commit to providing original or high-compatibility parts with manufacturer warranties.",
    valueSupport: "Expert Tech Support",
    valueSupportDesc: "Our team is always ready to assist you in selecting the exact compatible part for your laptop model via WhatsApp.",
    valueFastShipping: "Fast & Safe Delivery",
    valueFastShippingDesc: "We package parts with maximum cushioning and dispatch them immediately to reach you fast.",
    statsCustomers: "Happy Customers",
    statsParts: "Parts Available",
    statsBrands: "Brands Supported",

    // Page: Contact Us
    contactTitle: "Contact Us",
    contactSubtitle: "We are delighted to answer your questions and assist you 24/7. Get in touch with us in any way you prefer.",
    contactFormTitle: "Send a Message",
    contactName: "Your Name",
    contactEmail: "Your Email",
    contactSubject: "Subject",
    contactMessage: "Your Message Details",
    sendBtn: "Send Message",
    contactSuccess: "Your message was sent successfully! Support will reply to your email shortly.",
    contactDetailsTitle: "Our Location & Contact details",
    workingHours: "Official Working Hours",
    workingHoursVal: "Saturday - Thursday: 9:00 AM - 9:00 PM",

    // General Toasts
    addedToCart: "Item added to cart successfully!",
    updatedCart: "Cart item quantity updated.",
    removedFromCart: "Item removed from cart.",
    orderPlacedSuccess: "Order placed successfully! Your order number is: ",
    invalidForm: "Please fill in all form details correctly.",
    copiedToClipboard: "Order number copied to clipboard."
  }
};

// Global App Initialization
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Setup Theme and Language on startup
  applyTheme(state.theme);
  applyLanguage(state.lang);
  updateCartCount();

  // Set Current Year in Footer
  document.getElementById("current-year").textContent = new Date().getFullYear();

  // Add Event Listeners
  setupEventListeners();

  // Load Routing
  window.addEventListener("hashchange", handleRouting);
  // Initial page load routing
  handleRouting();

  // Header background control on scroll
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function setupEventListeners() {
  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const newTheme = state.theme === "light" ? "dark" : "light";
    state.theme = newTheme;
    localStorage.setItem("lph_theme", newTheme);
    applyTheme(newTheme);
  });

  // Language Toggle
  const langToggle = document.getElementById("lang-toggle");
  langToggle.addEventListener("click", () => {
    const newLang = state.lang === "ar" ? "en" : "ar";
    state.lang = newLang;
    localStorage.setItem("lph_lang", newLang);
    applyLanguage(newLang);
    // Reload active page to translate dynamic listings
    renderPage(state.activePage);
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.className = "fa-solid fa-xmark";
    } else {
      icon.className = "fa-solid fa-bars";
    }
  });

  // Close mobile nav when clicking nav links
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.querySelector("i").className = "fa-solid fa-bars";
    });
  });
}

// Applying UI Theme
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const themeIcon = document.getElementById("theme-icon");
  if (theme === "dark") {
    themeIcon.className = "fa-solid fa-sun";
  } else {
    themeIcon.className = "fa-solid fa-moon";
  }
}

// Applying UI Language (RTL/LTR)
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.setAttribute("lang", lang);
  if (lang === "ar") {
    document.documentElement.setAttribute("dir", "rtl");
    document.getElementById("lang-toggle").textContent = "EN";
  } else {
    document.documentElement.setAttribute("dir", "ltr");
    document.getElementById("lang-toggle").textContent = "AR";
  }
  
  // Translate static labels in the base layout
  translatePage();
}

function translatePage() {
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang][key]) {
      el.textContent = TRANSLATIONS[state.lang][key];
    }
  });
}

// SPA Router
function handleRouting() {
  const hash = window.location.hash || "#home";
  
  // Parse route parameters e.g., #store?category=batteries or #product/dell-battery-42wh
  let route = hash;
  let params = {};
  
  if (hash.includes("?")) {
    const parts = hash.split("?");
    route = parts[0];
    const query = parts[1];
    query.split("&").forEach(param => {
      const qParts = param.split("=");
      params[qParts[0]] = decodeURIComponent(qParts[1]);
    });
  } else if (hash.includes("/")) {
    const parts = hash.split("/");
    route = parts[0];
    params["id"] = parts[1];
  }

  // Update navigation link visual state
  const cleanRouteName = route.replace("#", "");
  state.activePage = cleanRouteName;

  // Highlight active link in header
  const navLinks = document.querySelectorAll("#nav-links a");
  navLinks.forEach(link => {
    if (link.getAttribute("href") === route) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Render view
  renderPage(cleanRouteName, params);
  
  // Scroll to top
  window.scrollTo(0, 0);
}

function renderPage(page, params = {}) {
  const appView = document.getElementById("app-view");
  appView.innerHTML = ""; // Clear current view

  switch (page) {
    case "home":
      renderHomeView(appView);
      break;
    case "store":
      renderStoreView(appView, params);
      break;
    case "product":
      renderProductDetailView(appView, params);
      break;
    case "cart":
      renderCartView(appView);
      break;
    case "checkout":
      renderCheckoutView(appView);
      break;
    case "tracking":
      renderTrackingView(appView, params);
      break;
    case "about":
      renderAboutView(appView);
      break;
    case "contact":
      renderContactView(appView);
      break;
    default:
      renderHomeView(appView);
      break;
  }
  
  // Rerun static translations on newly created elements
  translatePage();
}

// Render Pages / Sub-views
function renderHomeView(container) {
  container.innerHTML = `
    <!-- Hero Slider -->
    <section class="hero-slider" id="hero-slider">
      <!-- Slide 1 -->
      <div class="slide active">
        <img class="slide-bg" src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1600&auto=format&fit=crop" alt="Dell parts">
        <div class="container">
          <div class="slide-content">
            <span class="slide-tag" data-i18n="logoText">Laptop Parts Hub</span>
            <h1 class="slide-title" data-i18n="hero1Title">قطع غيار لابتوب أصلية بضمان حقيقي</h1>
            <p class="slide-desc" data-i18n="hero1Desc">نوفر أوسع تشكيلة من البطاريات، الشاشات، الكيبوردات، وأقراص التخزين لجميع الماركات العالمية.</p>
            <div class="hero-buttons">
              <a href="#store" class="btn btn-primary" data-i18n="shopNow">تسوق الآن</a>
              <a href="#about" class="btn btn-secondary" data-i18n="discoverMore">اكتشف المزيد</a>
            </div>
          </div>
        </div>
      </div>
      <!-- Slide 2 -->
      <div class="slide">
        <img class="slide-bg" src="https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=1600&auto=format&fit=crop" alt="RAM SSD">
        <div class="container">
          <div class="slide-content">
            <span class="slide-tag" data-i18n="catRam">ذاكرة عشوائية (رام)</span>
            <h1 class="slide-title" data-i18n="hero2Title">ضاعف سرعة جهازك الآن!</h1>
            <p class="slide-desc" data-i18n="hero2Desc">ترقية الرام وأقراص SSD تمنح اللابتوب القديم حياة جديدة وأداء أسرع 10 مرات.</p>
            <div class="hero-buttons">
              <a href="#store?category=ssd" class="btn btn-primary" data-i18n="shopNow">تسوق الآن</a>
            </div>
          </div>
        </div>
      </div>
      <!-- Slide 3 -->
      <div class="slide">
        <img class="slide-bg" src="https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=1600&auto=format&fit=crop" alt="Screens">
        <div class="container">
          <div class="slide-content">
            <span class="slide-tag" data-i18n="catScreens">شاشات لابتوب</span>
            <h1 class="slide-title" data-i18n="hero3Title">شاشات لابتوب عالية الدقة OLED & IPS</h1>
            <p class="slide-desc" data-i18n="hero3Desc">شاشات بديلة أصلية ومتوافقة بألوان زاهية وتركيب مضمون وموثوق.</p>
            <div class="hero-buttons">
              <a href="#store?category=screens" class="btn btn-primary" data-i18n="shopNow">تسوق الآن</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <button class="slider-arrow slider-prev" id="slider-prev"><i class="fa-solid fa-chevron-left"></i></button>
      <button class="slider-arrow slider-next" id="slider-next"><i class="fa-solid fa-chevron-right"></i></button>
      <div class="slider-controls" id="slider-dots"></div>
    </section>

    <!-- Categories Section -->
    <section class="section container">
      <h2 class="section-title" data-i18n="featuredCategories">تصفح حسب الفئة</h2>
      <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
      <div class="categories-grid" id="categories-container"></div>
    </section>

    <!-- Special Promo banner -->
    <section class="container" style="margin-bottom: 80px;">
      <div class="offer-banner">
        <div class="offer-banner-content">
          <span class="offer-tag" data-i18n="specialOffer">عروض خاصة</span>
          <h2 class="offer-title" data-i18n="specialOfferTitle">خصم 10% على جميع شواحن وبطاريات اللابتوب</h2>
          <p class="offer-desc" data-i18n="specialOfferDesc">استخدم الكوبون المخصص LPT50 عند الدفع. العرض ساري لفترة محدودة.</p>
          <a href="#store?category=batteries" class="btn btn-primary" data-i18n="getOffer">احصل على العرض</a>
        </div>
        <div class="offer-bg-decoration"></div>
      </div>
    </section>

    <!-- Products grid (Latest & Best Sellers) -->
    <section class="section container" style="background: var(--bg-secondary); border-radius: var(--border-radius-lg); padding: 40px; border: 1px solid var(--border-color); margin-bottom: 80px;">
      <h2 class="section-title" data-i18n="latestArrivals">أحدث المنتجات</h2>
      <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
      <div class="products-grid" id="latest-products-container"></div>
    </section>

    <section class="section container">
      <h2 class="section-title" data-i18n="bestSellers">الأكثر مبيعاً</h2>
      <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
      <div class="products-grid" id="best-products-container"></div>
    </section>

    <!-- Customer Reviews -->
    <section class="section container" style="background: var(--bg-secondary); border-radius: var(--border-radius-lg); padding: 40px; border: 1px solid var(--border-color); margin-bottom: 80px;">
      <h2 class="section-title" data-i18n="whatClientsSay">آراء عملائنا</h2>
      <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
      <div class="reviews-grid" id="reviews-container"></div>
    </section>

    <!-- Supported Brands -->
    <section class="section container">
      <h2 class="section-title" data-i18n="supportedBrands">الماركات المدعومة</h2>
      <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
      <div class="brands-wrapper">
        <div class="brands-track" id="brands-container"></div>
      </div>
    </section>
  `;

  // Initialize Home page data loading
  renderHomeData();
  initHomeSlider();
}

function renderHomeData() {
  const catContainer = document.getElementById("categories-container");
  const latestContainer = document.getElementById("latest-products-container");
  const bestContainer = document.getElementById("best-products-container");
  const reviewContainer = document.getElementById("reviews-container");
  const brandsContainer = document.getElementById("brands-container");

  // Load Categories
  window.LAPTOP_DATA.CATEGORIES.forEach(cat => {
    const catCard = document.createElement("a");
    catCard.href = `#store?category=${cat.id}`;
    catCard.className = "category-card";
    
    // Simple dynamic count of products in this category
    const count = window.LAPTOP_DATA.PRODUCTS.filter(p => p.category === cat.id).length;
    
    catCard.innerHTML = `
      <div class="category-icon-wrapper">
        <img class="category-icon-img" src="${cat.image}" alt="${cat.name_en}" />
      </div>
      <h3 class="category-title">${state.lang === "ar" ? cat.name_ar : cat.name_en}</h3>
      <span class="category-count">${count} ${state.lang === "ar" ? "قطع" : "parts"}</span>
    `;
    catContainer.appendChild(catCard);
  });

  // Load latest arrivals (sorted by created_at desc, limit 4)
  const latestProducts = [...window.LAPTOP_DATA.PRODUCTS]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 4);
  
  latestProducts.forEach(prod => {
    latestContainer.appendChild(createProductCard(prod));
  });

  // Load best sellers (sorted by rating desc, limit 4)
  const bestProducts = [...window.LAPTOP_DATA.PRODUCTS]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  bestProducts.forEach(prod => {
    bestContainer.appendChild(createProductCard(prod));
  });

  // Load reviews
  window.LAPTOP_DATA.REVIEWS.forEach(rev => {
    const revCard = document.createElement("div");
    revCard.className = "review-card";
    
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += `<i class="${i <= rev.rating ? "fa-solid" : "fa-regular"} fa-star"></i>`;
    }
    
    revCard.innerHTML = `
      <div class="review-rating">${stars}</div>
      <p class="review-text">"${state.lang === "ar" ? rev.comment_ar : rev.comment_en}"</p>
      <div class="review-author">
        <div class="author-avatar">${rev.name_en.charAt(0)}</div>
        <div>
          <h4 class="author-name">${state.lang === "ar" ? rev.name_ar : rev.name_en}</h4>
          <span class="author-date">${rev.date}</span>
        </div>
      </div>
    `;
    reviewContainer.appendChild(revCard);
  });

  // Load Brand logos
  window.LAPTOP_DATA.BRANDS.forEach(brand => {
    const brandItem = document.createElement("a");
    brandItem.href = `#store?brand=${brand.id}`;
    brandItem.className = "brand-logo-item";
    brandItem.textContent = brand.name;
    brandsContainer.appendChild(brandItem);
  });
}

function initHomeSlider() {
  const slides = document.querySelectorAll(".slide");
  const dotsContainer = document.getElementById("slider-dots");
  const nextBtn = document.getElementById("slider-next");
  const prevBtn = document.getElementById("slider-prev");
  let currentSlide = 0;
  let slideInterval = null;

  // Create dot indicators
  slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = `slider-dot ${index === 0 ? "active" : ""}`;
    dot.dataset.index = index;
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".slider-dot");

  function goToSlide(n) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // Auto scroll
  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  nextBtn.addEventListener("click", () => {
    nextSlide();
    stopSlideShow();
    startSlideShow();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    stopSlideShow();
    startSlideShow();
  });

  dots.forEach(dot => {
    dot.addEventListener("click", (e) => {
      goToSlide(parseInt(e.target.dataset.index));
      stopSlideShow();
      startSlideShow();
    });
  });

  startSlideShow();
}

function createProductCard(prod) {
  const card = document.createElement("div");
  card.className = `product-card ${prod.stock === 0 ? "out-of-stock" : ""}`;
  
  // Stock text localization
  const stockText = prod.stock > 0 
    ? `<span class="product-stock in"><i class="fa-solid fa-circle"></i> ${state.lang === "ar" ? "متوفر" : "In Stock"} (${prod.stock})</span>`
    : `<span class="product-stock out"><i class="fa-solid fa-circle"></i> ${state.lang === "ar" ? "نفذ" : "Out of Stock"}</span>`;

  const btnDisabled = prod.stock === 0 ? "disabled" : "";
  const name = state.lang === "ar" ? prod.name_ar : prod.name_en;

  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<i class="${i <= Math.floor(prod.rating) ? "fa-solid" : "fa-regular"} fa-star"></i>`;
  }

  // Display badge
  const discountBadge = prod.price > 100 
    ? `<span class="product-badge" style="background: var(--success);">${state.lang === "ar" ? "شحن مجاني" : "Free Ship"}</span>`
    : `<span class="product-badge">${state.lang === "ar" ? "أصلي" : "Original"}</span>`;

  card.innerHTML = `
    ${discountBadge}
    <div class="product-image-container">
      <img class="product-image" src="${prod.images[0]}" alt="${name}" loading="lazy">
      <div class="product-actions-overlay">
        <a href="#product/${prod.id}" class="overlay-btn" title="View details"><i class="fa-solid fa-eye"></i></a>
        <button class="overlay-btn add-to-cart-quick" data-id="${prod.id}" ${btnDisabled} title="Add to cart"><i class="fa-solid fa-cart-shopping"></i></button>
      </div>
    </div>
    <div class="product-info">
      <span class="product-brand">${prod.brand}</span>
      <h3 class="product-name"><a href="#product/${prod.id}">${name}</a></h3>
      <div class="product-meta">
        <div class="product-rating">
          ${stars}
          <span>(${prod.rating})</span>
        </div>
        ${stockText}
      </div>
      <div class="product-footer">
        <span class="product-price">$${prod.price}</span>
        <button class="btn btn-primary add-cart-btn add-to-cart-quick" data-id="${prod.id}" ${btnDisabled}>
          <i class="fa-solid fa-cart-shopping"></i>
          <span data-i18n="addToCart">إضافة للسلة</span>
        </button>
      </div>
    </div>
  `;

  // Bind event to quick add
  card.querySelectorAll(".add-to-cart-quick").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      addToCart(prod.id, 1);
    });
  });

  return card;
}

// Render Shop/Store View
function renderStoreView(container, params) {
  // Sync state filters with parameters if any
  if (params.category) {
    state.filters.categories = [params.category];
  } else if (!window.location.hash.includes("category")) {
    state.filters.categories = [];
  }
  
  if (params.brand) {
    state.filters.brands = [params.brand];
  } else if (!window.location.hash.includes("brand")) {
    state.filters.brands = [];
  }

  container.innerHTML = `
    <div class="container store-container">
      <!-- Sidebar Filters -->
      <aside class="sidebar-filters">
        <h2 class="filter-title-sub" data-i18n="filterTitle">تصفية المنتجات</h2>
        
        <!-- Search -->
        <div class="filter-section">
          <div class="search-filter-box">
            <input type="text" id="store-search-input" value="${state.filters.search}" placeholder="ابحث..." data-i18n-attr="placeholder:searchPlaceholder">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>

        <!-- Categories -->
        <div class="filter-section">
          <h3 class="filter-title-sub" data-i18n="filterCategory">الفئة</h3>
          <ul class="filter-list" id="filter-categories-list"></ul>
        </div>

        <!-- Brands -->
        <div class="filter-section">
          <h3 class="filter-title-sub" data-i18n="filterBrand">الماركة</h3>
          <ul class="filter-list" id="filter-brands-list"></ul>
        </div>

        <!-- Price Range -->
        <div class="filter-section">
          <h3 class="filter-title-sub" data-i18n="filterPrice">السعر ($)</h3>
          <div class="price-range-inputs">
            <div class="form-group">
              <label data-i18n="priceMin">الحد الأدنى</label>
              <input type="number" id="price-min" value="${state.filters.priceMin}" class="price-input" min="0" max="300">
            </div>
            <div class="form-group">
              <label data-i18n="priceMax">الحد الأقصى</label>
              <input type="number" id="price-max" value="${state.filters.priceMax}" class="price-input" min="0" max="300">
            </div>
          </div>
        </div>

        <button class="btn btn-primary" id="btn-reset-filters" style="width: 100%;" data-i18n="resetFilters">إعادة ضبط التصفية</button>
      </aside>

      <!-- Products Panel -->
      <div>
        <div class="store-header-actions">
          <span id="products-count-label" style="font-weight: 700; color: var(--text-secondary);"></span>
          <div style="display: flex; align-items: center; gap: 10px;">
            <label for="sort-select" style="font-size: 0.9rem; font-weight: 600;" data-i18n="sortBy">ترتيب حسب</label>
            <select class="sort-select" id="sort-select">
              <option value="default" data-i18n="sortDefault">الافتراضي</option>
              <option value="price-asc" data-i18n="sortPriceAsc">السعر: من الأقل للأعلى</option>
              <option value="price-desc" data-i18n="sortPriceDesc">السعر: من الأعلى للأقل</option>
              <option value="rating" data-i18n="sortRating">التقييم: الأعلى أولاً</option>
              <option value="name" data-i18n="sortName">الاسم أبجدياً</option>
            </select>
          </div>
        </div>

        <div class="products-grid" id="store-products-grid"></div>
        <div class="hidden" id="store-no-products" style="text-align: center; padding: 80px 20px;">
          <i class="fa-solid fa-box-open" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 20px;"></i>
          <h3 data-i18n="noProductsFound">لم يتم العثور على منتجات مطابقة لخيارات التصفية الخاصة بك.</h3>
        </div>
      </div>
    </div>
  `;

  // Bind translation placeholders
  const searchEl = document.getElementById("store-search-input");
  if (searchEl) {
    searchEl.placeholder = TRANSLATIONS[state.lang].searchPlaceholder;
  }

  renderStoreSidebarLists();
  applyStoreFiltersAndSort();
  setupStoreFilterListeners();
}

function renderStoreSidebarLists() {
  const catList = document.getElementById("filter-categories-list");
  const brandList = document.getElementById("filter-brands-list");

  // Render categories in sidebar
  window.LAPTOP_DATA.CATEGORIES.forEach(cat => {
    const isChecked = state.filters.categories.includes(cat.id) ? "checked" : "";
    const item = document.createElement("li");
    item.innerHTML = `
      <label class="filter-item">
        <input type="checkbox" class="cat-filter-checkbox" value="${cat.id}" ${isChecked}>
        <span>${state.lang === "ar" ? cat.name_ar : cat.name_en}</span>
      </label>
    `;
    catList.appendChild(item);
  });

  // Render brands in sidebar
  window.LAPTOP_DATA.BRANDS.forEach(brand => {
    const isChecked = state.filters.brands.includes(brand.id) ? "checked" : "";
    const item = document.createElement("li");
    item.innerHTML = `
      <label class="filter-item">
        <input type="checkbox" class="brand-filter-checkbox" value="${brand.id}" ${isChecked}>
        <span>${brand.name}</span>
      </label>
    `;
    brandList.appendChild(item);
  });
}

function setupStoreFilterListeners() {
  // Search keyup
  const searchInput = document.getElementById("store-search-input");
  searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    applyStoreFiltersAndSort();
  });

  // Category checkboxes
  document.querySelectorAll(".cat-filter-checkbox").forEach(box => {
    box.addEventListener("change", () => {
      state.filters.categories = Array.from(document.querySelectorAll(".cat-filter-checkbox:checked"))
        .map(b => b.value);
      applyStoreFiltersAndSort();
    });
  });

  // Brand checkboxes
  document.querySelectorAll(".brand-filter-checkbox").forEach(box => {
    box.addEventListener("change", () => {
      state.filters.brands = Array.from(document.querySelectorAll(".brand-filter-checkbox:checked"))
        .map(b => b.value);
      applyStoreFiltersAndSort();
    });
  });

  // Price Range
  const priceMin = document.getElementById("price-min");
  const priceMax = document.getElementById("price-max");

  priceMin.addEventListener("change", (e) => {
    state.filters.priceMin = parseFloat(e.target.value) || 0;
    applyStoreFiltersAndSort();
  });

  priceMax.addEventListener("change", (e) => {
    state.filters.priceMax = parseFloat(e.target.value) || 300;
    applyStoreFiltersAndSort();
  });

  // Reset Filters
  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    state.filters.search = "";
    state.filters.categories = [];
    state.filters.brands = [];
    state.filters.priceMin = 0;
    state.filters.priceMax = 300;
    state.filters.sortBy = "default";

    // Update UI elements
    searchInput.value = "";
    document.querySelectorAll(".cat-filter-checkbox, .brand-filter-checkbox").forEach(b => b.checked = false);
    priceMin.value = 0;
    priceMax.value = 300;
    document.getElementById("sort-select").value = "default";

    applyStoreFiltersAndSort();
  });

  // Sorting
  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.filters.sortBy = e.target.value;
    applyStoreFiltersAndSort();
  });
}

function applyStoreFiltersAndSort() {
  const storeGrid = document.getElementById("store-products-grid");
  const noProducts = document.getElementById("store-no-products");
  const countLabel = document.getElementById("products-count-label");
  
  storeGrid.innerHTML = ""; // Clear grid

  // Filter products
  let filtered = window.LAPTOP_DATA.PRODUCTS.filter(prod => {
    // 1. Search Query (Arabic & English check)
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      const matchNameAr = prod.name_ar.toLowerCase().includes(q);
      const matchNameEn = prod.name_en.toLowerCase().includes(q);
      const matchSku = prod.sku.toLowerCase().includes(q);
      const matchDescAr = prod.description_ar.toLowerCase().includes(q);
      const matchDescEn = prod.description_en.toLowerCase().includes(q);

      if (!matchNameAr && !matchNameEn && !matchSku && !matchDescAr && !matchDescEn) {
        return false;
      }
    }

    // 2. Category Filter
    if (state.filters.categories.length > 0 && !state.filters.categories.includes(prod.category)) {
      return false;
    }

    // 3. Brand Filter
    if (state.filters.brands.length > 0 && !state.filters.brands.includes(prod.brand)) {
      return false;
    }

    // 4. Price Filter
    if (prod.price < state.filters.priceMin || prod.price > state.filters.priceMax) {
      return false;
    }

    return true;
  });

  // Sort products
  if (state.filters.sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.filters.sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.filters.sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (state.filters.sortBy === "name") {
    filtered.sort((a, b) => {
      const nameA = state.lang === "ar" ? a.name_ar : a.name_en;
      const nameB = state.lang === "ar" ? b.name_ar : b.name_en;
      return nameA.localeCompare(nameB);
    });
  }

  // Count text
  countLabel.textContent = state.lang === "ar" 
    ? `تم العثور على ${filtered.length} منتج` 
    : `Found ${filtered.length} products`;

  if (filtered.length === 0) {
    noProducts.classList.remove("hidden");
    storeGrid.classList.add("hidden");
  } else {
    noProducts.classList.add("hidden");
    storeGrid.classList.remove("hidden");
    filtered.forEach(prod => {
      storeGrid.appendChild(createProductCard(prod));
    });
  }
}

// Render Product Details View
function renderProductDetailView(container, params) {
  const prodId = params.id;
  const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === prodId);

  if (!prod) {
    container.innerHTML = `
      <div class="container section" style="text-align: center;">
        <i class="fa-solid fa-triangle-exclamation" style="font-size: 3rem; color: var(--danger); margin-bottom: 20px;"></i>
        <h2>Product not found.</h2>
        <a href="#store" class="btn btn-primary" style="margin-top: 20px;">Return to Shop</a>
      </div>
    `;
    return;
  }

  const name = state.lang === "ar" ? prod.name_ar : prod.name_en;
  const desc = state.lang === "ar" ? prod.description_ar : prod.description_en;
  const compat = state.lang === "ar" ? prod.compatibility_ar : prod.compatibility_en;
  const inStock = prod.stock > 0;
  
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    stars += `<i class="${i <= Math.floor(prod.rating) ? "fa-solid" : "fa-regular"} fa-star"></i>`;
  }

  container.innerHTML = `
    <div class="container">
      <div style="margin-top: 40px; margin-bottom: 20px;">
        <a href="#store" class="btn btn-secondary" style="color: var(--text-primary); border-color: var(--border-color); background: var(--bg-secondary);">
          <i class="fa-solid fa-arrow-left"></i> <span data-i18n="backToStore">العودة للمتجر</span>
        </a>
      </div>

      <div class="product-details-container">
        <!-- Photo Gallery -->
        <div class="product-gallery">
          <div class="main-image-view">
            <img id="product-detail-main-img" src="${prod.images[0]}" alt="${name}">
          </div>
          <div class="gallery-thumbnails" id="product-detail-thumbs"></div>
        </div>

        <!-- Meta info & Buy options -->
        <div class="product-meta-details">
          <span class="detail-brand">${prod.brand}</span>
          <h1 class="detail-title">${name}</h1>
          
          <div class="detail-price-rating">
            <span class="detail-price">$${prod.price}</span>
            <div class="product-rating" style="font-size: 1.1rem;">
              ${stars}
              <span style="font-size: 0.95rem;">(${prod.rating})</span>
            </div>
          </div>

          <p class="detail-desc">${desc}</p>

          <div class="detail-spec-list">
            <div class="spec-item">
              <span class="spec-label" data-i18n="productSku">رمز المنتج (SKU)</span>
              <span class="spec-val">${prod.sku}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label" data-i18n="productBrand">الشركة المصنعة</span>
              <span class="spec-val">${prod.brand}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label" data-i18n="productCategory">الفئة الرئيسية</span>
              <span class="spec-val">${prod.category}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label" data-i18n="orderStatus">حالة المخزون</span>
              <span class="spec-val" style="font-weight: 700; color: ${inStock ? 'var(--success)' : 'var(--danger)'};">
                ${inStock ? (state.lang === 'ar' ? 'متوفر - جاهز للشحن' : 'In Stock - Ready to Ship') : (state.lang === 'ar' ? 'نفذت الكمية' : 'Out of Stock')}
              </span>
            </div>
          </div>

          <!-- Quantity and action buttons -->
          ${inStock ? `
            <div class="purchase-actions">
              <div class="qty-stepper">
                <button id="detail-qty-dec">-</button>
                <input type="number" id="detail-qty-val" value="1" min="1" max="${prod.stock}" readOnly>
                <button id="detail-qty-inc">+</button>
              </div>
              <button class="btn btn-primary detail-cart-btn" id="detail-add-cart-btn">
                <i class="fa-solid fa-cart-shopping"></i> <span data-i18n="addToCart">إضافة للسلة</span>
              </button>
              <button class="btn detail-buy-btn" id="detail-buy-now-btn">
                <i class="fa-solid fa-bag-shopping"></i> <span data-i18n="buyNow">شراء مباشر</span>
              </button>
            </div>
          ` : `
            <button class="btn btn-secondary" disabled style="width: 100%; height: 50px;" data-i18n="outOfStock">غير متوفر</button>
          `}
        </div>
      </div>

      <!-- Tech specs and compatibility table tabs -->
      <section class="section" style="padding-top: 0;">
        <div style="border-bottom: 1px solid var(--border-color); display: flex; gap: 24px; margin-bottom: 30px;">
          <h3 style="border-bottom: 3px solid var(--accent-primary); padding-bottom: 12px; color: var(--text-primary);" data-i18n="compatibilityTab">الأجهزة المتوافقة</h3>
        </div>
        <div style="background: var(--bg-secondary); padding: 30px; border-radius: var(--border-radius-md); border: 1px solid var(--border-color);">
          <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-primary);"><i class="fa-solid fa-circle-check" style="color: var(--success); margin-inline-end: 10px;"></i> ${compat}</p>
        </div>
      </section>
    </div>
  `;

  // Render Thumbnails
  const thumbsContainer = document.getElementById("product-detail-thumbs");
  prod.images.forEach((imgUrl, idx) => {
    const thumb = document.createElement("div");
    thumb.className = `thumbnail-item ${idx === 0 ? "active" : ""}`;
    thumb.innerHTML = `<img src="${imgUrl}" alt="${name} thumb ${idx}">`;
    
    // Bind thumbnail toggle action
    thumb.addEventListener("click", () => {
      document.querySelectorAll(".thumbnail-item").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      document.getElementById("product-detail-main-img").src = imgUrl;
    });
    
    thumbsContainer.appendChild(thumb);
  });

  // Setup quantity stepper event listeners
  if (inStock) {
    const decBtn = document.getElementById("detail-qty-dec");
    const incBtn = document.getElementById("detail-qty-inc");
    const qtyInput = document.getElementById("detail-qty-val");

    decBtn.addEventListener("click", () => {
      let val = parseInt(qtyInput.value);
      if (val > 1) {
        qtyInput.value = val - 1;
      }
    });

    incBtn.addEventListener("click", () => {
      let val = parseInt(qtyInput.value);
      if (val < prod.stock) {
        qtyInput.value = val + 1;
      }
    });

    // Add to cart button
    document.getElementById("detail-add-cart-btn").addEventListener("click", () => {
      const qty = parseInt(qtyInput.value);
      addToCart(prod.id, qty);
    });

    // Buy now button (Direct buy)
    document.getElementById("detail-buy-now-btn").addEventListener("click", () => {
      const qty = parseInt(qtyInput.value);
      addToCart(prod.id, qty, false); // Add to cart quietly
      window.location.hash = "#checkout"; // Redirect to checkout
    });
  }
}

// Render Cart View
function renderCartView(container) {
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="container section" style="text-align: center; margin-top: 60px;">
        <i class="fa-solid fa-bag-shopping" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 24px;"></i>
        <h2 data-i18n="cartTitle">سلة المشتريات</h2>
        <p style="color: var(--text-secondary); margin-bottom: 30px;" data-i18n="emptyCart">سلة المشتريات فارغة حالياً. ابدأ بإضافة قطع الغيار التي تحتاجها!</p>
        <a href="#store" class="btn btn-primary" data-i18n="shopNow">تسوق الآن</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="container cart-wrapper">
      <!-- Items panel -->
      <div class="cart-items-panel">
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 24px;" data-i18n="cartTitle">سلة المشتريات</h2>
        
        <div class="cart-table-header">
          <span data-i18n="cartItem">المنتج</span>
          <span data-i18n="cartPrice">السعر</span>
          <span data-i18n="cartQty">الكمية</span>
          <span data-i18n="cartTotal">المجموع</span>
          <span></span>
        </div>

        <div id="cart-items-rows-container"></div>
      </div>

      <!-- Summary Panel -->
      <div class="cart-summary-panel">
        <h3 class="summary-title" data-i18n="orderSummary">ملخص الطلب</h3>
        
        <div class="summary-row">
          <span data-i18n="subtotal">المجموع الفرعي</span>
          <span id="cart-subtotal">$0</span>
        </div>

        <div class="summary-row">
          <span data-i18n="shipping">تكلفة الشحن</span>
          <span id="cart-shipping">$0</span>
        </div>

        <div class="summary-row hidden" id="discount-row" style="color: var(--success); font-weight: 700;">
          <span data-i18n="discount">الخصم</span>
          <span id="cart-discount">-$0</span>
        </div>

        <div class="summary-row total">
          <span data-i18n="total">إجمالي الطلب</span>
          <span id="cart-total">$0</span>
        </div>

        <!-- Coupon input code box -->
        <div class="coupon-section">
          <span style="font-weight: 700; font-size: 0.95rem;" data-i18n="couponCode">كوبون الخصم</span>
          <div class="coupon-form">
            <input type="text" id="coupon-input" placeholder="LPT50" class="coupon-input" value="${state.coupon ? state.coupon.code : ''}">
            <button class="btn btn-primary coupon-btn" id="coupon-btn">${state.coupon ? 'إزالة' : 'تطبيق'}</button>
          </div>
          <div id="coupon-message" class="coupon-message"></div>
        </div>

        <a href="#checkout" class="btn btn-primary checkout-btn" data-i18n="proceedCheckout">الذهاب للدفع</a>
      </div>
    </div>
  `;

  renderCartItems();
  updateCartCalculations();

  // Coupon form actions
  const couponBtn = document.getElementById("coupon-btn");
  const couponInput = document.getElementById("coupon-input");
  const couponMsg = document.getElementById("coupon-message");

  couponBtn.addEventListener("click", () => {
    if (state.coupon) {
      // Remove Coupon
      state.coupon = null;
      couponInput.value = "";
      couponBtn.textContent = state.lang === "ar" ? "تطبيق" : "Apply";
      couponMsg.textContent = state.lang === "ar" ? "تم إزالة الكوبون." : "Coupon removed.";
      couponMsg.style.color = "var(--text-secondary)";
      updateCartCalculations();
    } else {
      // Apply Coupon
      const val = couponInput.value.trim().toUpperCase();
      if (!val) return;
      const found = window.LAPTOP_DATA.COUPONS.find(c => c.code === val);
      if (found) {
        state.coupon = found;
        couponBtn.textContent = state.lang === "ar" ? "إزالة" : "Remove";
        couponMsg.textContent = TRANSLATIONS[state.lang].couponSuccess;
        couponMsg.style.color = "var(--success)";
        updateCartCalculations();
      } else {
        couponMsg.textContent = TRANSLATIONS[state.lang].couponInvalid;
        couponMsg.style.color = "var(--danger)";
      }
    }
  });
}

function renderCartItems() {
  const rowsContainer = document.getElementById("cart-items-rows-container");
  rowsContainer.innerHTML = ""; // Clear

  state.cart.forEach(item => {
    const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
    if (!prod) return;

    const name = state.lang === "ar" ? prod.name_ar : prod.name_en;
    const itemRow = document.createElement("div");
    itemRow.className = "cart-item-row";

    itemRow.innerHTML = `
      <div class="cart-item-info">
        <img class="cart-item-img" src="${prod.images[0]}" alt="${name}">
        <div>
          <h4 class="cart-item-title"><a href="#product/${prod.id}">${name}</a></h4>
          <span class="cart-item-sku">${prod.sku}</span>
        </div>
      </div>
      <div style="font-weight: 700;">$${prod.price}</div>
      <div>
        <div class="qty-stepper" style="height: 38px;">
          <button class="cart-qty-dec" data-id="${prod.id}">-</button>
          <input type="number" value="${item.quantity}" readOnly>
          <button class="cart-qty-inc" data-id="${prod.id}">+</button>
        </div>
      </div>
      <div style="font-weight: 800; color: var(--text-primary); font-size: 1.1rem;">$${prod.price * item.quantity}</div>
      <button class="cart-item-remove-btn" data-id="${prod.id}" title="Remove item"><i class="fa-solid fa-trash-can cart-item-remove"></i></button>
    `;

    // Hook events inside the row
    itemRow.querySelector(".cart-qty-dec").addEventListener("click", () => {
      updateCartItemQuantity(prod.id, item.quantity - 1);
    });

    itemRow.querySelector(".cart-qty-inc").addEventListener("click", () => {
      updateCartItemQuantity(prod.id, item.quantity + 1);
    });

    itemRow.querySelector(".cart-item-remove-btn").addEventListener("click", () => {
      removeFromCart(prod.id);
    });

    rowsContainer.appendChild(itemRow);
  });
}

function updateCartCalculations() {
  let subtotal = 0;
  state.cart.forEach(item => {
    const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
    if (prod) {
      subtotal += prod.price * item.quantity;
    }
  });

  // Calculate Shipping (Free shipping for orders over $100, otherwise $10 flat rate)
  const shipping = subtotal >= 100 ? 0 : 10;
  
  // Calculate Coupon discount
  let discount = 0;
  const discountRow = document.getElementById("discount-row");
  if (state.coupon) {
    if (state.coupon.type === "percent") {
      discount = Math.round(subtotal * (state.coupon.discount / 100));
    } else {
      discount = state.coupon.discount;
    }
    
    // Cap discount
    if (discount > subtotal) discount = subtotal;

    discountRow.classList.remove("hidden");
    document.getElementById("cart-discount").textContent = `-$${discount}`;
  } else {
    discountRow.classList.add("hidden");
  }

  const grandTotal = subtotal + shipping - discount;

  document.getElementById("cart-subtotal").textContent = `$${subtotal}`;
  document.getElementById("cart-shipping").textContent = shipping === 0 
    ? (state.lang === "ar" ? "شحن مجاني" : "Free Shipping") 
    : `$${shipping}`;
  document.getElementById("cart-total").textContent = `$${grandTotal}`;
}

// Render Checkout View
function renderCheckoutView(container) {
  if (state.cart.length === 0) {
    window.location.hash = "#cart";
    return;
  }

  // Calculate totals
  let subtotal = 0;
  state.cart.forEach(item => {
    const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
    if (prod) subtotal += prod.price * item.quantity;
  });
  const shipping = subtotal >= 100 ? 0 : 10;
  let discount = 0;
  if (state.coupon) {
    if (state.coupon.type === "percent") {
      discount = Math.round(subtotal * (state.coupon.discount / 100));
    } else {
      discount = state.coupon.discount;
    }
    if (discount > subtotal) discount = subtotal;
  }
  const total = subtotal + shipping - discount;

  container.innerHTML = `
    <div class="container checkout-wrapper">
      <!-- Checkout Billing Info -->
      <form class="checkout-form-panel" id="checkout-form" onsubmit="event.preventDefault();">
        <h2 class="checkout-section-title">
          <i class="fa-solid fa-truck-fast"></i> <span data-i18n="billingDetails">بيانات الشحن والتوصيل</span>
        </h2>
        
        <div class="checkout-grid">
          <div class="form-group">
            <label for="bill-name"><span data-i18n="fullName">الاسم الكامل</span> *</label>
            <input type="text" id="bill-name" required placeholder="أحمد الحربي">
          </div>
          <div class="form-group">
            <label for="bill-phone"><span data-i18n="phoneNumber">رقم الجوال</span> *</label>
            <input type="tel" id="bill-phone" required placeholder="0500000000">
          </div>
        </div>

        <div class="checkout-grid">
          <div class="form-group">
            <label for="bill-email"><span data-i18n="emailAddress">البريد الإلكتروني</span> *</label>
            <input type="email" id="bill-email" required placeholder="name@domain.com">
          </div>
          <div class="form-group">
            <label for="bill-city"><span data-i18n="city">المدينة</span> *</label>
            <input type="text" id="bill-city" required placeholder="الرياض">
          </div>
        </div>

        <div class="checkout-grid full">
          <div class="form-group">
            <label for="bill-address"><span data-i18n="fullAddress">العنوان بالتفصيل</span> *</label>
            <textarea id="bill-address" rows="3" required placeholder="شارع العليا العام، حي العليا، مقابل برج المملكة"></textarea>
          </div>
        </div>

        <!-- Payment Option Picker -->
        <h2 class="checkout-section-title" style="margin-top: 40px;">
          <i class="fa-solid fa-credit-card"></i> <span data-i18n="paymentMethod">طريقة الدفع</span>
        </h2>

        <div class="payment-options-grid">
          <label class="payment-radio-card active" data-method="visa">
            <input type="radio" name="payment_method" value="visa" checked>
            <i class="fa-brands fa-cc-visa"></i>
            <span data-i18n="visaCard">فيزا</span>
          </label>
          <label class="payment-radio-card" data-method="mastercard">
            <input type="radio" name="payment_method" value="mastercard">
            <i class="fa-brands fa-cc-mastercard"></i>
            <span data-i18n="masterCard">ماستركارد</span>
          </label>
          <label class="payment-radio-card" data-method="paypal">
            <input type="radio" name="payment_method" value="paypal">
            <i class="fa-brands fa-cc-paypal"></i>
            <span data-i18n="paypal">PayPal</span>
          </label>
          <label class="payment-radio-card" data-method="applepay">
            <input type="radio" name="payment_method" value="applepay">
            <i class="fa-brands fa-cc-apple-pay"></i>
            <span data-i18n="applePay">Apple Pay</span>
          </label>
          <label class="payment-radio-card" data-method="bank">
            <input type="radio" name="payment_method" value="bank">
            <i class="fa-solid fa-building-columns"></i>
            <span data-i18n="bankTransfer">تحويل بنكي</span>
          </label>
        </div>

        <!-- Conditional Card details input form -->
        <div id="card-details-fields" style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 20px; margin-bottom: 30px;">
          <div class="form-group" style="margin-bottom: 16px;">
            <label for="card-num" data-i18n="cardNumber">رقم البطاقة</label>
            <input type="text" id="card-num" placeholder="4000 1234 5678 9010">
          </div>
          <div class="checkout-grid" style="margin-bottom: 0;">
            <div class="form-group">
              <label for="card-expiry" data-i18n="expiryDate">تاريخ الانتهاء (MM/YY)</label>
              <input type="text" id="card-expiry" placeholder="12/28">
            </div>
            <div class="form-group">
              <label for="card-cvv" data-i18n="cvv">الرمز السري (CVV)</label>
              <input type="password" id="card-cvv" placeholder="123" maxLength="4">
            </div>
          </div>
        </div>

        <!-- Conditional Bank details message -->
        <div class="hidden" id="bank-details-fields" style="background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); padding: 20px; margin-bottom: 30px; font-weight: 600; font-size: 0.95rem; color: var(--accent-primary);">
          <p data-i18n="bankTransferInfo">يرجى تحويل المبلغ الإجمالي إلى حسابنا البنكي في مصرف الراجحي: SA93800000123456789012 وإرسال صورة الإيصال عبر الواتساب مع رقم الطلب الخاص بك.</p>
        </div>

        <button class="btn btn-primary place-order-btn" id="btn-place-order" style="width: 100%; height: 50px;" data-i18n="placeOrder">إتمام عملية الشراء والطلب</button>
      </form>

      <!-- Checkout Items Summary panel -->
      <div class="cart-summary-panel">
        <h3 class="summary-title" data-i18n="orderSummary">ملخص الطلب</h3>
        <div style="max-height: 250px; overflow-y: auto; margin-bottom: 24px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;" id="checkout-items-list"></div>

        <div class="summary-row">
          <span data-i18n="subtotal">المجموع الفرعي</span>
          <span>$${subtotal}</span>
        </div>

        <div class="summary-row">
          <span data-i18n="shipping">تكلفة الشحن</span>
          <span>${shipping === 0 ? (state.lang === 'ar' ? 'شحن مجاني' : 'Free Shipping') : `$${shipping}`}</span>
        </div>

        ${discount > 0 ? `
          <div class="summary-row" style="color: var(--success); font-weight: 700;">
            <span data-i18n="discount">الخصم</span>
            <span>-$${discount}</span>
          </div>
        ` : ''}

        <div class="summary-row total">
          <span data-i18n="total">إجمالي الطلب</span>
          <span>$${total}</span>
        </div>
      </div>
    </div>
  `;

  renderCheckoutSummaryItems();
  setupCheckoutListeners(total, shipping, discount);
}

function renderCheckoutSummaryItems() {
  const container = document.getElementById("checkout-items-list");
  state.cart.forEach(item => {
    const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
    if (!prod) return;

    const name = state.lang === "ar" ? prod.name_ar : prod.name_en;
    const div = document.createElement("div");
    div.style.display = "flex";
    div.style.justifyContent = "space-between";
    div.style.marginBottom = "10px";
    div.style.fontSize = "0.9rem";
    
    div.innerHTML = `
      <span>${name} <b style="color: var(--accent-primary);">x${item.quantity}</b></span>
      <span style="font-weight: 700;">$${prod.price * item.quantity}</span>
    `;
    container.appendChild(div);
  });
}

function setupCheckoutListeners(total, shipping, discount) {
  // Bind radio button triggers
  const cards = document.querySelectorAll(".payment-radio-card");
  const cardFields = document.getElementById("card-details-fields");
  const bankFields = document.getElementById("bank-details-fields");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      cards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      const radio = card.querySelector("input[type='radio']");
      radio.checked = true;

      const method = card.dataset.method;
      if (method === "visa" || method === "mastercard") {
        cardFields.classList.remove("hidden");
        bankFields.classList.add("hidden");
      } else if (method === "bank") {
        cardFields.classList.add("hidden");
        bankFields.classList.remove("hidden");
      } else {
        // Paypal, Apple Pay
        cardFields.classList.add("hidden");
        bankFields.classList.add("hidden");
      }
    });
  });

  // Submit Order Action
  document.getElementById("btn-place-order").addEventListener("click", () => {
    const form = document.getElementById("checkout-form");
    if (!form.checkValidity()) {
      showToast(TRANSLATIONS[state.lang].requiredFields, "error");
      form.reportValidity();
      return;
    }

    // Capture fields
    const name = document.getElementById("bill-name").value;
    const phone = document.getElementById("bill-phone").value;
    const email = document.getElementById("bill-email").value;
    const address = document.getElementById("bill-address").value;
    const city = document.getElementById("bill-city").value;
    const paymentMethod = document.querySelector("input[name='payment_method']:checked").value;

    // Build order items array
    const orderedItems = state.cart.map(item => {
      const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
      return {
        id: item.id,
        name_ar: prod.name_ar,
        name_en: prod.name_en,
        price: prod.price,
        quantity: item.quantity
      };
    });

    // Deduct stock in memory simulation
    state.cart.forEach(item => {
      const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === item.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    // Create unique random order number LPH-XXXX-XX
    const randomNum1 = Math.floor(1000 + Math.random() * 9000);
    const randomNum2 = Math.floor(10 + Math.random() * 90);
    const orderId = `LPH-${randomNum1}-${randomNum2}`;

    const newOrder = {
      id: orderId,
      created_at: new Date().toISOString(),
      status: paymentMethod === "bank" ? "pending" : "processing",
      total_price: total,
      shipping_cost: shipping,
      discount: discount,
      payment_method: paymentMethod,
      customer: {
        name,
        phone,
        email,
        address: `${address}, ${city}`
      },
      items: orderedItems
    };

    // Save to State & localStorage
    state.orders.push(newOrder);
    localStorage.setItem("lph_orders", JSON.stringify(state.orders));

    // Clear Cart
    state.cart = [];
    state.coupon = null;
    localStorage.removeItem("lph_cart");
    updateCartCount();

    // Notify Success & redirect to Order Tracking page
    showToast(TRANSLATIONS[state.lang].orderPlacedSuccess + orderId, "success");
    window.location.hash = `#tracking?orderId=${orderId}`;
  });
}

// Render Order Tracking View
function renderTrackingView(container, params) {
  const queryOrderId = params.orderId || "";
  let order = null;
  if (queryOrderId) {
    order = state.orders.find(o => o.id === queryOrderId);
  }

  container.innerHTML = `
    <div class="container section">
      <div class="tracking-card">
        <h2 style="font-size: 1.8rem; font-weight: 800; text-align: center; margin-bottom: 24px;" data-i18n="trackTitle">تتبع حالة شحن الطلب</h2>
        
        <!-- Search bar -->
        <div class="tracking-search">
          <input type="text" id="tracking-input-id" class="price-input" style="height: 50px; font-size: 1.05rem;" placeholder="LPH-XXXX-XX" value="${queryOrderId}">
          <button class="btn btn-primary" id="btn-track-submit" style="height: 50px;" data-i18n="trackBtn">تتبع الآن</button>
        </div>

        <div id="tracking-result-panel">
          <!-- Results loaded dynamically -->
        </div>
      </div>
    </div>
  `;

  // Update input placeholder Translation
  const inputEl = document.getElementById("tracking-input-id");
  if (inputEl) {
    inputEl.placeholder = TRANSLATIONS[state.lang].trackInputPlaceholder;
  }

  if (order) {
    displayOrderTrackingDetails(order);
  } else if (queryOrderId) {
    displayOrderNotFound();
  }

  // Bind Tracking Action
  document.getElementById("btn-track-submit").addEventListener("click", () => {
    const val = inputEl.value.trim().toUpperCase();
    if (!val) return;
    const found = state.orders.find(o => o.id === val);
    
    // Update route dynamically
    window.history.pushState(null, null, `#tracking?orderId=${val}`);

    if (found) {
      displayOrderTrackingDetails(found);
    } else {
      displayOrderNotFound();
    }
  });
}

function displayOrderTrackingDetails(order) {
  const panel = document.getElementById("tracking-result-panel");
  
  // Format Date
  const dateObj = new Date(order.created_at);
  const formattedDate = dateObj.toLocaleDateString(state.lang === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  // Determine active steps based on status
  // Statuses: 'pending', 'processing', 'shipped', 'delivered'
  const steps = ["placed", "processing", "shipped", "delivered"];
  let activeIndex = 0;
  if (order.status === "processing") activeIndex = 1;
  else if (order.status === "shipped") activeIndex = 2;
  else if (order.status === "delivered") activeIndex = 3;
  else if (order.status === "pending") activeIndex = 0; // Bank pending is placed

  let stepsHTML = "";
  steps.forEach((step, idx) => {
    let className = "";
    if (idx < activeIndex) className = "completed";
    else if (idx === activeIndex) className = "active";

    // Text labels translation
    let label = "";
    if (step === "placed") label = TRANSLATIONS[state.lang].statusPlaced;
    else if (step === "processing") label = TRANSLATIONS[state.lang].statusProcessing;
    else if (step === "shipped") label = TRANSLATIONS[state.lang].statusShipped;
    else if (step === "delivered") label = TRANSLATIONS[state.lang].statusDelivered;

    stepsHTML += `
      <div class="tracking-status-step ${className}">
        <div class="step-indicator">${idx + 1}</div>
        <span class="step-label">${label}</span>
      </div>
    `;
  });

  // Payment status badge
  let statusBadge = "";
  if (order.status === "pending") {
    statusBadge = `<span class="badge-status pending" data-i18n="statusPending">بانتظار التحويل البنكي</span>`;
  } else if (order.status === "processing") {
    statusBadge = `<span class="badge-status processing" data-i18n="statusProcessing">قيد التجهيز</span>`;
  } else if (order.status === "shipped") {
    statusBadge = `<span class="badge-status shipped" data-i18n="statusShipped">تم الشحن</span>`;
  } else if (order.status === "delivered") {
    statusBadge = `<span class="badge-status delivered" data-i18n="statusDelivered">تم التوصيل</span>`;
  }

  // Items table rows
  let itemsRowsHTML = "";
  order.items.forEach(item => {
    const itemName = state.lang === "ar" ? item.name_ar : item.name_en;
    itemsRowsHTML += `
      <tr>
        <td>${itemName} x ${item.quantity}</td>
        <td>$${item.price * item.quantity}</td>
      </tr>
    `;
  });

  panel.innerHTML = `
    <div style="border-top: 1px solid var(--border-color); padding-top: 30px; margin-top: 30px;">
      <!-- Order details box -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
        <div>
          <h3 style="font-size: 1.25rem;">${order.id} <i class="fa-regular fa-copy" id="copy-order-id" style="cursor: pointer; font-size: 1rem; margin-inline-start: 6px;" title="Copy Code"></i></h3>
          <span style="font-size: 0.9rem; color: var(--text-secondary);">${formattedDate}</span>
        </div>
        <div>
          ${statusBadge}
        </div>
      </div>

      <!-- Tracking status bar -->
      <div class="tracking-status-bar">
        ${stepsHTML}
      </div>

      <!-- Expected date -->
      <div style="background: var(--bg-primary); border-radius: var(--border-radius-sm); padding: 16px; margin: 30px 0; display: flex; align-items: center; gap: 12px;">
        <i class="fa-solid fa-calendar-check" style="font-size: 1.5rem; color: var(--accent-primary);"></i>
        <div>
          <span style="font-size: 0.85rem; color: var(--text-secondary);" data-i18n="expectedDelivery">وقت التسليم المتوقع</span>
          <h4 style="font-weight: 700;">${order.status === 'delivered' ? (state.lang === 'ar' ? 'تم التوصيل بنجاح' : 'Delivered successfully') : TRANSLATIONS[state.lang].days3to5}</h4>
        </div>
      </div>

      <!-- Customer Summary -->
      <h3 style="font-size: 1.15rem; margin-bottom: 16px;" data-i18n="orderItems">المنتجات المطلوبة</h3>
      <table class="tracking-details-table">
        <tbody>
          ${itemsRowsHTML}
          <tr>
            <th data-i18n="subtotal">المجموع الفرعي</th>
            <td>$${order.total_price - order.shipping_cost + order.discount}</td>
          </tr>
          ${order.discount > 0 ? `
            <tr style="color: var(--success);">
              <th data-i18n="discount">الخصم</th>
              <td>-$${order.discount}</td>
            </tr>
          ` : ''}
          <tr>
            <th data-i18n="shipping">تكلفة الشحن</th>
            <td>$${order.shipping_cost}</td>
          </tr>
          <tr style="font-size: 1.15rem; font-weight: 800;">
            <th data-i18n="total">إجمالي الطلب</th>
            <td>$${order.total_price}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  // Bind copy order id action
  document.getElementById("copy-order-id").addEventListener("click", () => {
    navigator.clipboard.writeText(order.id).then(() => {
      showToast(TRANSLATIONS[state.lang].copiedToClipboard, "success");
    });
  });
}

function displayOrderNotFound() {
  const panel = document.getElementById("tracking-result-panel");
  panel.innerHTML = `
    <div style="text-align: center; border-top: 1px solid var(--border-color); padding-top: 40px; margin-top: 30px;">
      <i class="fa-solid fa-magnifying-glass-minus" style="font-size: 3rem; color: var(--danger); margin-bottom: 16px;"></i>
      <h3 data-i18n="orderNotFound">عذراً، لم نجد أي طلب مسجل بهذا الرقم. يرجى التأكد من الرقم والمحاولة مجدداً.</h3>
    </div>
  `;
  translatePage();
}

// Render About Us View
function renderAboutView(container) {
  container.innerHTML = `
    <div class="container section">
      <div style="max-width: 800px; margin: 0 auto 60px; text-align: center;">
        <h1 class="section-title" data-i18n="aboutTitle">حول Laptop Parts Hub</h1>
        <p class="section-subtitle" data-i18n="logoText">Laptop Parts Hub</p>
        <p style="font-size: 1.15rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 24px;" data-i18n="aboutDesc1">
          نحن في Laptop Parts Hub نفخر بكوننا الوجهة الأولى لقطع غيار اللابتوبات الأصلية والمضمونة في المنطقة. تأسس متجرنا لتلبية الاحتياجات المتزايدة لقطع الغيار عالية الجودة التي تضمن إطالة عمر أجهزتكم واستعادة كفاءتها القصوى.
        </p>
        <p style="font-size: 1.15rem; line-height: 1.8; color: var(--text-secondary);" data-i18n="aboutDesc2">
          فريقنا التقني يقوم بفحص واختبار جميع المنتجات بدقة للتأكد من مطابقتها لأعلى المعايير والمواصفات المصنعية العالمية. نحن ملتزمون بتقديم خدمات شحن سريعة ودعم فني متميز ومستمر بعد البيع.
        </p>
      </div>

      <!-- Values -->
      <h2 class="section-title" data-i18n="ourValues" style="margin-bottom: 40px;">قيمنا ومبادئنا</h2>
      
      <div class="reviews-grid" style="margin-bottom: 60px;">
        <div class="review-card" style="text-align: center;">
          <div class="category-icon-wrapper" style="margin: 0 auto 20px;"><i class="fa-solid fa-award" style="font-size: 2rem; color: var(--accent-primary);"></i></div>
          <h3 style="margin-bottom: 12px;" data-i18n="valueQuality">الجودة العالية والأصالة</h3>
          <p style="color: var(--text-secondary);" data-i18n="valueQualityDesc">نلتزم بتوفير قطع أصلية أو متوافقة ذات كفاءة مصنعية مجربة ومكفولة بضمان حقيقي.</p>
        </div>

        <div class="review-card" style="text-align: center;">
          <div class="category-icon-wrapper" style="margin: 0 auto 20px;"><i class="fa-solid fa-headset" style="font-size: 2rem; color: var(--accent-primary);"></i></div>
          <h3 style="margin-bottom: 12px;" data-i18n="valueSupport">دعم فني متخصص</h3>
          <p style="color: var(--text-secondary);" data-i18n="valueSupportDesc">فريقنا جاهز دائماً لمساعدتك في اختيار القطعة المناسبة والمتوافقة تماماً مع جهازك عبر الواتساب.</p>
        </div>

        <div class="review-card" style="text-align: center;">
          <div class="category-icon-wrapper" style="margin: 0 auto 20px;"><i class="fa-solid fa-paper-plane" style="font-size: 2rem; color: var(--accent-primary);"></i></div>
          <h3 style="margin-bottom: 12px;" data-i18n="valueFastShipping">سرعة في التوصيل</h3>
          <p style="color: var(--text-secondary);" data-i18n="valueFastShippingDesc">نقوم بتغليف قطع الغيار بعناية فائقة وشحنها فوراً لتصلك بأسرع وقت ممكن أينما كنت.</p>
        </div>
      </div>

      <!-- Nice Counter stats -->
      <div style="background: linear-gradient(135deg, #0F172A 0%, #2563EB 100%); color: white; border-radius: var(--border-radius-lg); padding: 50px 20px; text-align: center; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px;">
        <div>
          <h2 style="font-size: 3rem; font-weight: 800;">10K+</h2>
          <span style="font-size: 1.05rem; opacity: 0.9;" data-i18n="statsCustomers">عميل سعيد</span>
        </div>
        <div>
          <h2 style="font-size: 3rem; font-weight: 800;">500+</h2>
          <span style="font-size: 1.05rem; opacity: 0.9;" data-i18n="statsParts">قطع غيار متوفرة</span>
        </div>
        <div>
          <h2 style="font-size: 3rem; font-weight: 800;">15+</h2>
          <span style="font-size: 1.05rem; opacity: 0.9;" data-i18n="statsBrands">ماركة عالمية مدعومة</span>
        </div>
      </div>
    </div>
  `;
}

// Render Contact Us View
function renderContactView(container) {
  container.innerHTML = `
    <div class="container section">
      <div style="max-width: 700px; margin: 0 auto 60px; text-align: center;">
        <h1 class="section-title" data-i18n="navContact">اتصل بنا</h1>
        <p class="section-subtitle" data-i18n="contactSubtitle">يسعدنا الإجابة على استفساراتكم ومساعدتكم على مدار الساعة. تواصل معنا بأي طريقة تفضلها.</p>
      </div>

      <div class="checkout-wrapper">
        <!-- Message form -->
        <form class="checkout-form-panel" id="contact-form" onsubmit="event.preventDefault();">
          <h3 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 24px;" data-i18n="contactFormTitle">أرسل لنا رسالة مباشرة</h3>
          
          <div class="form-group" style="margin-bottom: 16px;">
            <label for="contact-name" data-i18n="contactName">اسمك</label>
            <input type="text" id="contact-name" required placeholder="أحمد">
          </div>

          <div class="form-group" style="margin-bottom: 16px;">
            <label for="contact-email" data-i18n="contactEmail">بريدك الإلكتروني</label>
            <input type="email" id="contact-email" required placeholder="name@domain.com">
          </div>

          <div class="form-group" style="margin-bottom: 16px;">
            <label for="contact-subject" data-i18n="contactSubject">موضوع الرسالة</label>
            <input type="text" id="contact-subject" required placeholder="استفسار عن بطارية لابتوب">
          </div>

          <div class="form-group" style="margin-bottom: 24px;">
            <label for="contact-msg" data-i18n="contactMessage">تفاصيل رسالتك أو استفسارك</label>
            <textarea id="contact-msg" rows="5" required placeholder="اكتب رسالتك هنا..."></textarea>
          </div>

          <button class="btn btn-primary" id="btn-contact-submit" style="width: 100%; height: 50px;" data-i18n="sendBtn">إرسال الرسالة</button>
        </form>

        <!-- Contact details info & map -->
        <div class="cart-summary-panel" style="position: static;">
          <h3 class="summary-title" data-i18n="contactDetailsTitle">موقعنا ومعلومات الاتصال</h3>
          
          <ul class="footer-contact-info" style="list-style: none; margin-bottom: 30px;">
            <li style="font-size: 1.05rem; margin-bottom: 20px; color: var(--text-primary);">
              <i class="fa-solid fa-location-dot" style="font-size: 1.3rem;"></i>
              <span data-i18n="contactAddress">سوق الهنود الحديدة، اليمن</span>
            </li>
            <li style="font-size: 1.05rem; margin-bottom: 20px; color: var(--text-primary);">
              <i class="fa-solid fa-phone" style="font-size: 1.3rem;"></i>
              <span>+967 776 075 600</span>
            </li>
            <li style="font-size: 1.05rem; margin-bottom: 20px; color: var(--text-primary);">
              <i class="fa-solid fa-envelope" style="font-size: 1.3rem;"></i>
              <span>info@laptoppartshub.com</span>
            </li>
            <li style="font-size: 1.05rem; margin-bottom: 20px; color: var(--text-primary);">
              <i class="fa-solid fa-clock" style="font-size: 1.3rem; color: var(--accent-primary);"></i>
              <div>
                <span data-i18n="workingHours" style="font-weight: 700; display: block; font-size: 0.85rem; color: var(--text-secondary);">أوقات العمل الرسمي</span>
                <span data-i18n="workingHoursVal">السبت - الخميس: 9:00 صباحاً - 9:00 مساءً</span>
              </div>
            </li>
          </ul>

          <a href="https://wa.me/967776075600" target="_blank" class="btn" style="background: #25D366; color: white; width: 100%; height: 50px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
            <i class="fa-brands fa-whatsapp" style="font-size: 1.5rem;"></i>
            <span data-i18n="whatsappSupport">الدعم المباشر عبر واتساب</span>
          </a>

          <!-- Simulated Location Map -->
          <div style="margin-top: 30px; border-radius: var(--border-radius-sm); border: 1px solid var(--border-color); overflow: hidden; height: 180px; position: relative;">
            <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: #E2E8F0; display: flex; align-items: center; justify-content: center; flex-direction: column; text-align: center; padding: 20px;">
              <i class="fa-solid fa-map-location-dot" style="font-size: 2.5rem; color: var(--accent-primary); margin-bottom: 10px;"></i>
              <span style="font-weight: 700; color: var(--text-primary);" data-i18n="contactAddress">الحديدة، سوق الهنود</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Bind Submit Contact Message Action
  document.getElementById("btn-contact-submit").addEventListener("click", () => {
    const form = document.getElementById("contact-form");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    showToast(TRANSLATIONS[state.lang].contactSuccess, "success");
    form.reset();
  });
}

// Shopping Cart Actions
function addToCart(prodId, qty = 1, showNotify = true) {
  const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === prodId);
  if (!prod) return;

  const existingIndex = state.cart.findIndex(item => item.id === prodId);
  if (existingIndex > -1) {
    const newQty = state.cart[existingIndex].quantity + qty;
    if (newQty <= prod.stock) {
      state.cart[existingIndex].quantity = newQty;
      if (showNotify) showToast(TRANSLATIONS[state.lang].updatedCart, "success");
    } else {
      state.cart[existingIndex].quantity = prod.stock;
      if (showNotify) showToast(state.lang === 'ar' ? `نعتذر، تم الوصول للحد الأقصى للمخزون (${prod.stock})` : `Sorry, max stock reached (${prod.stock})`, "error");
    }
  } else {
    state.cart.push({ id: prodId, quantity: Math.min(qty, prod.stock) });
    if (showNotify) showToast(TRANSLATIONS[state.lang].addedToCart, "success");
  }

  // Save changes
  localStorage.setItem("lph_cart", JSON.stringify(state.cart));
  updateCartCount();

  // If we are currently viewing the Cart page, reload the listing
  if (state.activePage === "cart") {
    renderCartView(document.getElementById("app-view"));
  }
}

function updateCartItemQuantity(prodId, qty) {
  const prod = window.LAPTOP_DATA.PRODUCTS.find(p => p.id === prodId);
  if (!prod) return;

  const index = state.cart.findIndex(item => item.id === prodId);
  if (index === -1) return;

  if (qty <= 0) {
    removeFromCart(prodId);
    return;
  }

  if (qty > prod.stock) {
    qty = prod.stock;
    showToast(state.lang === 'ar' ? `أقصى كمية متوفرة هي ${prod.stock}` : `Max quantity available is ${prod.stock}`, "error");
  }

  state.cart[index].quantity = qty;
  localStorage.setItem("lph_cart", JSON.stringify(state.cart));
  updateCartCount();
  renderCartView(document.getElementById("app-view"));
}

function removeFromCart(prodId) {
  state.cart = state.cart.filter(item => item.id !== prodId);
  localStorage.setItem("lph_cart", JSON.stringify(state.cart));
  updateCartCount();
  showToast(TRANSLATIONS[state.lang].removedFromCart, "success");
  renderCartView(document.getElementById("app-view"));
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  let totalCount = 0;
  state.cart.forEach(item => totalCount += item.quantity);
  badge.textContent = totalCount;
}

// Toast Notifications Helper
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-circle-check" style="color: var(--success); font-size: 1.25rem;"></i>';
  if (type === "error") {
    icon = '<i class="fa-solid fa-circle-exclamation" style="color: var(--danger); font-size: 1.25rem;"></i>';
  }

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove toast after 4 seconds
  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
