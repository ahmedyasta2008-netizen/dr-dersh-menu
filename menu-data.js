// Complete Menu Dataset for Dr / درش (Burger & Crispy)
// Extracted directly from المنيوو.pdf

window.RESTAURANT_INFO = {
  nameAr: "دكتور درش",
  nameEn: "Dr. Dersh",
  taglineAr: "برجر استافد مشوي على الفحم & فرايد تشيكن مقرمش",
  taglineEn: "Charcoal-Grilled Stuffed Burger & Crispy Chicken",
  phone: "01043018859",
  whatsappNumber: "201043018859",
  // Automatic Silent WhatsApp Delivery (customer stays inside the website!):
  // 1) Free CallMeBot: add CallMeBot to 01043018859 WhatsApp & send "I allow callmebot to send me messages",
  //    then paste the 6-digit apikey below.
  // 2) Or paste any Webhook URL (Make / Zapier / n8n / WhatsApp Cloud API).
  autoWhatsapp: {
    callmebotApiKey: "",
    webhookUrl: ""
  },
  // Restaurant Cloud Order System (Live Supabase Backend!)
  orderSystem: {
    supabaseUrl: "https://kohnhmnbsgkvynhkqhva.supabase.co",
    supabasePublishableKey: "sb_publishable_n2bmKYTI59yhpIJF_07SpA_RXwTJPcv",
    vapidPublicKey: "BDEfALgUIEGxolk_IgRtiOjz0xKN7kJzNgShMXKPPkDFXHbmOQqfCNMxKE8aCHxo0kB01yPCnQuG8asvWXsbJU4",
    pushFunctionUrl: "https://kohnhmnbsgkvynhkqhva.supabase.co/functions/v1/send-order-push",
    firebaseDbUrl: ""
  },
  addressAr: "ش متفرع من شارع الخليج بجوار معرض هارلي — طهطا، سوهاج",
  addressEn: "Branch St. off El-Khaleeg St., next to Harley Showroom — Tahta, Sohag",
  mapsUrl: "https://maps.google.com/maps/search/QFGW%2BC6W%2C%20Tahta%2C%20Sohag%20Governorate%201743272%2C%20Egypt/@26.775950539430195,31.49542059749365,17z?hl=en",
  hoursAr: "السبت – الخميس: 1 ظهراً – 3 فجراً | الجمعة: 3 عصراً – 3 فجراً",
  hoursEn: "Sat – Thu: 1:00 PM – 3:00 AM | Fri: 3:00 PM – 3:00 AM",
  deliveryTimeAr: "30 - 45 دقيقة",
  deliveryTimeEn: "30 - 45 mins",
  deliveryFee: 15,
  currencyAr: "ج.م",
  currencyEn: "EGP"
};

window.MENU_EXTRAS = [
  { id: "extra-fried", nameAr: "قطعة فرايد", nameEn: "Fried Chicken Piece", price: 40 },
  { id: "extra-stuffed", nameAr: "قطعة استافد", nameEn: "Stuffed Burger Patty", price: 45 },
  { id: "extra-smash", nameAr: "قطعة سماش", nameEn: "Smash Burger Patty", price: 40 },
  { id: "extra-onion-rings", nameAr: "حلقات بصل", nameEn: "Onion Rings", price: 10 },
  { id: "extra-mozzarella", nameAr: "صابع موتزاريلا", nameEn: "Mozzarella Stick", price: 10 },
  { id: "extra-smoked-turkey", nameAr: "تركي مدخن", nameEn: "Smoked Turkey", price: 10 },
  { id: "extra-fries", nameAr: "بطاطس", nameEn: "French Fries", price: 20 },
  { id: "extra-cheddar-fries", nameAr: "بطاطس شيدر", nameEn: "Cheddar Fries", price: 30 },
  { id: "extra-coleslaw", nameAr: "كولسلو", nameEn: "Coleslaw", price: 25 },
  { id: "extra-jalapeno", nameAr: "هالبينو", nameEn: "Jalapeño", price: 10 },
  { id: "extra-bread", nameAr: "عيش", nameEn: "Extra Bun / Bread", price: 10 }
];

window.MENU_CATEGORIES = [
  {
    id: "signature",
    nameAr: "سبيشيال دكتور درش",
    nameEn: "Dr. Dersh Special",
    icon: "👑",
    image: "assets/cutouts/hero-burger.png"
  },
  {
    id: "stuffed-burgers",
    nameAr: "برجر الاستافد",
    nameEn: "Stuffed Burgers",
    icon: "🍔",
    image: "assets/cutouts/stuffed-burger.png"
  },
  {
    id: "fried-chicken",
    nameAr: "فرايد تشيكن",
    nameEn: "Fried Chicken",
    icon: "🍗",
    image: "assets/cutouts/fried-chicken.png"
  },
  {
    id: "grilled-meals",
    nameAr: "وجبات مشوية",
    nameEn: "Grilled Meals",
    icon: "🔥",
    image: "assets/cutouts/grilled-meals.png"
  },
  {
    id: "diet-meals",
    nameAr: "وجبات الدايت",
    nameEn: "Diet Meals",
    icon: "🥗",
    image: "assets/cutouts/grilled-meals.png"
  },
  {
    id: "kids-meals",
    nameAr: "وجبات الأطفال",
    nameEn: "Kids Meals",
    icon: "🧸",
    image: "assets/cutouts/fried-chicken.png"
  },
  {
    id: "chicken-crepes",
    nameAr: "كريبات الفراخ",
    nameEn: "Chicken Crêpes",
    icon: "🌯",
    image: "assets/cutouts/crepe-wrap.png"
  },
  {
    id: "beef-crepes",
    nameAr: "كريبات البيف",
    nameEn: "Beef Crêpes",
    icon: "🥩",
    image: "assets/cutouts/crepe-wrap.png"
  },
  {
    id: "mix-crepes",
    nameAr: "كريبات المكس",
    nameEn: "Mix Crêpes",
    icon: "✨",
    image: "assets/cutouts/crepe-wrap.png"
  },
  {
    id: "wraps",
    nameAr: "الملفوف",
    nameEn: "Wraps & Rolls",
    icon: "🥙",
    image: "assets/cutouts/crepe-wrap.png"
  },
  {
    id: "rizo",
    nameAr: "الريزو",
    nameEn: "Rizo",
    icon: "🍚",
    image: "assets/cutouts/rizo-fries.png"
  },
  {
    id: "fries",
    nameAr: "الفرايز",
    nameEn: "Loaded Fries",
    icon: "🍟",
    image: "assets/cutouts/rizo-fries.png"
  },
  {
    id: "extras",
    nameAr: "الإضافات",
    nameEn: "Extras & Sides",
    icon: "➕",
    image: "assets/cutouts/rizo-fries.png"
  }
];

window.MENU_ITEMS = [
  // 1. DR. DERSH SIGNATURE
  {
    id: "dr-dersh-mix",
    category: "signature",
    nameAr: "مكس دكتور درش",
    nameEn: "Dr. Dersh Mix",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص رانش + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + ranch sauce + pickles + tomato + lettuce",
    price: 185,
    image: "assets/cutouts/dr-dersh-mix.png",
    badges: ["bestseller", "signature"]
  },

  // 2. STUFFED BURGER SANDWICHES (S / D)
  {
    id: "burger-ranch",
    category: "stuffed-burgers",
    nameAr: "برجر رانش",
    nameEn: "Burger Ranch",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص رانش + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + ranch sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 180 }
    ],
    image: "assets/cutouts/burger-ranch.png",
    badges: ["bestseller"]
  },
  {
    id: "burger-texas",
    category: "stuffed-burgers",
    nameAr: "برجر تكساس",
    nameEn: "Burger Texas",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص تكساس + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + Texas sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 180 }
    ],
    image: "assets/cutouts/burger-texas.png",
    badges: []
  },
  {
    id: "burger-sweet-chili",
    category: "stuffed-burgers",
    nameAr: "برجر سويت تشيلي",
    nameEn: "Burger Sweet Chili",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص سويت تشيلي + هالبينو + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + sweet chili sauce + jalapeño + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 180 }
    ],
    image: "assets/cutouts/burger-sweet-chili.png",
    badges: ["spicy"]
  },
  {
    id: "burger-lava",
    category: "stuffed-burgers",
    nameAr: "برجر لافا",
    nameEn: "Burger Lava",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص فاير + هالبينو + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + fire lava sauce + jalapeño + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 135 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 185 }
    ],
    image: "assets/cutouts/burger-lava.png",
    badges: ["bestseller", "spicy"]
  },
  {
    id: "burger-bbq",
    category: "stuffed-burgers",
    nameAr: "برجر باربيكيو",
    nameEn: "Burger BBQ",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص باربيكيو + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + smoky BBQ sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 180 }
    ],
    image: "assets/cutouts/burger-bbq.png",
    badges: []
  },
  {
    id: "burger-mushroom",
    category: "stuffed-burgers",
    nameAr: "برجر مشروم",
    nameEn: "Burger Mushroom",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص باربيكيو + مشروم + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + BBQ sauce + sautéed mushrooms + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 135 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 185 }
    ],
    image: "assets/cutouts/burger-mushroom.png",
    badges: []
  },
  {
    id: "burger-cheetos",
    category: "stuffed-burgers",
    nameAr: "برجر شيتوس",
    nameEn: "Burger Cheetos",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + صوص ديكسي + قطع شيتوس مقرمشة + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + Dixie sauce + crunchy Cheetos + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 135 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 185 }
    ],
    image: "assets/cutouts/burger-cheetos.png",
    badges: ["bestseller"]
  },
  {
    id: "burger-cheese",
    category: "stuffed-burgers",
    nameAr: "برجر تشيز",
    nameEn: "Burger Cheese",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + جبنة سايحة + قطع رومي + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + melted cheese + roumi cheese + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 135 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 185 }
    ],
    image: "assets/cutouts/burger-cheese.png",
    badges: []
  },
  {
    id: "burger-caramelized",
    category: "stuffed-burgers",
    nameAr: "برجر كرامليز",
    nameEn: "Burger Caramelized",
    descAr: "قطعة برجر الاستافد المشوي على الفحم + موتزاريلا ستيكس + حلقة بصل + بيف مدخن + شيدر + بيروني + بوسطن + بصل مكرمل + خيار مخلل + طماطم + خس",
    descEn: "Charcoal-grilled stuffed beef patty + mozzarella sticks + onion ring + smoked beef + cheddar + pepperoni + Boston sauce + caramelized onions + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 135 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 185 }
    ],
    image: "assets/cutouts/burger-caramelized.png",
    badges: []
  },

  // 3. FRIED CHICKEN SANDWICHES (S / D)
  {
    id: "chicken-ranch",
    category: "fried-chicken",
    nameAr: "تشيكن رانش",
    nameEn: "Chicken Ranch",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص رانش + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + ranch sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 120 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 160 }
    ],
    image: "assets/cutouts/fried-chicken.png",
    badges: ["bestseller"]
  },
  {
    id: "chicken-texas",
    category: "fried-chicken",
    nameAr: "تشيكن تكساس",
    nameEn: "Chicken Texas",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص تكساس + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + Texas sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 120 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 160 }
    ],
    image: "assets/cutouts/fried-chicken.png",
    badges: []
  },
  {
    id: "chicken-sweet-chili",
    category: "fried-chicken",
    nameAr: "تشيكن سويت تشيلي",
    nameEn: "Chicken Sweet Chili",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص سويت تشيلي + هالبينو + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + sweet chili sauce + jalapeño + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 120 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 160 }
    ],
    image: "assets/cutouts/chicken-lava.png",
    badges: ["spicy"]
  },
  {
    id: "chicken-lava",
    category: "fried-chicken",
    nameAr: "تشيكن لافا",
    nameEn: "Chicken Lava",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص فاير + هالبينو + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + fire sauce + jalapeño + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 125 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 165 }
    ],
    image: "assets/cutouts/chicken-lava.png",
    badges: ["spicy"]
  },
  {
    id: "chicken-bbq",
    category: "fried-chicken",
    nameAr: "تشيكن باربيكيو",
    nameEn: "Chicken BBQ",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص باربيكيو + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + smoky BBQ sauce + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 120 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 160 }
    ],
    image: "assets/cutouts/fried-chicken.png",
    badges: []
  },
  {
    id: "chicken-mushroom",
    category: "fried-chicken",
    nameAr: "تشيكن مشروم",
    nameEn: "Chicken Mushroom",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص باربيكيو + مشروم + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + BBQ sauce + mushrooms + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 125 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 165 }
    ],
    image: "assets/cutouts/fried-chicken.png",
    badges: []
  },
  {
    id: "chicken-doritos",
    category: "fried-chicken",
    nameAr: "تشيكن دوريتوس",
    nameEn: "Chicken Doritos",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + صوص ديكسي + قطع دوريتوس مقرمشة + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + Dixie sauce + crunchy Doritos + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 125 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 165 }
    ],
    image: "assets/cutouts/chicken-doritos.png",
    badges: ["bestseller"]
  },
  {
    id: "chicken-cheese",
    category: "fried-chicken",
    nameAr: "تشيكن تشيز",
    nameEn: "Chicken Cheese",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + جبنة سايحة + قطع رومي + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + melted cheese + roumi cheese + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 175 }
    ],
    image: "assets/cutouts/chicken-cheese.png",
    badges: []
  },
  {
    id: "chicken-salami",
    category: "fried-chicken",
    nameAr: "تشيكن سلامي",
    nameEn: "Chicken Salami",
    descAr: "قطعة فرايد تشيكن مقرمشة + موتزاريلا ستيكس + حلقة بصل + تركي مدخن + شيدر + بيروني + بوسطن + بصل مكرمل + خيار مخلل + طماطم + خس",
    descEn: "Crispy fried chicken + mozzarella sticks + onion ring + smoked turkey + cheddar + pepperoni + Boston sauce + caramelized onions + pickles + tomato + lettuce",
    sizes: [
      { id: "S", labelAr: "سنجل", labelEn: "Single", price: 130 },
      { id: "D", labelAr: "دبل", labelEn: "Double", price: 175 }
    ],
    image: "assets/cutouts/burger-caramelized.png",
    badges: []
  },

  // 4. GRILLED MEALS (وجبات مشوية)
  {
    id: "meal-mix-charcoal",
    category: "grilled-meals",
    nameAr: "مكس فحم",
    nameEn: "Mix Charcoal",
    descAr: "كفتة + سجق + شيش + تندوري + صدور دجاج مشوية + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Kofta + sausage + shish + tandoori + grilled chicken breast + rice + bread + sauce + pickles + fries",
    price: 160,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: ["bestseller"]
  },
  {
    id: "meal-tandoori-charcoal",
    category: "grilled-meals",
    nameAr: "تندوري فحم",
    nameEn: "Tandoori Charcoal",
    descAr: "تندوري مشوي + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Charcoal tandoori chicken + rice + bread + sauce + pickles + fries",
    price: 150,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: []
  },
  {
    id: "meal-shish-charcoal",
    category: "grilled-meals",
    nameAr: "شيش فحم",
    nameEn: "Shish Charcoal",
    descAr: "شيش مشوي + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Charcoal shish tawook + rice + bread + sauce + pickles + fries",
    price: 150,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: []
  },
  {
    id: "meal-grilled-breast",
    category: "grilled-meals",
    nameAr: "مشوي صدور",
    nameEn: "Grilled Chicken Breast",
    descAr: "صدور دجاج مشوية + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Grilled chicken breast + rice + bread + sauce + pickles + fries",
    price: 150,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: []
  },
  {
    id: "meal-kofta-charcoal",
    category: "grilled-meals",
    nameAr: "كفتة فحم",
    nameEn: "Kofta Charcoal",
    descAr: "كفتة مشوية + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Charcoal-grilled kofta + rice + bread + sauce + pickles + fries",
    price: 150,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: []
  },
  {
    id: "meal-fried-chicken",
    category: "grilled-meals",
    nameAr: "وجبة فرايد تشيكن",
    nameEn: "Fried Chicken Meal",
    descAr: "فرايد تشيكن + أرز + عيش + صوص + مخلل + بطاطس",
    descEn: "Crispy fried chicken + rice + bread + sauce + pickles + fries",
    price: 150,
    image: "assets/cutouts/fried-chicken.png",
    badges: []
  },

  // 5. DIET MEALS (وجبات الدايت)
  {
    id: "diet-mix-charcoal",
    category: "diet-meals",
    nameAr: "مكس فحم دايت",
    nameEn: "Diet Mix Charcoal",
    descAr: "كفتة + سجق + شيش + تندوري + صدور دجاج مشوية + أرز + عيش توست + سلطة دايت + عصير دايت",
    descEn: "Kofta + sausage + shish + tandoori + grilled chicken breast + rice + toast + diet salad + diet juice",
    price: 165,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: ["diet"]
  },
  {
    id: "diet-tandoori",
    category: "diet-meals",
    nameAr: "تندوري فحم دايت",
    nameEn: "Diet Tandoori Charcoal",
    descAr: "تندوري مشوي + أرز + عيش توست + سلطة دايت + عصير دايت",
    descEn: "Grilled tandoori + rice + toast + diet salad + diet juice",
    price: 155,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: ["diet"]
  },
  {
    id: "diet-shish",
    category: "diet-meals",
    nameAr: "شيش فحم دايت",
    nameEn: "Diet Shish Charcoal",
    descAr: "شيش مشوي + أرز + عيش توست + سلطة دايت + عصير دايت",
    descEn: "Grilled shish tawook + rice + toast + diet salad + diet juice",
    price: 155,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: ["diet"]
  },
  {
    id: "diet-grilled-breast",
    category: "diet-meals",
    nameAr: "مشوي صدور دايت",
    nameEn: "Diet Grilled Chicken Breast",
    descAr: "صدور دجاج مشوية + أرز + عيش توست + سلطة دايت + عصير دايت",
    descEn: "Grilled chicken breast + rice + toast + diet salad + diet juice",
    price: 155,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: ["diet"]
  },
  {
    id: "diet-kofta",
    category: "diet-meals",
    nameAr: "كفتة فحم دايت",
    nameEn: "Diet Kofta Charcoal",
    descAr: "كفتة مشوية + أرز + عيش توست + سلطة دايت + عصير دايت",
    descEn: "Charcoal-grilled kofta + rice + toast + diet salad + diet juice",
    price: 155,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: ["diet"]
  },

  // 6. KIDS MEALS (وجبات الأطفال)
  {
    id: "kids-chicken",
    category: "kids-meals",
    nameAr: "تشيكن شيلدرن",
    nameEn: "Chicken Children",
    descAr: "تشيكن + عيش + بطاطس + صوص + كاتشب + لعبة أطفال",
    descEn: "Crispy chicken + bun + fries + sauce + ketchup + kids toy",
    price: 130,
    image: "assets/cutouts/kids-meal-3d.png",
    badges: ["kids"]
  },
  {
    id: "kids-beef",
    category: "kids-meals",
    nameAr: "بيف شيلدرن",
    nameEn: "Beef Children",
    descAr: "بيف + عيش + بطاطس + صوص + كاتشب + لعبة أطفال",
    descEn: "Beef burger + bun + fries + sauce + ketchup + kids toy",
    price: 135,
    image: "assets/cutouts/kids-meal-3d.png",
    badges: ["kids"]
  },
  {
    id: "kids-nuggets",
    category: "kids-meals",
    nameAr: "ناجتس شيلدرن",
    nameEn: "Nuggets Children",
    descAr: "ناجتس + عيش + بطاطس + صوص + كاتشب + لعبة أطفال",
    descEn: "Crispy nuggets + bun + fries + sauce + ketchup + kids toy",
    price: 135,
    image: "assets/cutouts/kids-meal-3d.png",
    badges: ["kids"]
  },

  // 7. CHICKEN CREPES (كريبات الفراخ)
  {
    id: "crepe-chicken-shawarma",
    category: "chicken-crepes",
    nameAr: "كريب شاورما فراخ",
    nameEn: "Chicken Shawarma Crêpe",
    descAr: "كريب مقرمش محشي شاورما فراخ متبلة + موتزاريلا + صوصات دكتور درش المميزة",
    descEn: "Crispy toasted crêpe stuffed with spiced chicken shawarma, melted mozzarella & signature sauces",
    price: 105,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-shish",
    category: "chicken-crepes",
    nameAr: "كريب شيش",
    nameEn: "Shish Tawook Crêpe",
    descAr: "كريب مقرمش بقطع الشيش طاووق المشوي على الفحم + جبنة سايحة وصوص",
    descEn: "Charcoal-grilled shish tawook crêpe with melted cheese & signature sauce",
    price: 105,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-chicken-lava",
    category: "chicken-crepes",
    nameAr: "كريب تشيكن لافا",
    nameEn: "Chicken Lava Crêpe",
    descAr: "كريب فراخ مقرمشة مع صوص اللافا الحار وهالبينو وجبنة سايحة",
    descEn: "Crispy chicken crêpe with fiery lava sauce, jalapeños & melted cheese",
    price: 105,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: ["spicy"]
  },
  {
    id: "crepe-tandoori",
    category: "chicken-crepes",
    nameAr: "كريب تندوري",
    nameEn: "Tandoori Crêpe",
    descAr: "كريب دجاج تندوري مشوي بالتتبيلة الخاصة مع جبن وصوص",
    descEn: "Spiced charcoal tandoori chicken crêpe with melted cheese & sauce",
    price: 105,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-grilled-breast",
    category: "chicken-crepes",
    nameAr: "كريب صدور فراخ مشوية",
    nameEn: "Grilled Chicken Breast Crêpe",
    descAr: "صدور دجاج مشوية على الفحم داخل كريب مقرمش مع موتزاريلا وصوص",
    descEn: "Charcoal-grilled chicken breast wrapped in crispy crêpe with mozzarella",
    price: 105,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-chicken-supreme",
    category: "chicken-crepes",
    nameAr: "كريب تشيكن سوبريم",
    nameEn: "Chicken Supreme Crêpe",
    descAr: "فراخ سوبريم مقرمشة مع شيدر وموتزاريلا وتركي مدخن وصوص رانش",
    descEn: "Crispy supreme chicken with smoked turkey, cheddar, mozzarella & ranch",
    price: 110,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-super-crunchy",
    category: "chicken-crepes",
    nameAr: "كريب سوبر كرانشي",
    nameEn: "Super Crunchy Crêpe",
    descAr: "استربس كرانشي مقرمش زيادة مع جبنة سايحة وبطاطس وصوصات",
    descEn: "Extra-crispy chicken strips with melted cheese, fries & sauces",
    price: 110,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: ["bestseller"]
  },
  {
    id: "crepe-crunch-juicy",
    category: "chicken-crepes",
    nameAr: "كريب كرانش جوسي",
    nameEn: "Crunch Juicy Crêpe",
    descAr: "توليفة مقرمشة غرقانة صوص شيدر ورانش مع فراخ كرانشي طازجة",
    descEn: "Crispy chicken drenched in juicy cheddar & ranch sauces inside golden crêpe",
    price: 110,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-mix-chicken",
    category: "chicken-crepes",
    nameAr: "كريب مكس فراخ",
    nameEn: "Mix Chicken Crêpe",
    descAr: "تشكيلة غنية من الشاورما والشيش والكرانشي مع الجبنة السايحة وصوصات دكتور درش",
    descEn: "Loaded chicken medley (shawarma, shish & crispy) with melted cheese & sauces",
    price: 130,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: ["bestseller"]
  },

  // 8. BEEF CREPES (كريبات البيف)
  {
    id: "crepe-stuffed-charcoal",
    category: "beef-crepes",
    nameAr: "كريب استافد فحم",
    nameEn: "Stuffed Charcoal Beef Crêpe",
    descAr: "برجر استافد مشوي على الفحم داخل كريب مقرمش مع شيدر وموتزاريلا وصوصات",
    descEn: "Charcoal-grilled stuffed burger inside a crispy crêpe with melted cheeses",
    price: 110,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: ["bestseller"]
  },
  {
    id: "crepe-kofta-charcoal",
    category: "beef-crepes",
    nameAr: "كريب كفتة فحم",
    nameEn: "Charcoal Kofta Crêpe",
    descAr: "كفتة مشوية على الفحم مع طحينة وجبن ومخلل داخل كريب مقرمش",
    descEn: "Charcoal-grilled kofta with melted cheese & sauces in crispy crêpe",
    price: 100,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-sausage-charcoal",
    category: "beef-crepes",
    nameAr: "كريب سجق فحم",
    nameEn: "Charcoal Sausage Crêpe",
    descAr: "سجق شرقي مشوي على الفحم مع فلفل وجبنة سايحة وصوص خاص",
    descEn: "Charcoal-grilled Oriental sausage with peppers, melted cheese & sauce",
    price: 90,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-hotdog-charcoal",
    category: "beef-crepes",
    nameAr: "كريب سوسيس فحم",
    nameEn: "Charcoal Hot Dog Crêpe",
    descAr: "سوسيس مشوي على الفحم مع شيدر وكاتشب ومستردة في كريب مقرمش",
    descEn: "Charcoal-grilled hot dog with melted cheddar & sauces in crispy crêpe",
    price: 80,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-mix-meat",
    category: "beef-crepes",
    nameAr: "كريب مكس لحوم فحم",
    nameEn: "Mix Charcoal Meat Crêpe",
    descAr: "مكس فاخر من الاستافد والكفتة والسجق المشوي على الفحم مع الجبن والصوصات",
    descEn: "Loaded charcoal meat mix (stuffed beef, kofta & sausage) with melted cheese",
    price: 130,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: ["bestseller"]
  },

  // 9. MIX CREPES (كريبات المكس)
  {
    id: "crepe-fried-fries",
    category: "mix-crepes",
    nameAr: "كريب فرايد آند فرايز",
    nameEn: "Fried & Fries Crêpe",
    descAr: "فرايد تشيكن مقرمش مع بطاطس مقلية وجبنة سايحة وصوصات",
    descEn: "Crispy fried chicken + golden fries + melted cheese & sauces",
    price: 85,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-shish-fries",
    category: "mix-crepes",
    nameAr: "كريب شيش آند فرايز",
    nameEn: "Shish & Fries Crêpe",
    descAr: "شيش طاووق مشوي على الفحم مع بطاطس مقرمشة وجبنة سايحة",
    descEn: "Grilled shish tawook + golden fries + melted cheese & sauce",
    price: 80,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-tandoori-fries",
    category: "mix-crepes",
    nameAr: "كريب تندوري آند فرايز",
    nameEn: "Tandoori & Fries Crêpe",
    descAr: "دجاج تندوري مشوي مع بطاطس مقرمشة وجبنة وصوص",
    descEn: "Grilled tandoori chicken + crispy fries + cheese & sauce",
    price: 80,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-kofta-fries",
    category: "mix-crepes",
    nameAr: "كريب كفتة آند فرايز",
    nameEn: "Kofta & Fries Crêpe",
    descAr: "كفتة فحم مع بطاطس مقرمشة وجبنة سايحة وصوص",
    descEn: "Charcoal kofta + crispy fries + cheese & sauce",
    price: 70,
    image: "assets/cutouts/beef-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-shawarma-fries",
    category: "mix-crepes",
    nameAr: "كريب شاورما آند فرايز",
    nameEn: "Shawarma & Fries Crêpe",
    descAr: "شاورما فراخ مع بطاطس مقرمشة وتومية وجبنة سايحة",
    descEn: "Chicken shawarma + crispy fries + garlic sauce & melted cheese",
    price: 80,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },
  {
    id: "crepe-grilled-fries",
    category: "mix-crepes",
    nameAr: "كريب مشوي آند فرايز",
    nameEn: "Grilled & Fries Crêpe",
    descAr: "صدور دجاج مشوية على الفحم مع بطاطس مقرمشة وجبن وصوص",
    descEn: "Grilled chicken breast + crispy fries + cheese & sauce",
    price: 80,
    image: "assets/cutouts/chicken-crepe-3d.png",
    badges: []
  },

  // 10. WRAPS / ROLLS (الملفوف)
  {
    id: "wrap-chicken-shawarma",
    category: "wraps",
    nameAr: "ملفوف شاورما فراخ",
    nameEn: "Chicken Shawarma Wrap",
    descAr: "عيش سوري محمص محشي شاورما فراخ وتومية وخيار مخلل وبطاطس",
    descEn: "Toasted saj wrap with chicken shawarma, garlic dip, pickles & fries",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-chicken-fajita",
    category: "wraps",
    nameAr: "ملفوف فاهيتا فراخ",
    nameEn: "Chicken Fajita Wrap",
    descAr: "فاهيتا فراخ بالفلفل الألوان والبصل والجبنة السايحة في عيش محمص",
    descEn: "Sizzling chicken fajita with bell peppers & melted cheese in toasted wrap",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-shish-charcoal",
    category: "wraps",
    nameAr: "ملفوف شيش فحم",
    nameEn: "Charcoal Shish Wrap",
    descAr: "شيش طاووق مشوي على الفحم مع تومية ومخلل في عيش محمص",
    descEn: "Charcoal-grilled shish tawook wrap with garlic dip & pickles",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-tandoori-charcoal",
    category: "wraps",
    nameAr: "ملفوف تندوري فحم",
    nameEn: "Charcoal Tandoori Wrap",
    descAr: "تندوري مشوي على الفحم في عيش محمص مع صوص خاص",
    descEn: "Charcoal tandoori chicken toasted wrap with signature sauce",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-fried-chicken",
    category: "wraps",
    nameAr: "ملفوف فرايد تشيكن",
    nameEn: "Fried Chicken Wrap",
    descAr: "قطع فرايد تشيكن مقرمشة مع شيدر ورانش وخس في عيش محمص",
    descEn: "Crispy fried chicken, cheddar, ranch & lettuce in toasted wrap",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: ["bestseller"]
  },
  {
    id: "wrap-grilled-breast",
    category: "wraps",
    nameAr: "ملفوف صدور فراخ مشوية",
    nameEn: "Grilled Breast Wrap",
    descAr: "صدور دجاج مشوية على الفحم مع خضار وصوص لايت في عيش محمص",
    descEn: "Grilled chicken breast wrap with fresh veggies & sauce",
    price: 75,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-sausage-charcoal",
    category: "wraps",
    nameAr: "ملفوف سجق فحم",
    nameEn: "Charcoal Sausage Wrap",
    descAr: "سجق شرقي مشوي على الفحم مع صوص ومخلل في عيش محمص",
    descEn: "Charcoal-grilled Oriental sausage wrap with sauce & pickles",
    price: 60,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-kofta-charcoal",
    category: "wraps",
    nameAr: "ملفوف كفتة فحم",
    nameEn: "Charcoal Kofta Wrap",
    descAr: "كفتة مشوية على الفحم مع طحينة ومخلل في عيش محمص",
    descEn: "Charcoal-grilled kofta wrap with tahini & pickles",
    price: 70,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-hotdog-charcoal",
    category: "wraps",
    nameAr: "ملفوف سوسيس فحم",
    nameEn: "Charcoal Hot Dog Wrap",
    descAr: "سوسيس مشوي على الفحم مع صوصات وجبن في عيش محمص",
    descEn: "Charcoal-grilled hot dog toasted wrap with cheese & sauces",
    price: 65,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },
  {
    id: "wrap-fries-cheese",
    category: "wraps",
    nameAr: "ملفوف فرايز تشيز",
    nameEn: "Cheesy Fries Wrap",
    descAr: "بطاطس مقرمشة غرقانة صوص شيدر سايح وموتزاريلا في عيش محمص",
    descEn: "Crispy fries loaded with melted cheddar & mozzarella in toasted wrap",
    price: 55,
    image: "assets/cutouts/saj-wrap-3d.png",
    badges: []
  },

  // 11. RIZO (الريزو)
  {
    id: "rizo-chicken",
    category: "rizo",
    nameAr: "تشيكن ريزو",
    nameEn: "Chicken Rizo",
    descAr: "أرز ريزو متبل ساخن مغطى بقطع الفرايد تشيكن المقرمشة وصوص باربيكيو وريزو",
    descEn: "Spiced golden rizo rice topped with crispy fried chicken bites & smoky BBQ drizzle",
    price: 100,
    image: "assets/cutouts/chicken-rizo-3d.png",
    badges: ["bestseller"]
  },
  {
    id: "rizo-beef",
    category: "rizo",
    nameAr: "بيف ريزو",
    nameEn: "Beef Rizo",
    descAr: "أرز ريزو متبل مغطى بقطع اللحم المشوي على الفحم وصوص الريزو المميز",
    descEn: "Spiced rizo rice topped with savory charcoal beef pieces & signature rizo glaze",
    price: 100,
    image: "assets/cutouts/chicken-rizo-3d.png",
    badges: []
  },
  {
    id: "rizo-jalapeno-chicken",
    category: "rizo",
    nameAr: "هالبينو تشيكن ريزو",
    nameEn: "Jalapeño Chicken Rizo",
    descAr: "أرز ريزو مع فرايد تشيكن مقرمش وفلفل هالبينو حار وصوص شيدر وباربيكيو",
    descEn: "Crispy chicken rizo with spicy jalapeños, cheddar & BBQ sauce",
    price: 110,
    image: "assets/cutouts/chicken-rizo-3d.png",
    badges: ["spicy"]
  },

  // 12. FRIES (الفرايز)
  {
    id: "fries-chicken",
    category: "fries",
    nameAr: "تشيكن فرايز",
    nameEn: "Chicken Fries",
    descAr: "بطاطس مقرمشة مغطاة بقطع الفرايد تشيكن وصوص الشيدر السايح والرانش",
    descEn: "Crispy golden fries loaded with fried chicken bites, melted cheddar & ranch",
    price: 100,
    image: "assets/cutouts/rizo-fries.png",
    badges: []
  },
  {
    id: "fries-beef",
    category: "fries",
    nameAr: "بيف فرايز",
    nameEn: "Beef Fries",
    descAr: "بطاطس مقرمشة مع قطع بيف متبل وصوص شيدر سايح وباربيكيو",
    descEn: "Crispy fries loaded with savory beef, melted cheddar & BBQ drizzle",
    price: 105,
    image: "assets/cutouts/rizo-fries.png",
    badges: []
  },
  {
    id: "fries-jalapeno",
    category: "fries",
    nameAr: "هالبينو فرايز",
    nameEn: "Jalapeño Fries",
    descAr: "بطاطس مقرمشة مع صوص الشيدر السايح وشرائح الهالبينو الحارة",
    descEn: "Golden fries topped with melted cheddar cheese & spicy jalapeño slices",
    price: 70,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["spicy"]
  },
  {
    id: "fries-mix-cheese",
    category: "fries",
    nameAr: "مكس تشيز فرايز",
    nameEn: "Mix Cheese Fries",
    descAr: "بطاطس مقرمشة غرقانة في خليط الجبن السايح (شيدر وموتزاريلا ورومي)",
    descEn: "Crispy fries smothered in a triple melted cheese blend",
    price: 70,
    image: "assets/cutouts/rizo-fries.png",
    badges: []
  },
  {
    id: "fries-chicken-jalapeno",
    category: "fries",
    nameAr: "تشيكن هالبينو فرايز",
    nameEn: "Chicken Jalapeño Fries",
    descAr: "بطاطس مقرمشة مع فرايد تشيكن وهالبينو حار وصوص شيدر وفاير",
    descEn: "Loaded fries with crispy chicken, spicy jalapeños & cheddar fire drizzle",
    price: 110,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["spicy"]
  },
  {
    id: "fries-chicken-doritos",
    category: "fries",
    nameAr: "تشيكن دوريتوس فرايز",
    nameEn: "Chicken Doritos Fries",
    descAr: "بطاطس مقرمشة مع قطع تشيكن كريسبي ورقائق دوريتوس مقرمشة وصوص شيدر",
    descEn: "Crispy fries topped with fried chicken, crunchy Doritos & melted cheddar",
    price: 110,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["bestseller"]
  },
  {
    id: "fries-beef-cheetos",
    category: "fries",
    nameAr: "بيف شيتوس فرايز",
    nameEn: "Beef Cheetos Fries",
    descAr: "بطاطس مقرمشة مع بيف مشوي وقطع شيتوس مقرمشة وصوص شيدر غني",
    descEn: "Loaded fries with grilled beef, crunchy Cheetos & rich cheddar cheese sauce",
    price: 115,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["bestseller"]
  },

  // 13. EXTRAS & SIDES (الإضافات)
  {
    id: "addon-fried-piece",
    category: "extras",
    nameAr: "قطعة فرايد",
    nameEn: "Fried Chicken Piece",
    descAr: "قطعة فرايد تشيكن مقرمشة طازجة إضافة لساندوتشك أو وجبتك",
    descEn: "Fresh crispy golden fried chicken piece add-on",
    price: 40,
    image: "assets/cutouts/chicken-doritos.png",
    badges: []
  },
  {
    id: "addon-stuffed-patty",
    category: "extras",
    nameAr: "قطعة استافد",
    nameEn: "Stuffed Burger Patty",
    descAr: "قطعة برجر استافد محشية جبنة ومشوية على الفحم",
    descEn: "Charcoal-grilled cheese-stuffed beef patty",
    price: 45,
    image: "assets/cutouts/burger-cheese.png",
    badges: ["bestseller"]
  },
  {
    id: "addon-smash-patty",
    category: "extras",
    nameAr: "قطعة سماش",
    nameEn: "Smash Burger Patty",
    descAr: "قطعة سماش برجر لحم طازج مشوي على الجريل",
    descEn: "Fresh seared beef smash burger patty",
    price: 40,
    image: "assets/cutouts/burger-bbq.png",
    badges: []
  },
  {
    id: "addon-onion-rings",
    category: "extras",
    nameAr: "حلقات بصل",
    nameEn: "Crispy Onion Rings",
    descAr: "حلقات بصل ذهبية مقرمشة وساخنة",
    descEn: "Golden crispy breaded onion rings",
    price: 10,
    image: "assets/cutouts/extras-sides-3d.png",
    badges: []
  },
  {
    id: "addon-mozzarella-stick",
    category: "extras",
    nameAr: "صابع موتزاريلا",
    nameEn: "Mozzarella Stick",
    descAr: "صابع موتزاريلا مقرمش من برة وجبنة سايحة من جوة",
    descEn: "Crispy golden fried mozzarella cheese stick",
    price: 10,
    image: "assets/cutouts/extras-sides-3d.png",
    badges: []
  },
  {
    id: "addon-smoked-turkey",
    category: "extras",
    nameAr: "تركي مدخن",
    nameEn: "Smoked Turkey",
    descAr: "شريحة تركي مدخن إضافة غنية لأي ساندوتش",
    descEn: "Savory smoked turkey slice add-on",
    price: 10,
    image: "assets/cutouts/fried-chicken.png",
    badges: []
  },
  {
    id: "addon-fries",
    category: "extras",
    nameAr: "بطاطس",
    nameEn: "French Fries",
    descAr: "باكت بطاطس مقرمشة ذهبية ساخنة",
    descEn: "Crispy golden french fries",
    price: 20,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["bestseller"]
  },
  {
    id: "addon-cheddar-fries",
    category: "extras",
    nameAr: "بطاطس شيدر",
    nameEn: "Cheddar Fries",
    descAr: "بطاطس مقرمشة غرقانة صوص شيدر سايح",
    descEn: "Crispy fries loaded with warm melted cheddar cheese sauce",
    price: 30,
    image: "assets/cutouts/rizo-fries.png",
    badges: ["bestseller"]
  },
  {
    id: "addon-coleslaw",
    category: "extras",
    nameAr: "كولسلو",
    nameEn: "Coleslaw Salad",
    descAr: "سلطة كولسلو كريمي طازجة وباردة",
    descEn: "Fresh chilled creamy coleslaw salad",
    price: 25,
    image: "assets/cutouts/diet-meal-3d.png",
    badges: []
  },
  {
    id: "addon-jalapeno",
    category: "extras",
    nameAr: "هالبينو",
    nameEn: "Jalapeño Slices",
    descAr: "شرائح فلفل هالبينو حار لمحبي السبايسي",
    descEn: "Spicy sliced green jalapeños",
    price: 10,
    image: "assets/cutouts/burger-lava.png",
    badges: ["spicy"]
  },
  {
    id: "addon-bread",
    category: "extras",
    nameAr: "عيش",
    nameEn: "Extra Bun / Bread",
    descAr: "عيش طازج إضافي مع الوجبات أو المشويات",
    descEn: "Fresh extra bread / bun",
    price: 10,
    image: "assets/cutouts/grilled-mix-3d.png",
    badges: []
  }
];
