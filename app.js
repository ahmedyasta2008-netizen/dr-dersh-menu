(() => {
  "use strict";

  const INFO = window.RESTAURANT_INFO;
  const CATEGORIES = window.MENU_CATEGORIES;
  const ITEMS = window.MENU_ITEMS;
  const EXTRAS = window.MENU_EXTRAS;

  const I18N = {
    ar: {
      openNow: "مفتوح الآن • حتى 3:00 فجراً",
      closedNow: "مغلق الآن • يفتح 1 ظهراً (الجمعة 3 عصراً)",
      hoursShort: "السبت – الخميس: 1 ظهراً – 3 فجراً | الجمعة: 3 عصراً – 3 فجراً",
      statHoursTitle: "مواعيد العمل",
      statHoursSub: "السبت–الخميس: 1ظ–3ف • الجمعة: 3ع–3ف",
      closedBannerTitle: "المطعم مغلق حالياً — الطلب أونلاين متوقف حتى موعد الفتح",
      closedToast: (nextTxt) => `🔒 المطعم مغلق حالياً — ${nextTxt}`,
      closedShort: "مغلق الآن",
      layerHudTitle: "كل طبقة وليها حكاية",
      layerTempLabel: "مشوي طازج على الفحم",
      layersWord: "طبقات",
      layerInteractHint: "حرّك الشريط أو اضغط على أي طبقة لرؤية المكون بالتفصيل ✨",
      explodeBtn: "فكّك الساندوتش",
      stackBtn: "جمّع الساندوتش",
      scrubStacked: "مُجمّع",
      scrubExploded: "مُفكّك",
      modalExplodeLabel: "💥 فكّك المكونات",
      modalStackLabel: "🍔 جمّع الساندوتش",
      cardLayersBadge: "💥 فكّك",
      addressShort: INFO.addressAr,
      brandName: "درش",
      delivery: "توصيل للمنزل",
      pickup: "استلام من الفرع",
      cart: "السلة",
      heroKicker: "برجر استافد مشوي على الفحم 100%",
      heroTitle1: "دكتور درش",
      heroTitle2: "طعم الاستافد والكرسبي على أصوله",
      heroDesc:
        "ساندوتشات برجر استافد مشوي على الفحم، فرايد تشيكن مقرمش، وجبات فحم، وجبات دايت وأطفال، كريبات، ملفوف، ريزو وفرايز غرقانة صوصات — اطلب دلوقتي في ثواني.",
      browseMenu: "تصفح المنيو واطلب الآن",
      statTimeTitle: "30 - 45 دقيقة",
      statTimeSub: "توصيل سخن وسريع",
      statItemsTitle: "84 صنف وإضافة",
      statItemsSub: "سنجل • دبل • وجبات • إضافات",
      statBranchTitle: "طهطا • شارع الخليج",
      statBranchSub: "بجوار معرض هارلي",
      signaturePick: "الأكثر تميزاً • سبيشيال دكتور درش",
      spotlightName: "مكس دكتور درش",
      spotlightDesc:
        "قطعة برجر استافد مشوي على الفحم + فرايد تشيكن مقرمش + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + رانش",
      currency: "ج.م",
      addToCart: "أضف للسلة",
      popularEyebrow: "اختيارات الزباين",
      popularTitle: "الأكثر طلباً 🔥",
      seeAllMenu: "عرض المنيو كامل",
      searchPlaceholder: "ابحث عن برجر، تشيكن، كريب، ريزو، فرايز...",
      filterAll: "الكل",
      filterPopular: "🔥 الأكثر طلباً",
      filterSpicy: "🌶️ حار",
      filterDiet: "🥗 دايت",
      filterKids: "🧸 أطفال",
      visitUs: "زورنا أو اطلب دليفري",
      branchHeading: "فرع مطعم دكتور درش — Dr. Dersh",
      branchDesc:
        "نستقبلكم يومياً بأجود أنواع البرجر الاستافد المشوي على الفحم والفرايد تشيكن المقرمش. اطلب مباشرة أونلاين أو اتصل بنا للتوصيل السريع.",
      addressLabel: "العنوان",
      addressFull: INFO.addressAr,
      hotlineLabel: "رقم الطلبات والواتساب",
      hoursLabel: "مواعيد العمل",
      hoursFull: INFO.hoursAr,
      chatWhatsapp: "تواصل عبر واتساب",
      callNow: "اتصل الآن",
      openMap: "افتح الموقع على الخريطة",
      fastDelivery: "دليفري سريع",
      footerTag: "طعم البرجر الاستافد المشوي على الفحم والكرسبي المقرمش في كل قطمة.",
      copyright: "© 2026 مطعم دكتور درش. جميع الحقوق محفوظة.",
      viewCart: "عرض السلة وإتمام الطلب",
      chooseSize: "اختر الحجم",
      required: "مطلوب",
      chooseExtras: "إضافات وصوصات اختيارية",
      optional: "اختياري",
      specialNotes: "ملاحظات خاصة للمطبخ",
      notesPlaceholder: "مثال: بدون خيار مخلل، صوص زيادة، عيش محمص...",
      yourOrder: "سلة طلباتك",
      clearCart: "مسح الكل",
      cartEmptyTitle: "السلة لسه فاضية!",
      cartEmptyDesc: "اختار ساندوتشاتك ووجباتك المفضلة من منيو دكتور درش وابدأ طلبك الآن.",
      browseMenuShort: "تصفح المنيو",
      customerDetails: "بيانات استلام الطلب",
      labelName: "الاسم *",
      namePlaceholder: "اكتب اسمك",
      labelPhone: "رقم الموبايل *",
      labelAddress: "عنوان التوصيل بالتفصيل *",
      addressPlaceholder: "الشارع، رقم العمارة، الدور، علامة مميزة...",
      labelPayment: "طريقة الدفع",
      payCash: "كاش عند الاستلام",
      payWallet: "إنستاباي / محفظة إلكترونية",
      walletTransferLabel: "رقم التحويل (إنستاباي / المحفظة):",
      copyNumber: "📋 نسخ الرقم",
      walletCopiedToast: "تم نسخ رقم التحويل 01043018859 📋",
      labelOrderNotes: "ملاحظات إضافية على الطلب",
      orderNotesPlaceholder: "مثال: رن قبل الوصول بـ 5 دقائق",
      subtotal: "المجموع الفرعي",
      deliveryFee: "خدمة التوصيل",
      pickupFree: "مجاناً (استلام من الفرع)",
      grandTotal: "الإجمالي النهائي",
      confirmOrderNow: "تأكيد وإرسال الطلب الآن",
      sendingOrder: "جاري إرسال الطلب للمطعم...",
      sendWhatsappOrder: "إرسال نسخة عبر تطبيق واتساب",
      receiptTitle: "تم استلام طلبك بنجاح! 🎉",
      receiptAutoSent: "✅ تم إرسال طلبك مباشرة إلى سيستم مطعم دكتور درش وواتساب الكاشير — سنتواصل معك للتأكيد خلال دقائق!",
      receiptPendingKey: "✅ تم تسجيل طلبك مباشرة في سيستم مطعم دكتور درش! رقم الطلب محفوظ ويمكنك متابعته أو إرسال نسخة اختيارية للواتساب.",
      openWhatsappNow: "إرسال نسخة على واتساب المطعم",
      copyReceipt: "نسخ تفاصيل الطلب",
      badgeBestseller: "الأكثر طلباً",
      badgeSignature: "سبيشيال 👑",
      badgeSpicy: "حار 🌶️",
      badgeDiet: "دايت 🥗",
      badgeKids: "أطفال 🧸",
      itemsCount: (n) => (n === 1 ? "صنف واحد" : n === 2 ? "صنفان" : `${n} أصناف`),
      addShort: "أضف",
      customize: "تخصيص",
      noResultsTitle: "مفيش أصناف مطابقة لبحثك",
      noResultsDesc: "جرب كلمة بحث تانية أو اضغط لإظهار كل أصناف المنيو.",
      resetFilters: "إظهار كل المنيو",
      addedToast: (name) => `تم إضافة "${name}" إلى السلة ✓`,
      copiedToast: "تم نسخ تفاصيل الطلب بنجاح 📋",
      errName: "من فضلك اكتب اسمك لإتمام الطلب.",
      errPhone: "من فضلك اكتب رقم موبايل صحيح (10 أرقام على الأقل).",
      errAddress: "من فضلك اكتب عنوان التوصيل بالتفصيل.",
      whatsappFab: "واتساب الطلبات"
    },
    en: {
      openNow: "Open Now • Until 3:00 AM",
      closedNow: "Currently Closed • Opens 1 PM (Fri 3 PM)",
      hoursShort: "Sat – Thu: 1:00 PM – 3:00 AM | Fri: 3:00 PM – 3:00 AM",
      statHoursTitle: "Opening Hours",
      statHoursSub: "Sat–Thu: 1PM–3AM • Fri: 3PM–3AM",
      closedBannerTitle: "Restaurant is currently closed — Online ordering resumes at opening time",
      closedToast: (nextTxt) => `🔒 Currently closed — ${nextTxt}`,
      closedShort: "Closed",
      layerHudTitle: "Every Layer Tells a Story",
      layerTempLabel: "Freshly Charcoal-Grilled",
      layersWord: "Layers",
      layerInteractHint: "Drag the slider or hover any layer to inspect every ingredient ✨",
      explodeBtn: "Explode Burger",
      stackBtn: "Stack Burger",
      scrubStacked: "Stacked",
      scrubExploded: "Exploded",
      modalExplodeLabel: "💥 Explode Layers",
      modalStackLabel: "🍔 Stack Burger",
      cardLayersBadge: "💥 Layers",
      addressShort: INFO.addressEn,
      brandName: "Dersh",
      delivery: "Delivery",
      pickup: "Branch Pickup",
      cart: "Cart",
      heroKicker: "100% Charcoal-Grilled Stuffed Burgers",
      heroTitle1: "Dr. Dersh",
      heroTitle2: "Authentic Stuffed Burgers & Crispy Chicken",
      heroDesc:
        "Charcoal-grilled stuffed beef burgers, crunchy fried chicken, grilled platters, diet & kids meals, crêpes, wraps, rizo and loaded fries — order online in seconds.",
      browseMenu: "Explore Menu & Order Now",
      statTimeTitle: "30 - 45 mins",
      statTimeSub: "Fast & piping hot",
      statItemsTitle: "84 Fresh Items & Extras",
      statItemsSub: "Single • Double • Meals • Extras",
      statBranchTitle: "Tahta • El-Khaleeg St.",
      statBranchSub: "Next to Harley Showroom",
      signaturePick: "House Signature • Dr. Dersh Special",
      spotlightName: "Dr. Dersh Mix",
      spotlightDesc:
        "Charcoal-grilled stuffed beef patty + crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + ranch",
      currency: "EGP",
      addToCart: "Add to Cart",
      popularEyebrow: "Customer Favorites",
      popularTitle: "Best Sellers 🔥",
      seeAllMenu: "View Full Menu",
      searchPlaceholder: "Search burgers, chicken, crêpes, rizo, fries...",
      filterAll: "All",
      filterPopular: "🔥 Popular",
      filterSpicy: "🌶️ Spicy",
      filterDiet: "🥗 Diet",
      filterKids: "🧸 Kids",
      visitUs: "Visit Us or Order Delivery",
      branchHeading: "Dr. Dersh Restaurant Branch",
      branchDesc:
        "Serving fresh charcoal-grilled stuffed burgers and golden crispy chicken daily. Order directly online or call us for fast delivery.",
      addressLabel: "Address",
      addressFull: INFO.addressEn,
      hotlineLabel: "Orders & WhatsApp",
      hoursLabel: "Opening Hours",
      hoursFull: INFO.hoursEn,
      chatWhatsapp: "Chat on WhatsApp",
      callNow: "Call Now",
      openMap: "Open in Google Maps",
      fastDelivery: "Fast Delivery",
      footerTag: "Charcoal-grilled stuffed burgers & crispy chicken crafted fresh to order.",
      copyright: "© 2026 Dr. Dersh Restaurant. All rights reserved.",
      viewCart: "View Cart & Checkout",
      chooseSize: "Choose Size",
      required: "Required",
      chooseExtras: "Optional Extras & Sauces",
      optional: "Optional",
      specialNotes: "Special Kitchen Notes",
      notesPlaceholder: "e.g., No pickles, extra ranch, well done...",
      yourOrder: "Your Order",
      clearCart: "Clear All",
      cartEmptyTitle: "Your cart is empty!",
      cartEmptyDesc: "Pick your favorite burgers, chicken, crêpes, or meals from Dr. Dersh menu.",
      browseMenuShort: "Browse Menu",
      customerDetails: "Delivery & Contact Details",
      labelName: "Full Name *",
      namePlaceholder: "Enter your name",
      labelPhone: "Mobile Number *",
      labelAddress: "Delivery Address *",
      addressPlaceholder: "Street, building, floor, nearby landmark...",
      labelPayment: "Payment Method",
      payCash: "Cash on Delivery",
      payWallet: "InstaPay / Mobile Wallet",
      walletTransferLabel: "Transfer Number (InstaPay / Wallet):",
      copyNumber: "📋 Copy Number",
      walletCopiedToast: "Copied transfer number 01043018859 📋",
      labelOrderNotes: "Additional Order Notes",
      orderNotesPlaceholder: "e.g., Call me 5 mins before arrival",
      subtotal: "Subtotal",
      deliveryFee: "Delivery Fee",
      pickupFree: "Free (Branch Pickup)",
      grandTotal: "Total",
      confirmOrderNow: "Confirm & Place Order Now",
      sendingOrder: "Sending order to restaurant...",
      sendWhatsappOrder: "Send Copy via WhatsApp App",
      receiptTitle: "Order Confirmed! 🎉",
      receiptAutoSent: "✅ Your order was sent directly to Dr. Dersh's live restaurant system & WhatsApp — we'll confirm shortly!",
      receiptPendingKey: "✅ Your order has been recorded directly in Dr. Dersh's restaurant order system!",
      openWhatsappNow: "Send Copy to Restaurant WhatsApp",
      copyReceipt: "Copy Order Details",
      badgeBestseller: "Popular",
      badgeSignature: "Special 👑",
      badgeSpicy: "Spicy 🌶️",
      badgeDiet: "Diet 🥗",
      badgeKids: "Kids 🧸",
      itemsCount: (n) => (n === 1 ? "1 item" : `${n} items`),
      addShort: "Add",
      customize: "Customize",
      noResultsTitle: "No matching menu items",
      noResultsDesc: "Try a different search keyword or reset filters to view the full menu.",
      resetFilters: "Show Full Menu",
      addedToast: (name) => `Added "${name}" to cart ✓`,
      copiedToast: "Order summary copied to clipboard 📋",
      errName: "Please enter your name to place the order.",
      errPhone: "Please enter a valid mobile number (at least 10 digits).",
      errAddress: "Please enter your delivery address.",
      whatsappFab: "Order on WhatsApp"
    }
  };

  // TamTam-style Dynamic Hero Slides
  const HERO_SLIDES = [
    {
      image: "assets/hero-burger.jpg",
      itemId: "dr-dersh-mix",
      titleAr: "طعم الاستافد والكرسبي على أصوله",
      titleEn: "Authentic Stuffed Burgers & Crispy Chicken",
      descAr: "ساندوتشات برجر استافد مشوي على الفحم، فرايد تشيكن مقرمش، وجبات فحم، وجبات دايت وأطفال، كريبات، ريزو وفرايز — اطلب الآن ورسالة الطلب توصل مباشرة على واتساب.",
      descEn: "Charcoal-grilled stuffed beef burgers, crunchy fried chicken, grilled meals, crêpes, rizo & loaded fries — order online and send straight via WhatsApp."
    },
    {
      image: "assets/burger-lava.jpg",
      itemId: "burger-lava",
      titleAr: "برجر لافا الاستافد المشوي على الفحم",
      titleEn: "Fiery Charcoal-Grilled Lava Burger",
      descAr: "قطعة برجر استافد محشية جبنة ومشوية على الفحم مع موتزاريلا ستيكس وحلقة بصل وصوص فاير وهالبينو — سنجل 135 ج.م أو دبل 185 ج.م.",
      descEn: "Charcoal-grilled stuffed patty with mozzarella sticks, onion ring, smoked beef, fire sauce & jalapeños — Single 135 EGP or Double 185 EGP."
    },
    {
      image: "assets/fried-chicken.jpg",
      itemId: "chicken-doritos",
      titleAr: "فرايد تشيكن مقرمش بصوصات غنية",
      titleEn: "Extra-Crispy Fried Chicken Sandwiches",
      descAr: "فرايد تشيكن دوريتوس، رانش، تشيز ولافا مع تركي مدخن وموتزاريلا ستيكس — قرمشة من أول قطمة لآخر قطمة.",
      descEn: "Chicken Doritos, Ranch, Cheese & Lava with smoked turkey, mozzarella sticks & golden crunch in every bite."
    },
    {
      image: "assets/grilled-meals.jpg",
      itemId: "meal-mix-charcoal",
      titleAr: "وجبات مشوية على الفحم ووجبات دايت",
      titleEn: "Charcoal Grill Platters & Diet Meals",
      descAr: "مكس فحم، تندوري، شيش وكفتة مشوية مع أرز وعيش وبطاطس وصوصات — ومتوفر منها وجبات دايت صحية بالتوست وعصير دايت.",
      descEn: "Mix charcoal grill, tandoori, shish & kofta platters served hot with rice, fries & sauces — plus healthy Diet Meal editions."
    }
  ];

  // Exact anatomical exploded-view layer presets matched to cutout PNG seams
  const EXPLODE_PRESETS = {
    "dr-dersh-mix": {
      temp: "260°C",
      tempAr: "مكس الفحم × الكرسبي",
      tempEn: "Charcoal × Crispy Mix",
      layers: [
        { top: 0, bot: 76, ar: "عيش بريوش بالسمسم", en: "Toasted Brioche Bun" },
        { top: 24, bot: 65, ar: "خس + طماطم + مخلل + رانش", en: "Lettuce, Tomato & Pickles" },
        { top: 35, bot: 58, ar: "تركي مدخن", en: "Smoked Turkey" },
        { top: 42, bot: 50, ar: "حلقة بصل ذهبية", en: "Crispy Onion Ring" },
        { top: 50, bot: 39, ar: "موتزاريلا ستيكس + رانش", en: "Mozzarella Sticks & Ranch" },
        { top: 61, bot: 27, ar: "فرايد تشيكن مقرمش", en: "Crispy Fried Chicken" },
        { top: 73, bot: 13, ar: "برجر استافد + شيدر سايح", en: "Stuffed Beef & Cheddar" },
        { top: 87, bot: 0, ar: "قاعدة البريوش المحمص", en: "Brioche Base" }
      ]
    },
    "burger-lava": {
      temp: "265°C",
      tempAr: "حار • صوص فاير ولافا",
      tempEn: "Spicy • Fire Lava Sauce",
      layers: [
        { top: 0, bot: 72, ar: "عيش بريوش محمص", en: "Toasted Brioche Bun" },
        { top: 28, bot: 59, ar: "بيف مدخن + هالبينو + لافا", en: "Smoked Beef & Jalapeño" },
        { top: 41, bot: 47, ar: "موتزاريلا ستيكس سايحة", en: "Mozzarella Sticks" },
        { top: 53, bot: 37, ar: "حلقات بصل مقرمشة", en: "Crispy Onion Rings" },
        { top: 63, bot: 24, ar: "برجر استافد + شيدر", en: "Stuffed Beef & Cheddar" },
        { top: 76, bot: 14, ar: "خيار مخلل + خس طازج", en: "Pickles & Fresh Lettuce" },
        { top: 86, bot: 0, ar: "قاعدة البريوش المحمص", en: "Brioche Base" }
      ]
    },
    "burger-ranch": {
      temp: "255°C",
      tempAr: "كريمي • صوص رانش",
      tempEn: "Creamy Ranch Signature",
      layers: [
        { top: 0, bot: 74, ar: "عيش بريوش بالسمسم", en: "Sesame Brioche Bun" },
        { top: 26, bot: 61, ar: "صوص رانش + حلقات بصل", en: "Ranch & Onion Rings" },
        { top: 39, bot: 45, ar: "موتزاريلا ستيكس ذهبية", en: "Mozzarella Sticks" },
        { top: 55, bot: 37, ar: "بيف مدخن مقرمش", en: "Smoked Beef" },
        { top: 63, bot: 24, ar: "برجر استافد + شيدر سايح", en: "Stuffed Beef & Cheddar" },
        { top: 76, bot: 12, ar: "طماطم + مخلل + خس", en: "Tomato, Pickles & Lettuce" },
        { top: 88, bot: 0, ar: "قاعدة البريوش المحمص", en: "Brioche Base" }
      ]
    },
    "burger-cheetos": {
      temp: "260°C",
      tempAr: "كرانش • شيتوس وديكسي",
      tempEn: "Crunch • Cheetos & Dixie",
      layers: [
        { top: 0, bot: 69, ar: "عيش بريوش لامع", en: "Glossy Brioche Bun" },
        { top: 31, bot: 55, ar: "قطع شيتوس + حلقة بصل", en: "Crunchy Cheetos & Ring" },
        { top: 45, bot: 42, ar: "موتزاريلا + خس ومخلل", en: "Mozzarella & Pickles" },
        { top: 58, bot: 33, ar: "بيف مدخن + صوص ديكسي", en: "Smoked Beef & Dixie" },
        { top: 67, bot: 21, ar: "برجر استافد مشوي ع الفحم", en: "Charcoal Stuffed Patty" },
        { top: 79, bot: 0, ar: "قاعدة البريوش المحمص", en: "Brioche Base" }
      ]
    },
    "chicken-ranch": {
      temp: "190°C",
      tempAr: "فرايد تشيكن كريسبي ذهبي",
      tempEn: "Golden Crispy Chicken",
      layers: [
        { top: 0, bot: 66, ar: "عيش بريوش بالسمسم", en: "Sesame Brioche Bun" },
        { top: 34, bot: 53, ar: "حلقات بصل + هالبينو + صوصات", en: "Onion Rings & Sauces" },
        { top: 47, bot: 44, ar: "تركي مدخن + شيدر سايح", en: "Smoked Turkey & Cheddar" },
        { top: 56, bot: 29, ar: "فرايد تشيكن كريسبي", en: "Crispy Fried Chicken" },
        { top: 71, bot: 15, ar: "طماطم + خس طازج + رانش", en: "Tomato, Lettuce & Ranch" },
        { top: 85, bot: 0, ar: "قاعدة البريوش المحمص", en: "Brioche Base" }
      ]
    }
  };

  const SHOWCASE_IDS = ["dr-dersh-mix", "burger-lava", "burger-ranch", "burger-cheetos", "chicken-ranch"];

  // Application State
  const state = {
    lang: localStorage.getItem("drdersh_lang") || "ar",
    theme: localStorage.getItem("drdersh_theme") || "dark",
    mode: localStorage.getItem("drdersh_mode") || "delivery", // delivery | pickup
    filter: "all",
    search: "",
    activeCategory: CATEGORIES[0].id,
    isOpen: true,
    nextOpenAr: "",
    nextOpenEn: "",
    cart: loadCart(),
    modal: {
      item: null,
      sizeId: null,
      extras: new Set(),
      qty: 1
    }
  };

  // DOM References
  const els = {
    html: document.documentElement,
    liveStatusDot: document.getElementById("liveStatusDot"),
    liveStatusText: document.getElementById("liveStatusText"),
    closedNoticeBanner: document.getElementById("closedNoticeBanner"),
    closedBannerTitle: document.getElementById("closedBannerTitle"),
    closedBannerSub: document.getElementById("closedBannerSub"),
    drawerClosedNotice: document.getElementById("drawerClosedNotice"),
    drawerClosedTitle: document.getElementById("drawerClosedTitle"),
    drawerClosedDesc: document.getElementById("drawerClosedDesc"),
    langToggle: document.getElementById("langToggle"),
    langLabel: document.getElementById("langLabel"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    modeButtons: document.querySelectorAll(".mode-btn"),
    headerCartCount: document.getElementById("headerCartCount"),
    headerCartTotal: document.getElementById("headerCartTotal"),
    openCartBtn: document.getElementById("openCartBtn"),
    spotlightAddBtn: document.getElementById("spotlightAddBtn"),
    spotlightCard: document.getElementById("spotlightCard"),
    heroBgImg: document.getElementById("heroBgImg"),
    heroSlideTitle: document.getElementById("heroSlideTitle"),
    heroSlideDesc: document.getElementById("heroSlideDesc"),
    heroSliderControls: document.getElementById("heroSliderControls"),
    foodMarqueeTrack: document.getElementById("foodMarqueeTrack"),
    layerStageCard: document.getElementById("layerStageCard"),
    layerDishSwitcher: document.getElementById("layerDishSwitcher"),
    layerTempVal: document.getElementById("layerTempVal"),
    layerDishTitle: document.getElementById("layerDishTitle"),
    layerDishEn: document.getElementById("layerDishEn"),
    layerCountVal: document.getElementById("layerCountVal"),
    layerDishPrice: document.getElementById("layerDishPrice"),
    heroExplodeStack: document.getElementById("heroExplodeStack"),
    layerToggleBtn: document.getElementById("layerToggleBtn"),
    layerToggleIcon: document.getElementById("layerToggleIcon"),
    layerToggleLabel: document.getElementById("layerToggleLabel"),
    layerScrubRange: document.getElementById("layerScrubRange"),
    layerAddToCartBtn: document.getElementById("layerAddToCartBtn"),
    bestsellersStrip: document.getElementById("bestsellersStrip"),
    menuSearch: document.getElementById("menuSearch"),
    clearSearch: document.getElementById("clearSearch"),
    quickFilters: document.getElementById("quickFilters"),
    categoryTabs: document.getElementById("categoryTabs"),
    menuContainer: document.getElementById("menuContainer"),
    mobileCartBar: document.getElementById("mobileCartBar"),
    mobileCartOpenBtn: document.getElementById("mobileCartOpenBtn"),
    mobileCartCount: document.getElementById("mobileCartCount"),
    mobileCartTotal: document.getElementById("mobileCartTotal"),

    // Item Modal
    itemModalBackdrop: document.getElementById("itemModalBackdrop"),
    closeItemModal: document.getElementById("closeItemModal"),
    modalHeroStage: document.getElementById("modalHeroStage"),
    modalExplodeStack: document.getElementById("modalExplodeStack"),
    modalExplodeToggle: document.getElementById("modalExplodeToggle"),
    modalExplodeToggleText: document.getElementById("modalExplodeToggleText"),
    modalItemImg: document.getElementById("modalItemImg"),
    modalItemBadges: document.getElementById("modalItemBadges"),
    modalItemTitle: document.getElementById("modalItemTitle"),
    modalItemSubtitle: document.getElementById("modalItemSubtitle"),
    modalLiveUnitPrice: document.getElementById("modalLiveUnitPrice"),
    modalItemDesc: document.getElementById("modalItemDesc"),
    modalSizesSection: document.getElementById("modalSizesSection"),
    modalSizeOptions: document.getElementById("modalSizeOptions"),
    modalExtrasGrid: document.getElementById("modalExtrasGrid"),
    modalItemNotes: document.getElementById("modalItemNotes"),
    modalQtyMinus: document.getElementById("modalQtyMinus"),
    modalQtyPlus: document.getElementById("modalQtyPlus"),
    modalQtyVal: document.getElementById("modalQtyVal"),
    modalAddToCartBtn: document.getElementById("modalAddToCartBtn"),
    modalAddPrice: document.getElementById("modalAddPrice"),

    // Cart Drawer
    cartDrawerBackdrop: document.getElementById("cartDrawerBackdrop"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    clearCartBtn: document.getElementById("clearCartBtn"),
    drawerSubtitle: document.getElementById("drawerSubtitle"),
    cartEmptyState: document.getElementById("cartEmptyState"),
    emptyBrowseBtn: document.getElementById("emptyBrowseBtn"),
    cartItemsList: document.getElementById("cartItemsList"),
    checkoutForm: document.getElementById("checkoutForm"),
    custName: document.getElementById("custName"),
    custPhone: document.getElementById("custPhone"),
    custAddress: document.getElementById("custAddress"),
    custNotes: document.getElementById("custNotes"),
    addressFieldGroup: document.getElementById("addressFieldGroup"),
    walletInfoBox: document.getElementById("walletInfoBox"),
    copyWalletNumBtn: document.getElementById("copyWalletNumBtn"),
    checkoutError: document.getElementById("checkoutError"),
    cartDrawerFooter: document.getElementById("cartDrawerFooter"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDeliveryFee: document.getElementById("cartDeliveryFee"),
    cartGrandTotal: document.getElementById("cartGrandTotal"),
    instantOrderBtn: document.getElementById("instantOrderBtn"),
    whatsappCheckoutBtn: document.getElementById("whatsappCheckoutBtn"),

    // Receipt Modal
    receiptModalBackdrop: document.getElementById("receiptModalBackdrop"),
    closeReceiptModal: document.getElementById("closeReceiptModal"),
    receiptOrderCode: document.getElementById("receiptOrderCode"),
    receiptDeliveryNote: document.getElementById("receiptDeliveryNote"),
    receiptPreviewText: document.getElementById("receiptPreviewText"),
    receiptWhatsappLink: document.getElementById("receiptWhatsappLink"),
    copyReceiptBtn: document.getElementById("copyReceiptBtn"),

    toast: document.getElementById("toast")
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem("drdersh_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("drdersh_cart", JSON.stringify(state.cart));
    } catch {
      // Ignore storage quota issues
    }
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function formatPrice(amount) {
    return `${amount} ${t("currency")}`;
  }

  function itemName(item) {
    return state.lang === "ar" ? item.nameAr : item.nameEn;
  }

  function itemAltName(item) {
    return state.lang === "ar" ? item.nameEn : item.nameAr;
  }

  function itemDesc(item) {
    return state.lang === "ar" ? item.descAr : item.descEn;
  }

  function catName(cat) {
    return state.lang === "ar" ? cat.nameAr : cat.nameEn;
  }

  function catAltName(cat) {
    return state.lang === "ar" ? cat.nameEn : cat.nameAr;
  }

  function getItemStartingPrice(item) {
    return item.sizes ? item.sizes[0].price : item.price;
  }

  function getItemQtyInCart(itemId) {
    return state.cart
      .filter((entry) => entry.itemId === itemId)
      .reduce((sum, entry) => sum + entry.qty, 0);
  }

  function renderBadgesHtml(badges = []) {
    if (!badges.length) return "";
    return badges
      .map((b) => {
        if (b === "signature") return `<span class="badge badge-signature">${t("badgeSignature")}</span>`;
        if (b === "bestseller") return `<span class="badge badge-bestseller">${t("badgeBestseller")}</span>`;
        if (b === "spicy") return `<span class="badge badge-spicy">${t("badgeSpicy")}</span>`;
        if (b === "diet") return `<span class="badge badge-diet">${t("badgeDiet")}</span>`;
        if (b === "kids") return `<span class="badge badge-kids">${t("badgeKids")}</span>`;
        return "";
      })
      .join("");
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2400);
  }

  /* ========================================================================
     Language, Theme & Order Mode
     ======================================================================== */
  function applyTheme() {
    els.html.setAttribute("data-theme", state.theme);
    els.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("drdersh_theme", state.theme);
  }

  function applyLanguage() {
    const isAr = state.lang === "ar";
    els.html.lang = state.lang;
    els.html.dir = isAr ? "rtl" : "ltr";
    els.langLabel.textContent = isAr ? "EN" : "عربي";
    localStorage.setItem("drdersh_lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = I18N[state.lang][key];
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    els.menuSearch.placeholder = t("searchPlaceholder");
    els.modalItemNotes.placeholder = t("notesPlaceholder");
    els.custName.placeholder = t("namePlaceholder");
    els.custAddress.placeholder = t("addressPlaceholder");
    els.custNotes.placeholder = t("orderNotesPlaceholder");

    renderAll();
  }

  function applyMode() {
    localStorage.setItem("drdersh_mode", state.mode);
    els.modeButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
    const isDelivery = state.mode === "delivery";
    els.addressFieldGroup.classList.toggle("hidden", !isDelivery);
    els.custAddress.required = isDelivery;
    renderCart();
  }

  /* ========================================================================
     Rendering: Animated Food Marquee, Best Sellers, Category Tabs & Menu
     ======================================================================== */
  function renderFoodMarquee() {
    if (!els.foodMarqueeTrack) return;
    const showcaseIds = [
      "dr-dersh-mix",
      "burger-cheese",
      "burger-caramelized",
      "burger-lava",
      "burger-cheetos",
      "burger-ranch",
      "chicken-doritos",
      "chicken-lava",
      "meal-mix-charcoal",
      "diet-mix-charcoal",
      "kids-chicken",
      "crepe-mix-chicken",
      "crepe-mix-meat",
      "wrap-chicken-shawarma",
      "rizo-chicken",
      "fries-beef-cheetos",
      "addon-mozzarella-stick"
    ];
    const dishes = showcaseIds
      .map((id) => ITEMS.find((it) => it.id === id))
      .filter(Boolean);

    const buildCards = () =>
      dishes
        .map(
          (item) => `
            <div class="marquee-dish" data-open-item="${item.id}">
              <img src="${item.image}" alt="${itemName(item)}" loading="lazy" />
              <div class="marquee-dish-cap">${itemName(item)}</div>
            </div>
          `
        )
        .join("");

    // Duplicate track for seamless infinite CSS scroll
    els.foodMarqueeTrack.innerHTML = buildCards() + buildCards();
  }

  let cardRevealObserver = null;
  function observeMenuCardReveals() {
    if (cardRevealObserver) cardRevealObserver.disconnect();
    const cards = els.menuContainer.querySelectorAll(".item-card");
    if (!("IntersectionObserver" in window)) return;
    cardRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("revealed");
            cardRevealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.05 }
    );
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top > window.innerHeight) {
        card.classList.add("reveal-pending");
        cardRevealObserver.observe(card);
      }
    });
  }

  function animateFlyToCart(imgSrc, originEl) {
    const target =
      window.innerWidth <= 680 && !els.mobileCartBar.classList.contains("hidden")
        ? els.mobileCartOpenBtn
        : els.openCartBtn;
    if (!target || !originEl) return;

    const startRect = originEl.getBoundingClientRect();
    const endRect = target.getBoundingClientRect();

    const thumb = document.createElement("img");
    thumb.src = imgSrc;
    thumb.className = "fly-food-thumb";
    thumb.style.left = `${startRect.left + startRect.width / 2 - 27}px`;
    thumb.style.top = `${startRect.top + startRect.height / 2 - 27}px`;
    document.body.appendChild(thumb);

    requestAnimationFrame(() => {
      const dx = endRect.left + endRect.width / 2 - (startRect.left + startRect.width / 2);
      const dy = endRect.top + endRect.height / 2 - (startRect.top + startRect.height / 2);
      thumb.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.28) rotate(20deg)`;
      thumb.style.opacity = "0.2";
    });

    setTimeout(() => {
      thumb.remove();
      target.classList.remove("cart-bounce");
      void target.offsetWidth;
      target.classList.add("cart-bounce");
    }, 640);
  }

  function renderBestSellers() {
    const picks = ITEMS.filter((it) => it.badges && it.badges.includes("bestseller")).slice(0, 8);
    els.bestsellersStrip.innerHTML = picks
      .map((item) => {
        const startPrice = getItemStartingPrice(item);
        const pricePrefix = item.sizes ? (state.lang === "ar" ? "من " : "From ") : "";
        return `
          <article class="mini-card" data-open-item="${item.id}">
            <img src="${item.image}" alt="${itemName(item)}" loading="lazy" />
            <div class="mini-card-info">
              <h4>${itemName(item)}</h4>
              <p class="mini-card-sub">${itemAltName(item)}</p>
              <div class="mini-card-bottom">
                <span class="mini-price">${pricePrefix}${formatPrice(startPrice)}</span>
                <button type="button" class="mini-add" data-quick-open="${item.id}" aria-label="${t("addToCart")}">+</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    return ITEMS.filter((item) => {
      if (state.filter !== "all") {
        if (!item.badges || !item.badges.includes(state.filter)) return false;
      }
      if (q) {
        const haystack = `${item.nameAr} ${item.nameEn} ${item.descAr} ${item.descEn}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCategoryTabs(filteredItems) {
    const counts = {};
    filteredItems.forEach((it) => {
      counts[it.category] = (counts[it.category] || 0) + 1;
    });

    const visibleCats = CATEGORIES.filter((cat) => (counts[cat.id] || 0) > 0);
    if (visibleCats.length && !visibleCats.some((c) => c.id === state.activeCategory)) {
      state.activeCategory = visibleCats[0].id;
    }

    els.categoryTabs.innerHTML = visibleCats
      .map(
        (cat) => `
          <button
            type="button"
            class="cat-tab ${cat.id === state.activeCategory ? "active" : ""}"
            data-cat-target="${cat.id}"
          >
            <span>${cat.icon}</span>
            <span>${catName(cat)}</span>
            <span class="cat-tab-count">${counts[cat.id]}</span>
          </button>
        `
      )
      .join("");
  }

  function renderMenu() {
    const filtered = getFilteredItems();
    renderCategoryTabs(filtered);

    if (!filtered.length) {
      els.menuContainer.innerHTML = `
        <div class="empty-results">
          <span>🍔</span>
          <h3>${t("noResultsTitle")}</h3>
          <p>${t("noResultsDesc")}</p>
          <button type="button" class="btn btn-primary" id="resetFiltersBtn">${t("resetFilters")}</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.search = "";
          state.filter = "all";
          els.menuSearch.value = "";
          els.clearSearch.classList.add("hidden");
          syncFilterChips();
          renderMenu();
        });
      }
      return;
    }

    const grouped = new Map();
    CATEGORIES.forEach((cat) => grouped.set(cat.id, []));
    filtered.forEach((item) => {
      if (grouped.has(item.category)) {
        grouped.get(item.category).push(item);
      }
    });

    const sectionsHtml = [];
    CATEGORIES.forEach((cat) => {
      const catItems = grouped.get(cat.id);
      if (!catItems || !catItems.length) return;

      const cardsHtml = catItems
        .map((item) => {
          const inCartQty = getItemQtyInCart(item.id);
          const priceArea = item.sizes
            ? `
              <div class="size-price-pills">
                ${item.sizes
                  .map(
                    (sz) => `
                      <button
                        type="button"
                        class="size-pill-btn"
                        data-quick-size-item="${item.id}"
                        data-size-id="${sz.id}"
                        title="${t("addToCart")}"
                      >
                        <span class="sz-tag">${state.lang === "ar" ? sz.labelAr : sz.labelEn}</span>
                        <span>${sz.price} ${t("currency")}</span>
                      </button>
                    `
                  )
                  .join("")}
              </div>
            `
            : `<span class="single-price-tag">${formatPrice(item.price)}</span>`;

          const addBtnHtml = !state.isOpen
            ? `<button type="button" class="card-add-btn" data-quick-closed="1">🔒 ${t("closedShort")}</button>`
            : item.sizes
              ? `<button type="button" class="card-add-btn" data-open-item="${item.id}">+ ${t("customize")}</button>`
              : `<button type="button" class="card-add-btn" data-quick-add="${item.id}">+ ${t("addShort")}</button>`;

          const canHoverExplode =
            item.category === "signature" ||
            item.category === "stuffed-burgers" ||
            item.category === "fried-chicken";

          const mediaImgHtml = canHoverExplode
            ? `
              <div class="card-explode-wrap">
                <img src="${item.image}" alt="${itemName(item)}" loading="lazy" />
                <img src="${item.image}" alt="" aria-hidden="true" loading="lazy" />
                <img src="${item.image}" alt="" aria-hidden="true" loading="lazy" />
                <img src="${item.image}" alt="" aria-hidden="true" loading="lazy" />
              </div>
              <span class="card-layers-hint">${t("cardLayersBadge")}</span>
            `
            : `<img src="${item.image}" alt="${itemName(item)}" loading="lazy" />`;

          return `
            <article class="item-card" data-open-item="${item.id}">
              <div class="item-media">
                ${mediaImgHtml}
                <div class="item-badges">${renderBadgesHtml(item.badges)}</div>
                ${inCartQty > 0 ? `<span class="item-in-cart-pill">${inCartQty}</span>` : ""}
              </div>
              <div class="item-body">
                <div>
                  <h3 class="item-title">${itemName(item)}</h3>
                  <span class="item-alt-name">${itemAltName(item)}</span>
                  <p class="item-desc">${itemDesc(item)}</p>
                </div>
                <div class="item-footer">
                  ${priceArea}
                  ${addBtnHtml}
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      sectionsHtml.push(`
        <section class="menu-category-block" id="cat-${cat.id}" data-category-id="${cat.id}">
          <header class="cat-header">
            <div class="cat-header-left">
              <div class="cat-icon-box">${cat.icon}</div>
              <div>
                <h2>${catName(cat)}</h2>
                <span class="cat-header-sub">${catAltName(cat)}</span>
              </div>
            </div>
            <span class="cat-count-pill">${t("itemsCount")(catItems.length)}</span>
          </header>
          <div class="menu-grid">${cardsHtml}</div>
        </section>
      `);
    });

    els.menuContainer.innerHTML = sectionsHtml.join("");
    observeMenuCardReveals();
  }

  function syncFilterChips() {
    els.quickFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.filter === state.filter);
    });
  }

  /* ========================================================================
     Exploded-Layer Interactive Engine (After-style Video Animation)
     ======================================================================== */
  function getItemExplodeLayers(item) {
    if (EXPLODE_PRESETS[item.id]) {
      return EXPLODE_PRESETS[item.id].layers;
    }
    // Dynamically derive layers from real recipe ingredients separated by "+"
    const partsAr = (item.descAr || "").split("+").map((s) => s.trim()).filter(Boolean);
    const partsEn = (item.descEn || "").split("+").map((s) => s.trim()).filter(Boolean);
    const isSandwich =
      item.category === "stuffed-burgers" ||
      item.category === "fried-chicken" ||
      item.category === "signature";

    if (!isSandwich || partsAr.length < 2) {
      return null;
    }

    // Build 6–7 clean top-to-bottom ingredient labels
    const mergedAr = ["عيش بريوش محمص"];
    const mergedEn = ["Toasted Brioche Bun"];
    const bodyPartsAr = partsAr.slice(0, 5);
    const bodyPartsEn = partsEn.slice(0, 5);
    // Prioritize crisp readable labels
    bodyPartsAr.forEach((p, idx) => {
      mergedAr.push(p);
      mergedEn.push(bodyPartsEn[idx] || p);
    });
    mergedAr.push("قاعدة البريوش");
    mergedEn.push("Brioche Base");

    const count = mergedAr.length;
    const step = 100 / count;
    return mergedAr.map((ar, idx) => ({
      top: Number((idx * step).toFixed(1)),
      bot: Number((100 - (idx + 1) * step).toFixed(1)),
      ar,
      en: mergedEn[idx] || ar
    }));
  }

  function renderExplodeStack(containerEl, imageSrc, layers, altText) {
    if (!containerEl || !layers || !layers.length) return;
    const mid = (layers.length - 1) / 2;

    const slicesHtml = layers
      .map((layer, idx) => {
        const offsetY = (idx - mid).toFixed(2);
        const side = idx % 2 === 0 ? "side-right" : "side-left";
        const anchorY = `${((layer.top + (100 - layer.bot)) / 2).toFixed(1)}%`;
        const label = state.lang === "ar" ? layer.ar : layer.en;
        const zIndex = layers.length - idx;

        return `
          <div
            class="explode-slice"
            data-layer-idx="${idx}"
            style="--clip-top:${layer.top}%;--clip-bot:${layer.bot}%;--offset-y:${offsetY};z-index:${zIndex};"
          >
            <img src="${imageSrc}" alt="${idx === 0 ? altText : ""}" draggable="false" />
            <div class="explode-callout ${side}" style="--anchor-y:${anchorY};" data-layer-idx="${idx}">
              <span class="callout-dot"></span>
              <span class="callout-line"></span>
              <span class="callout-pill">${label}</span>
            </div>
          </div>
        `;
      })
      .join("");

    containerEl.innerHTML = slicesHtml;

    // Interactive hover/focus highlight on any slice or label
    containerEl.querySelectorAll("[data-layer-idx]").forEach((el) => {
      const idx = el.getAttribute("data-layer-idx");
      const activate = () => {
        containerEl.classList.add("has-focus");
        containerEl.querySelectorAll(".explode-slice, .explode-callout").forEach((node) => {
          node.classList.toggle("is-active", node.getAttribute("data-layer-idx") === idx);
        });
      };
      const deactivate = () => {
        containerEl.classList.remove("has-focus");
        containerEl.querySelectorAll(".is-active").forEach((node) => node.classList.remove("is-active"));
      };
      el.addEventListener("mouseenter", activate);
      el.addEventListener("mouseleave", deactivate);
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const slice = containerEl.querySelector(`.explode-slice[data-layer-idx="${idx}"]`);
        const already = slice && slice.classList.contains("is-active");
        deactivate();
        if (!already) activate();
      });
    });
  }

  // Hero Exploded Showcase State & Auto-Play Engine
  let showcaseDishId = SHOWCASE_IDS[0];
  let showcaseExplodeVal = 0;
  let showcaseTargetVal = 1;
  let showcaseUserPaused = false;
  let showcaseAutoTimer = null;
  let showcaseAnimFrame = null;

  function setShowcaseExplodeImmediate(val) {
    showcaseExplodeVal = Math.max(0, Math.min(1, val));
    if (els.heroExplodeStack) {
      els.heroExplodeStack.style.setProperty("--explode", showcaseExplodeVal.toFixed(3));
    }
    if (els.layerScrubRange) {
      els.layerScrubRange.value = Math.round(showcaseExplodeVal * 100);
    }
    const isOpen = showcaseExplodeVal > 0.5;
    if (els.layerToggleIcon) els.layerToggleIcon.textContent = isOpen ? "🍔" : "💥";
    if (els.layerToggleLabel) {
      els.layerToggleLabel.textContent = isOpen ? t("stackBtn") : t("explodeBtn");
    }
  }

  function animateShowcaseTo(targetVal, durationMs = 780) {
    cancelAnimationFrame(showcaseAnimFrame);
    const startVal = showcaseExplodeVal;
    const startTime = performance.now();
    showcaseTargetVal = targetVal;

    function tick(now) {
      const p = Math.min(1, (now - startTime) / durationMs);
      // Smooth spring-like easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setShowcaseExplodeImmediate(startVal + (targetVal - startVal) * eased);
      if (p < 1) {
        showcaseAnimFrame = requestAnimationFrame(tick);
      }
    }
    showcaseAnimFrame = requestAnimationFrame(tick);
  }

  function startShowcaseAutoLoop() {
    clearInterval(showcaseAutoTimer);
    // Start by exploding smoothly right after render
    setTimeout(() => {
      if (!showcaseUserPaused) animateShowcaseTo(1, 950);
    }, 650);

    showcaseAutoTimer = setInterval(() => {
      if (showcaseUserPaused) return;
      const next = showcaseTargetVal > 0.5 ? 0 : 1;
      animateShowcaseTo(next, next === 1 ? 950 : 750);
    }, 4200);
  }

  function renderLayerShowcase() {
    if (!els.heroExplodeStack || !els.layerDishSwitcher) return;
    const item = ITEMS.find((it) => it.id === showcaseDishId) || ITEMS[0];
    const preset = EXPLODE_PRESETS[item.id] || EXPLODE_PRESETS["dr-dersh-mix"];
    const layers = preset.layers;

    els.layerDishSwitcher.innerHTML = SHOWCASE_IDS.map((id) => {
      const it = ITEMS.find((x) => x.id === id);
      if (!it) return "";
      return `
        <button
          type="button"
          class="layer-pick-btn ${id === item.id ? "active" : ""}"
          data-showcase-id="${id}"
        >
          ${itemName(it)}
        </button>
      `;
    }).join("");

    if (els.layerTempVal) els.layerTempVal.textContent = preset.temp;
    if (els.layerDishTitle) els.layerDishTitle.textContent = itemName(item);
    if (els.layerDishEn) els.layerDishEn.textContent = itemAltName(item);
    if (els.layerCountVal) els.layerCountVal.textContent = layers.length;
    if (els.layerDishPrice) {
      const p = getItemStartingPrice(item);
      els.layerDishPrice.textContent = item.sizes
        ? `${state.lang === "ar" ? "من " : "From "}${formatPrice(p)}`
        : formatPrice(p);
    }

    renderExplodeStack(els.heroExplodeStack, item.image, layers, itemName(item));
    setShowcaseExplodeImmediate(showcaseExplodeVal);
  }

  /* ========================================================================
     Item Customization Modal
     ======================================================================== */
  let modalExploded = false;
  let modalExplodeTimer = null;

  function setModalExplodeState(exploded) {
    modalExploded = exploded;
    if (els.modalExplodeStack) {
      els.modalExplodeStack.style.setProperty("--explode", exploded ? "1" : "0");
    }
    if (els.modalExplodeToggleText) {
      els.modalExplodeToggleText.textContent = exploded
        ? t("modalStackLabel")
        : t("modalExplodeLabel");
    }
  }

  function openItemModal(itemId, preselectedSizeId = null) {
    const item = ITEMS.find((it) => it.id === itemId);
    if (!item) return;

    state.modal.item = item;
    state.modal.sizeId = item.sizes ? preselectedSizeId || item.sizes[0].id : null;
    state.modal.extras = new Set();
    state.modal.qty = 1;

    els.modalItemBadges.innerHTML = renderBadgesHtml(item.badges);
    els.modalItemTitle.textContent = itemName(item);
    els.modalItemSubtitle.textContent = itemAltName(item);
    els.modalItemDesc.textContent = itemDesc(item);
    els.modalItemNotes.value = "";

    // Build Exploded-Layer Sandwich Anatomy inside Modal Hero
    clearTimeout(modalExplodeTimer);
    const layers = getItemExplodeLayers(item);
    if (layers && els.modalExplodeStack && els.modalHeroStage) {
      els.modalHeroStage.classList.add("modal-hero-explode");
      renderExplodeStack(els.modalExplodeStack, item.image, layers, itemName(item));
      if (els.modalExplodeToggle) els.modalExplodeToggle.classList.remove("hidden");
      setModalExplodeState(false);
      // Auto-explode smoothly right as the modal opens!
      modalExplodeTimer = setTimeout(() => {
        setModalExplodeState(true);
      }, 260);
    } else if (els.modalExplodeStack && els.modalHeroStage) {
      els.modalHeroStage.classList.remove("modal-hero-explode");
      els.modalExplodeStack.innerHTML = `<img id="modalItemImg" src="${item.image}" alt="${itemName(item)}" />`;
      els.modalItemImg = document.getElementById("modalItemImg");
      if (els.modalExplodeToggle) els.modalExplodeToggle.classList.add("hidden");
      setModalExplodeState(false);
    }

    // Sizes
    if (item.sizes) {
      els.modalSizesSection.classList.remove("hidden");
      renderModalSizes();
    } else {
      els.modalSizesSection.classList.add("hidden");
    }

    // Extras
    renderModalExtras();
    updateModalPrice();

    els.itemModalBackdrop.classList.remove("hidden");
    els.itemModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeItemModal() {
    els.itemModalBackdrop.classList.add("hidden");
    els.itemModalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.modal.item = null;
  }

  function renderModalSizes() {
    const item = state.modal.item;
    if (!item || !item.sizes) return;
    els.modalSizeOptions.innerHTML = item.sizes
      .map((sz) => {
        const selected = sz.id === state.modal.sizeId;
        return `
          <label class="size-choice ${selected ? "selected" : ""}" data-modal-size="${sz.id}">
            <input type="radio" name="modalSize" value="${sz.id}" ${selected ? "checked" : ""} />
            <strong>${state.lang === "ar" ? sz.labelAr : sz.labelEn} (${sz.id})</strong>
            <span class="sz-price">${formatPrice(sz.price)}</span>
          </label>
        `;
      })
      .join("");
  }

  function renderModalExtras() {
    els.modalExtrasGrid.innerHTML = EXTRAS.map((ex) => {
      const checked = state.modal.extras.has(ex.id);
      return `
        <label class="extra-choice ${checked ? "checked" : ""}" data-extra-id="${ex.id}">
          <span class="extra-choice-left">
            <input type="checkbox" value="${ex.id}" ${checked ? "checked" : ""} />
            <span>${state.lang === "ar" ? ex.nameAr : ex.nameEn}</span>
          </span>
          <span class="extra-price">+${ex.price} ${t("currency")}</span>
        </label>
      `;
    }).join("");
  }

  function getModalUnitPrice() {
    const item = state.modal.item;
    if (!item) return 0;
    let base = item.price || 0;
    if (item.sizes) {
      const sz = item.sizes.find((s) => s.id === state.modal.sizeId) || item.sizes[0];
      base = sz.price;
    }
    let extrasSum = 0;
    state.modal.extras.forEach((exId) => {
      const ex = EXTRAS.find((e) => e.id === exId);
      if (ex) extrasSum += ex.price;
    });
    return base + extrasSum;
  }

  function updateModalPrice() {
    const unit = getModalUnitPrice();
    const total = unit * state.modal.qty;
    els.modalQtyVal.textContent = state.modal.qty;
    els.modalLiveUnitPrice.textContent = formatPrice(unit);
    els.modalAddPrice.textContent = formatPrice(total);
  }

  /* ========================================================================
     Cart Logic & Rendering
     ======================================================================== */
  function requireStoreOpen() {
    updateLiveOpenStatus();
    if (!state.isOpen) {
      const nextTxt = state.lang === "ar" ? state.nextOpenAr : state.nextOpenEn;
      showToast(t("closedToast")(nextTxt));
      return false;
    }
    return true;
  }

  function addToCart({ itemId, sizeId = null, extraIds = [], notes = "", qty = 1, originEl = null }) {
    if (!requireStoreOpen()) return;
    const item = ITEMS.find((it) => it.id === itemId);
    if (!item) return;

    const sortedExtras = [...extraIds].sort();
    const normalizedNotes = notes.trim();
    const cartKey = `${itemId}__${sizeId || "std"}__${sortedExtras.join(",")}__${normalizedNotes}`;

    let unitPrice = item.price || 0;
    let sizeObj = null;
    if (item.sizes) {
      sizeObj = item.sizes.find((s) => s.id === sizeId) || item.sizes[0];
      unitPrice = sizeObj.price;
    }

    const extrasObjs = sortedExtras
      .map((id) => EXTRAS.find((e) => e.id === id))
      .filter(Boolean);
    extrasObjs.forEach((ex) => {
      unitPrice += ex.price;
    });

    const existing = state.cart.find((c) => c.key === cartKey);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key: cartKey,
        itemId: item.id,
        nameAr: item.nameAr,
        nameEn: item.nameEn,
        image: item.image,
        sizeId: sizeObj ? sizeObj.id : null,
        sizeLabelAr: sizeObj ? sizeObj.labelAr : null,
        sizeLabelEn: sizeObj ? sizeObj.labelEn : null,
        extras: extrasObjs.map((e) => ({ id: e.id, nameAr: e.nameAr, nameEn: e.nameEn, price: e.price })),
        notes: normalizedNotes,
        unitPrice,
        qty
      });
    }

    saveCart();
    renderCart();
    renderMenu();
    if (originEl) animateFlyToCart(item.image, originEl);
    showToast(t("addedToast")(itemName(item)));
  }

  function updateCartItemQty(cartKey, delta) {
    const idx = state.cart.findIndex((c) => c.key === cartKey);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
    renderMenu();
  }

  function removeCartItem(cartKey) {
    state.cart = state.cart.filter((c) => c.key !== cartKey);
    saveCart();
    renderCart();
    renderMenu();
  }

  function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
    renderMenu();
  }

  function getCartTotals() {
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    const subtotal = state.cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    const deliveryFee = state.mode === "delivery" && count > 0 ? INFO.deliveryFee : 0;
    return {
      count,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee
    };
  }

  function renderCart() {
    const { count, subtotal, deliveryFee, total } = getCartTotals();

    els.headerCartCount.textContent = count;
    els.headerCartTotal.textContent = formatPrice(subtotal);
    els.mobileCartCount.textContent = count;
    els.mobileCartTotal.textContent = formatPrice(total);
    els.mobileCartBar.classList.toggle("hidden", count === 0);

    els.drawerSubtitle.textContent = t("itemsCount")(count);
    const hasItems = count > 0;
    els.cartEmptyState.classList.toggle("hidden", hasItems);
    els.checkoutForm.classList.toggle("hidden", !hasItems);
    els.cartDrawerFooter.classList.toggle("hidden", !hasItems);
    els.clearCartBtn.classList.toggle("hidden", !hasItems);

    if (!hasItems) {
      els.cartItemsList.innerHTML = "";
      return;
    }

    els.cartItemsList.innerHTML = state.cart
      .map((entry) => {
        const title = state.lang === "ar" ? entry.nameAr : entry.nameEn;
        const metaParts = [];
        if (entry.sizeId) {
          metaParts.push(state.lang === "ar" ? `الحجم: ${entry.sizeLabelAr}` : `Size: ${entry.sizeLabelEn}`);
        }
        if (entry.extras && entry.extras.length) {
          const exText = entry.extras
            .map((ex) => (state.lang === "ar" ? ex.nameAr : ex.nameEn))
            .join("، ");
          metaParts.push(`+ ${exText}`);
        }
        if (entry.notes) {
          metaParts.push(`📝 ${entry.notes}`);
        }

        return `
          <div class="cart-item">
            <img src="${entry.image}" alt="${title}" />
            <div class="cart-item-info">
              <div class="cart-item-top">
                <h4 class="cart-item-name">${title}</h4>
                <button type="button" class="cart-item-remove" data-remove-key="${encodeURIComponent(entry.key)}" aria-label="Remove">🗑️</button>
              </div>
              ${metaParts.length ? `<p class="cart-item-meta">${metaParts.join(" • ")}</p>` : ""}
              <div class="cart-item-bottom">
                <span class="cart-item-price">${formatPrice(entry.unitPrice * entry.qty)}</span>
                <div class="mini-stepper">
                  <button type="button" data-qty-minus="${encodeURIComponent(entry.key)}">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" data-qty-plus="${encodeURIComponent(entry.key)}">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    els.cartSubtotal.textContent = formatPrice(subtotal);
    els.cartDeliveryFee.textContent =
      state.mode === "delivery" ? formatPrice(deliveryFee) : t("pickupFree");
    els.cartGrandTotal.textContent = formatPrice(total);
  }

  function openCartDrawer() {
    els.checkoutError.classList.add("hidden");
    els.cartDrawerBackdrop.classList.remove("hidden");
    els.cartDrawerBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    els.cartDrawerBackdrop.classList.add("hidden");
    els.cartDrawerBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     Checkout Validation & WhatsApp Receipt Builder
     ======================================================================== */
  function validateCheckoutForm() {
    const name = els.custName.value.trim();
    const phone = els.custPhone.value.trim();
    const address = els.custAddress.value.trim();
    const digits = phone.replace(/\D/g, "");

    let errorMsg = "";
    if (!name) {
      errorMsg = t("errName");
      els.custName.focus();
    } else if (digits.length < 10) {
      errorMsg = t("errPhone");
      els.custPhone.focus();
    } else if (state.mode === "delivery" && !address) {
      errorMsg = t("errAddress");
      els.custAddress.focus();
    }

    if (errorMsg) {
      els.checkoutError.textContent = errorMsg;
      els.checkoutError.classList.remove("hidden");
      return null;
    }

    els.checkoutError.classList.add("hidden");
    const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');
    return {
      name,
      phone,
      address,
      notes: els.custNotes.value.trim(),
      payment: paymentRadio ? paymentRadio.value : "cash"
    };
  }

  function buildOrderReceipt(customer) {
    const { subtotal, deliveryFee, total } = getCartTotals();
    const orderCode = `DR-${Math.floor(1000 + Math.random() * 9000)}`;
    const isDelivery = state.mode === "delivery";
    const payLabel =
      customer.payment === "cash"
        ? "كاش عند الاستلام"
        : `إنستاباي / محفظة إلكترونية (${INFO.phone})`;

    const lines = [
      `🍔 *طلب جديد — مطعم دكتور درش (Dr/ درش)*`,
      `رقم الطلب: #${orderCode}`,
      `نوع الطلب: ${isDelivery ? "🛵 توصيل للمنزل" : "🏪 استلام من الفرع"}`,
      `────────────────────`
    ];

    state.cart.forEach((item, index) => {
      const sizeTxt = item.sizeLabelAr ? ` (${item.sizeLabelAr})` : "";
      lines.push(`${index + 1}. ${item.nameAr}${sizeTxt} × ${item.qty} = ${item.unitPrice * item.qty} ج.م`);
      if (item.extras && item.extras.length) {
        lines.push(`   ➕ إضافات: ${item.extras.map((e) => e.nameAr).join("، ")}`);
      }
      if (item.notes) {
        lines.push(`   📝 ملاحظة: ${item.notes}`);
      }
    });

    lines.push(`────────────────────`);
    lines.push(`المجموع الفرعي: ${subtotal} ج.م`);
    lines.push(`خدمة التوصيل: ${isDelivery ? `${deliveryFee} ج.م` : "مجاناً (استلام من الفرع)"}`);
    lines.push(`*الإجمالي النهائي: ${total} ج.م*`);
    lines.push(`طريقة الدفع: ${payLabel}`);
    lines.push(`────────────────────`);
    lines.push(`👤 الاسم: ${customer.name}`);
    lines.push(`📞 الموبايل: ${customer.phone}`);
    if (isDelivery) {
      lines.push(`📍 العنوان: ${customer.address}`);
    }
    if (customer.notes) {
      lines.push(`💬 ملاحظات: ${customer.notes}`);
    }

    const message = lines.join("\n");
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${INFO.whatsappNumber}&text=${encodeURIComponent(message)}`;
    return { orderCode, message, whatsappUrl };
  }

  function clearSavedCustomer() {
    try {
      localStorage.removeItem("drdersh_customer");
    } catch {
      // ignore
    }
    if (els.custName) els.custName.value = "";
    if (els.custPhone) els.custPhone.value = "";
    if (els.custAddress) els.custAddress.value = "";
    if (els.custNotes) els.custNotes.value = "";
  }

  let currentHeroSlide = 0;
  let heroSlideTimer = null;

  function renderHeroSlide(index) {
    currentHeroSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[currentHeroSlide];
    if (els.heroBgImg && !els.heroBgImg.src.endsWith(slide.image)) {
      els.heroBgImg.classList.add("switching");
      setTimeout(() => {
        els.heroBgImg.src = slide.image;
        els.heroBgImg.classList.remove("switching");
      }, 220);
    }
    if (els.heroSlideTitle) {
      els.heroSlideTitle.textContent = state.lang === "ar" ? slide.titleAr : slide.titleEn;
    }
    if (els.heroSlideDesc) {
      els.heroSlideDesc.textContent = state.lang === "ar" ? slide.descAr : slide.descEn;
    }
    if (els.heroSliderControls) {
      els.heroSliderControls.querySelectorAll(".hero-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentHeroSlide);
      });
    }
  }

  function startHeroSlider() {
    clearInterval(heroSlideTimer);
    heroSlideTimer = setInterval(() => {
      renderHeroSlide(currentHeroSlide + 1);
    }, 5500);
  }

  async function saveOrderToRestaurantSystem(order, customer) {
    const totals = getCartTotals();
    const record = {
      id: order.orderCode,
      createdAt: new Date().toISOString(),
      status: "new", // new | preparing | delivering | completed | cancelled
      mode: state.mode,
      customer: {
        name: customer.name,
        phone: customer.phone,
        address: customer.address || "",
        notes: customer.notes || "",
        payment: customer.payment || "cash"
      },
      items: state.cart.map((it) => ({
        itemId: it.itemId,
        nameAr: it.nameAr,
        nameEn: it.nameEn,
        sizeLabelAr: it.sizeLabelAr || "",
        extras: it.extras || [],
        notes: it.notes || "",
        unitPrice: it.unitPrice,
        qty: it.qty
      })),
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
      message: order.message
    };

    // 1. Save locally so admin.html sees it instantly on this device / tab
    try {
      const existing = JSON.parse(localStorage.getItem("drdersh_orders") || "[]");
      existing.unshift(record);
      localStorage.setItem("drdersh_orders", JSON.stringify(existing.slice(0, 200)));
      if ("BroadcastChannel" in window) {
        const ch = new BroadcastChannel("drdersh_orders_channel");
        ch.postMessage({ type: "NEW_ORDER", order: record });
        ch.close();
      }
    } catch {
      // ignore storage errors
    }

    let cloudSynced = false;
    const sys = INFO.orderSystem || {};

    // 2. Sync to Supabase Live Postgres (uses modern publishable key via apikey header)
    const sbKey = sys.supabasePublishableKey || sys.supabaseAnonKey;
    if (sys.supabaseUrl && sbKey) {
      try {
        const res = await fetch(`${sys.supabaseUrl.replace(/\/$/, "")}/rest/v1/orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: sbKey,
            Prefer: "return=minimal"
          },
          body: JSON.stringify({
            order_code: record.id,
            status: record.status,
            order_mode: record.mode,
            customer_name: record.customer.name,
            customer_phone: record.customer.phone,
            customer_address: record.customer.address,
            customer_notes: record.customer.notes,
            payment_method: record.customer.payment,
            items: record.items,
            subtotal: record.subtotal,
            delivery_fee: record.deliveryFee,
            total: record.total,
            receipt_text: record.message
          })
        });
        if (res.ok) cloudSynced = true;
      } catch {
        // fallback stays saved locally
      }
    }

    // 3. Sync to Firebase Realtime Database if configured
    if (sys.firebaseDbUrl) {
      try {
        const fbBase = sys.firebaseDbUrl.replace(/\/$/, "");
        const res = await fetch(`${fbBase}/orders/${encodeURIComponent(record.id)}.json`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record)
        });
        if (res.ok) cloudSynced = true;
      } catch {
        // ignore
      }
    }

    return { record, cloudSynced };
  }

  async function dispatchSilentWhatsappOrder(order, customer) {
    const cfg = INFO.autoWhatsapp || {};
    let autoDispatched = false;

    // 1. Free CallMeBot silent WhatsApp push directly to restaurant owner (no user redirect!)
    if (cfg.callmebotApiKey && cfg.callmebotApiKey.trim()) {
      const apiUrl =
        `https://api.callmebot.com/whatsapp.php?phone=+${INFO.whatsappNumber}` +
        `&text=${encodeURIComponent(order.message)}` +
        `&apikey=${encodeURIComponent(cfg.callmebotApiKey.trim())}`;
      try {
        await fetch(apiUrl, { mode: "no-cors" });
        autoDispatched = true;
      } catch {
        // Fallback pixel beacon if fetch is restricted
        const img = new Image();
        img.src = apiUrl;
        autoDispatched = true;
      }
    }

    // 2. Optional custom Webhook (Zapier / Make / n8n / Meta WhatsApp Cloud API)
    if (cfg.webhookUrl && cfg.webhookUrl.trim()) {
      try {
        await fetch(cfg.webhookUrl.trim(), {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderCode: order.orderCode,
            mode: state.mode,
            customer,
            items: state.cart,
            totals: getCartTotals(),
            message: order.message,
            timestamp: new Date().toISOString()
          })
        });
        autoDispatched = true;
      } catch {
        // ignore network error
      }
    }

    return autoDispatched;
  }

  function openReceiptModal(order, autoSent = false) {
    els.receiptOrderCode.textContent = `#${order.orderCode}`;
    if (els.receiptDeliveryNote) {
      els.receiptDeliveryNote.textContent = autoSent
        ? t("receiptAutoSent")
        : t("receiptPendingKey");
    }
    els.receiptPreviewText.textContent = order.message;
    els.receiptWhatsappLink.href = order.whatsappUrl;
    els.receiptModalBackdrop.classList.remove("hidden");
    els.receiptModalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeReceiptModal() {
    els.receiptModalBackdrop.classList.add("hidden");
    els.receiptModalBackdrop.setAttribute("aria-hidden", "true");
    if (els.cartDrawerBackdrop.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  /* ========================================================================
     Scrollspy for Category Tabs
     ======================================================================== */
  let scrollTicking = false;
  function handleScrollSpy() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const blocks = document.querySelectorAll(".menu-category-block");
      let currentId = state.activeCategory;
      const offset = 230;
      blocks.forEach((sec) => {
        const top = sec.getBoundingClientRect().top;
        if (top <= offset) {
          currentId = sec.dataset.categoryId;
        }
      });
      if (currentId !== state.activeCategory) {
        state.activeCategory = currentId;
        els.categoryTabs.querySelectorAll(".cat-tab").forEach((tab) => {
          const active = tab.dataset.catTarget === currentId;
          tab.classList.toggle("active", active);
          if (active) {
            tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
        });
      }
      scrollTicking = false;
    });
  }

  /* ========================================================================
     Event Wiring
     ======================================================================== */
  function bindEvents() {
    // Language toggle
    els.langToggle.addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      applyLanguage();
    });

    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    // Order Mode toggles (Header, Mobile Hero, Cart Drawer)
    els.modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        applyMode();
      });
    });

    // Spotlight Dr. Dersh Mix quick-add / open
    els.spotlightAddBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!requireStoreOpen()) return;
      addToCart({ itemId: "dr-dersh-mix", qty: 1, originEl: els.spotlightAddBtn });
    });

    els.spotlightCard.addEventListener("click", () => {
      openItemModal("dr-dersh-mix");
    });

    // Food showcase marquee clicks
    if (els.foodMarqueeTrack) {
      els.foodMarqueeTrack.addEventListener("click", (e) => {
        const dish = e.target.closest("[data-open-item]");
        if (dish) openItemModal(dish.dataset.openItem);
      });
    }

    // Cinematic Exploded Layer Showcase controls
    if (els.layerDishSwitcher) {
      els.layerDishSwitcher.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-showcase-id]");
        if (!btn) return;
        showcaseDishId = btn.dataset.showcaseId;
        renderLayerShowcase();
        setShowcaseExplodeImmediate(0);
        setTimeout(() => animateShowcaseTo(1, 880), 90);
      });
    }

    if (els.layerToggleBtn) {
      els.layerToggleBtn.addEventListener("click", () => {
        showcaseUserPaused = true;
        animateShowcaseTo(showcaseExplodeVal > 0.5 ? 0 : 1, 750);
      });
    }

    if (els.layerScrubRange) {
      els.layerScrubRange.addEventListener("input", (e) => {
        showcaseUserPaused = true;
        cancelAnimationFrame(showcaseAnimFrame);
        setShowcaseExplodeImmediate(Number(e.target.value) / 100);
      });
    }

    if (els.layerAddToCartBtn) {
      els.layerAddToCartBtn.addEventListener("click", () => {
        if (!requireStoreOpen()) return;
        const item = ITEMS.find((it) => it.id === showcaseDishId);
        if (!item) return;
        if (item.sizes) {
          openItemModal(item.id);
        } else {
          addToCart({ itemId: item.id, qty: 1, originEl: els.layerAddToCartBtn });
        }
      });
    }

    if (els.modalExplodeToggle) {
      els.modalExplodeToggle.addEventListener("click", () => {
        setModalExplodeState(!modalExploded);
      });
    }

    // Best Sellers strip delegation
    els.bestsellersStrip.addEventListener("click", (e) => {
      const quickOpen = e.target.closest("[data-quick-open]");
      if (quickOpen) {
        e.stopPropagation();
        const item = ITEMS.find((i) => i.id === quickOpen.dataset.quickOpen);
        if (item && !item.sizes) {
          addToCart({ itemId: item.id, qty: 1 });
        } else if (item) {
          openItemModal(item.id);
        }
        return;
      }
      const card = e.target.closest("[data-open-item]");
      if (card) {
        openItemModal(card.dataset.openItem);
      }
    });

    // Search input
    els.menuSearch.addEventListener("input", (e) => {
      state.search = e.target.value;
      els.clearSearch.classList.toggle("hidden", !state.search);
      renderMenu();
    });

    els.clearSearch.addEventListener("click", () => {
      state.search = "";
      els.menuSearch.value = "";
      els.clearSearch.classList.add("hidden");
      renderMenu();
    });

    // Quick filters
    els.quickFilters.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      state.filter = chip.dataset.filter;
      syncFilterChips();
      renderMenu();
    });

    // Category tabs smooth scroll
    els.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".cat-tab");
      if (!tab) return;
      const targetId = tab.dataset.catTarget;
      state.activeCategory = targetId;
      els.categoryTabs.querySelectorAll(".cat-tab").forEach((b) => {
        b.classList.toggle("active", b === tab);
      });
      const section = document.getElementById(`cat-${targetId}`);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Menu cards delegation + real interactive 3D mouse tilt
    els.menuContainer.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const card = e.target.closest(".item-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = ((0.5 - py) * 11).toFixed(2);
      const ry = ((px - 0.5) * 12).toFixed(2);
      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
      card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    });

    els.menuContainer.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".item-card");
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });

    els.menuContainer.addEventListener("click", (e) => {
      const closedBtn = e.target.closest("[data-quick-closed]");
      if (closedBtn) {
        e.stopPropagation();
        requireStoreOpen();
        return;
      }

      const sizeBtn = e.target.closest("[data-quick-size-item]");
      if (sizeBtn) {
        e.stopPropagation();
        openItemModal(sizeBtn.dataset.quickSizeItem, sizeBtn.dataset.sizeId);
        return;
      }

      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        e.stopPropagation();
        addToCart({ itemId: quickAdd.dataset.quickAdd, qty: 1, originEl: quickAdd });
        return;
      }

      const openTarget = e.target.closest("[data-open-item]");
      if (openTarget) {
        openItemModal(openTarget.dataset.openItem);
      }
    });

    // Item Modal events
    els.closeItemModal.addEventListener("click", closeItemModal);
    els.itemModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.itemModalBackdrop) closeItemModal();
    });

    els.modalSizeOptions.addEventListener("click", (e) => {
      const choice = e.target.closest("[data-modal-size]");
      if (!choice) return;
      state.modal.sizeId = choice.dataset.modalSize;
      renderModalSizes();
      updateModalPrice();
    });

    els.modalExtrasGrid.addEventListener("change", (e) => {
      const cb = e.target;
      if (cb.type !== "checkbox") return;
      if (cb.checked) {
        state.modal.extras.add(cb.value);
      } else {
        state.modal.extras.delete(cb.value);
      }
      cb.closest(".extra-choice").classList.toggle("checked", cb.checked);
      updateModalPrice();
    });

    els.modalQtyMinus.addEventListener("click", () => {
      if (state.modal.qty > 1) {
        state.modal.qty -= 1;
        updateModalPrice();
      }
    });

    els.modalQtyPlus.addEventListener("click", () => {
      state.modal.qty += 1;
      updateModalPrice();
    });

    els.modalAddToCartBtn.addEventListener("click", () => {
      if (!state.modal.item) return;
      if (!requireStoreOpen()) return;
      addToCart({
        itemId: state.modal.item.id,
        sizeId: state.modal.sizeId,
        extraIds: Array.from(state.modal.extras),
        notes: els.modalItemNotes.value,
        qty: state.modal.qty,
        originEl: els.modalAddToCartBtn
      });
      closeItemModal();
    });

    // Cart Drawer open/close
    els.openCartBtn.addEventListener("click", openCartDrawer);
    els.mobileCartOpenBtn.addEventListener("click", openCartDrawer);
    els.closeCartBtn.addEventListener("click", closeCartDrawer);
    els.emptyBrowseBtn.addEventListener("click", () => {
      closeCartDrawer();
      document.getElementById("menuSection").scrollIntoView({ behavior: "smooth" });
    });
    els.cartDrawerBackdrop.addEventListener("click", (e) => {
      if (e.target === els.cartDrawerBackdrop) closeCartDrawer();
    });
    els.clearCartBtn.addEventListener("click", clearCart);

    // Cart items +/- and remove
    els.cartItemsList.addEventListener("click", (e) => {
      const minus = e.target.closest("[data-qty-minus]");
      if (minus) {
        updateCartItemQty(decodeURIComponent(minus.dataset.qtyMinus), -1);
        return;
      }
      const plus = e.target.closest("[data-qty-plus]");
      if (plus) {
        updateCartItemQty(decodeURIComponent(plus.dataset.qtyPlus), 1);
        return;
      }
      const rem = e.target.closest("[data-remove-key]");
      if (rem) {
        removeCartItem(decodeURIComponent(rem.dataset.removeKey));
      }
    });

    // Payment method toggle (show InstaPay/Wallet number 01043018859)
    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        if (els.walletInfoBox) {
          els.walletInfoBox.classList.toggle("hidden", radio.value !== "wallet" || !radio.checked);
        }
      });
    });

    if (els.copyWalletNumBtn) {
      els.copyWalletNumBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(INFO.phone);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = INFO.phone;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showToast(t("walletCopiedToast"));
      });
    }

    // Checkout: Instant In-Page Order (sends silently to restaurant system without leaving site!)
    els.instantOrderBtn.addEventListener("click", async () => {
      if (!requireStoreOpen()) return;
      const customer = validateCheckoutForm();
      if (!customer) return;

      const order = buildOrderReceipt(customer);
      els.instantOrderBtn.disabled = true;
      const origHtml = els.instantOrderBtn.innerHTML;
      els.instantOrderBtn.textContent = `⏳ ${t("sendingOrder")}`;

      const { cloudSynced } = await saveOrderToRestaurantSystem(order, customer);
      const waDispatched = await dispatchSilentWhatsappOrder(order, customer);
      const autoSent = cloudSynced || waDispatched;

      els.instantOrderBtn.disabled = false;
      els.instantOrderBtn.innerHTML = origHtml;

      clearCart();
      clearSavedCustomer();
      closeCartDrawer();
      openReceiptModal(order, autoSent);
    });

    // Checkout: Optional direct WhatsApp app fallback
    els.whatsappCheckoutBtn.addEventListener("click", () => {
      if (!requireStoreOpen()) return;
      const customer = validateCheckoutForm();
      if (!customer) return;
      const order = buildOrderReceipt(customer);
      openReceiptModal(order, false);
      window.open(order.whatsappUrl, "_blank", "noopener,noreferrer");
    });

    // Hero slider dot clicks
    if (els.heroSliderControls) {
      els.heroSliderControls.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-slide]");
        if (!dot) return;
        renderHeroSlide(Number(dot.dataset.slide));
        startHeroSlider();
      });
    }

    // Receipt Modal events
    els.closeReceiptModal.addEventListener("click", closeReceiptModal);
    els.receiptModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.receiptModalBackdrop) closeReceiptModal();
    });

    els.copyReceiptBtn.addEventListener("click", async () => {
      const text = els.receiptPreviewText.textContent;
      try {
        await navigator.clipboard.writeText(text);
        showToast(t("copiedToast"));
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(t("copiedToast"));
      }
    });

    // Escape key closes modals/drawers
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.receiptModalBackdrop.classList.contains("hidden")) {
          closeReceiptModal();
        } else if (!els.itemModalBackdrop.classList.contains("hidden")) {
          closeItemModal();
        } else if (!els.cartDrawerBackdrop.classList.contains("hidden")) {
          closeCartDrawer();
        }
      }
    });

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
  }

  function updateLiveOpenStatus() {
    // Use Egypt local time (Africa/Cairo) for accurate branch opening status
    let day = new Date().getDay();
    let hour = new Date().getHours();
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Cairo",
        weekday: "short",
        hour: "numeric",
        hour12: false
      }).formatToParts(new Date());
      const wk = parts.find((p) => p.type === "weekday")?.value;
      const hr = Number(parts.find((p) => p.type === "hour")?.value);
      const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      if (wk in map && !Number.isNaN(hr)) {
        day = map[wk];
        hour = hr === 24 ? 0 : hr;
      }
    } catch {
      // Fallback to browser local time
    }

    // Sat–Thu: 13:00 -> 03:00 | Friday (day===5): 15:00 -> 03:00
    const openHourToday = day === 5 ? 15 : 13;
    const isOpen = hour >= openHourToday || hour < 3;
    const prevOpen = state.isOpen;
    state.isOpen = isOpen;

    state.nextOpenAr =
      day === 5
        ? "نفتح اليوم الجمعة الساعة 3:00 عصراً"
        : "نفتح اليوم الساعة 1:00 ظهراً";
    state.nextOpenEn =
      day === 5
        ? "Opens today (Friday) at 3:00 PM"
        : "Opens today at 1:00 PM";

    document.body.classList.toggle("store-closed", !isOpen);

    if (els.liveStatusText && els.liveStatusDot) {
      els.liveStatusText.textContent = isOpen
        ? t("openNow")
        : `${t("closedShort")} • ${state.lang === "ar" ? state.nextOpenAr : state.nextOpenEn}`;
      els.liveStatusDot.style.background = isOpen ? "var(--success)" : "var(--danger)";
      els.liveStatusDot.style.animation = isOpen ? "" : "none";
    }

    if (els.closedNoticeBanner) {
      els.closedNoticeBanner.classList.toggle("hidden", isOpen);
      if (els.closedBannerTitle) {
        els.closedBannerTitle.textContent = t("closedBannerTitle");
      }
      if (els.closedBannerSub) {
        const nextTxt = state.lang === "ar" ? state.nextOpenAr : state.nextOpenEn;
        els.closedBannerSub.textContent = `${nextTxt} • ${t("hoursShort")}`;
      }
    }

    if (els.drawerClosedNotice) {
      els.drawerClosedNotice.classList.toggle("hidden", isOpen);
      if (els.drawerClosedTitle) {
        els.drawerClosedTitle.textContent = `🔒 ${t("closedBannerTitle")}`;
      }
      if (els.drawerClosedDesc) {
        const nextTxt = state.lang === "ar" ? state.nextOpenAr : state.nextOpenEn;
        els.drawerClosedDesc.textContent = `${nextTxt} • ${t("hoursShort")}`;
      }
    }

    if (els.instantOrderBtn) {
      els.instantOrderBtn.disabled = !isOpen;
    }
    if (els.whatsappCheckoutBtn) {
      els.whatsappCheckoutBtn.disabled = !isOpen;
    }
    if (els.modalAddToCartBtn) {
      els.modalAddToCartBtn.disabled = !isOpen;
    }
    if (els.spotlightAddBtn) {
      els.spotlightAddBtn.disabled = !isOpen;
    }
    if (els.layerAddToCartBtn) {
      els.layerAddToCartBtn.disabled = !isOpen;
    }

    if (prevOpen !== isOpen && els.menuContainer && els.menuContainer.children.length > 0) {
      renderMenu();
    }
  }

  function renderAll() {
    updateLiveOpenStatus();
    renderHeroSlide(currentHeroSlide);
    renderFoodMarquee();
    renderLayerShowcase();
    renderBestSellers();
    renderMenu();
    renderCart();
  }

  // Initialize (always start with clean blank customer form)
  clearSavedCustomer();
  applyTheme();
  applyMode();
  bindEvents();
  applyLanguage();
  startHeroSlider();
  startShowcaseAutoLoop();
  setInterval(updateLiveOpenStatus, 30000);
})();
