/** The made-up shop data in Persian. The data itself stays in English, so ids and links are the same. */
const FA: Record<string, string> = {
  // Categories
  Apparel: "پوشاک",
  Footwear: "کفش",
  Accessories: "اکسسوری",
  Home: "خانه",
  Beauty: "زیبایی",
  // Products
  "Linen shirt": "پیراهن کتان",
  "Wool coat": "پالتوی پشمی",
  "Everyday tee": "تی‌شرت روزمره",
  "Trail runners": "کفش کوه‌پیمایی",
  "Leather loafers": "کفش کالج چرم",
  "Canvas sneakers": "کتانی پارچه‌ای",
  "Weekender bag": "ساک سفری",
  "Silk scarf": "روسری ابریشمی",
  "Steel watch": "ساعت استیل",
  "Ceramic mug set": "ست ماگ سرامیکی",
  "Linen throw": "شال مبل کتان",
  "Desk lamp": "چراغ مطالعه",
  "Face serum": "سرم صورت",
  "Hand cream": "کرم دست",
  // Tags
  bestseller: "پرفروش",
  new: "جدید",
  eco: "دوستدار طبیعت",
  gift: "هدیه",
  limited: "محدود",
  // Cities
  Tehran: "تهران",
  Berlin: "برلین",
  Shiraz: "شیراز",
  Vienna: "وین",
  Isfahan: "اصفهان",
  Lisbon: "لیسبون",
  Tabriz: "تبریز",
  Prague: "پراگ",
  // People
  Sara: "سارا",
  Omid: "امید",
  Lena: "لنا",
  Arash: "آرش",
  Mina: "مینا",
  Jonas: "یوناس",
  Neda: "ندا",
  Kian: "کیان",
  Iris: "آیریس",
  Reza: "رضا",
  Emma: "اِما",
  Darius: "داریوش",
  Karimi: "کریمی",
  Weber: "وبر",
  Moradi: "مرادی",
  Novak: "نواک",
  Rahimi: "رحیمی",
  Silva: "سیلوا",
  Ahmadi: "احمدی",
  Berg: "برگ",
  Tehrani: "تهرانی",
  Costa: "کاستا",
};

/** A known text as a whole, or a person's name word by word. */
export const shopTerm = (text: string) =>
  FA[text] ??
  text
    .split(" ")
    .map((word) => FA[word] ?? word)
    .join(" ");
