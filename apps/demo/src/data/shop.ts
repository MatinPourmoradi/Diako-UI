/** Made-up shop data for the demo. Seeded, so every visit shows the same numbers. */

import type { Words } from "../lib/words.ts";

export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "refunded";

export const STATUS_LABEL: Record<OrderStatus, Words> = {
  pending: ["Pending", "در انتظار"],
  paid: ["Paid", "پرداخت‌شده"],
  shipped: ["Shipped", "ارسال‌شده"],
  delivered: ["Delivered", "تحویل‌شده"],
  refunded: ["Refunded", "برگشت وجه"],
};

export type Category = "Apparel" | "Footwear" | "Accessories" | "Home" | "Beauty";

export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  joined: Date;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  stock: number;
  sku: string;
  rating: number;
  reviews: number;
  published: boolean;
  tags: string[];
}

export interface Order {
  id: string;
  customer: Customer;
  product: Product;
  quantity: number;
  total: number;
  status: OrderStatus;
  placed: Date;
}

let seed = 7;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)] as T;

const FIRST = [
  "Sara",
  "Omid",
  "Lena",
  "Arash",
  "Mina",
  "Jonas",
  "Neda",
  "Kian",
  "Iris",
  "Reza",
  "Emma",
  "Darius",
];
const LAST = ["Karimi", "Weber", "Moradi", "Novak", "Rahimi", "Silva", "Ahmadi", "Berg", "Tehrani", "Costa"];
const CITIES = ["Tehran", "Berlin", "Shiraz", "Vienna", "Isfahan", "Lisbon", "Tabriz", "Prague"];

const PRODUCT_NAMES: [string, Category, number][] = [
  ["Linen shirt", "Apparel", 48],
  ["Wool coat", "Apparel", 189],
  ["Everyday tee", "Apparel", 22],
  ["Trail runners", "Footwear", 129],
  ["Leather loafers", "Footwear", 155],
  ["Canvas sneakers", "Footwear", 64],
  ["Weekender bag", "Accessories", 98],
  ["Silk scarf", "Accessories", 39],
  ["Steel watch", "Accessories", 240],
  ["Ceramic mug set", "Home", 34],
  ["Linen throw", "Home", 72],
  ["Desk lamp", "Home", 86],
  ["Face serum", "Beauty", 45],
  ["Hand cream", "Beauty", 16],
];

const DAY = 86_400_000;
/** "Today" is fixed so the demo never goes stale. */
export const TODAY = new Date(2026, 11, 20);

export const customers: Customer[] = Array.from({ length: 48 }, (_, i) => {
  const first = pick(FIRST);
  const last = pick(LAST);
  return {
    id: `C-${1000 + i}`,
    name: `${first} ${last}`,
    email: `${first}.${last}${i}@example.com`.toLowerCase(),
    city: pick(CITIES),
    joined: new Date(TODAY.getTime() - Math.floor(random() * 400) * DAY),
  };
});

export const products: Product[] = PRODUCT_NAMES.map(([name, category, price], i) => ({
  id: `P-${200 + i}`,
  name,
  category,
  price,
  stock: Math.floor(random() * 60),
  sku: `NW-${category.slice(0, 3).toUpperCase()}-${100 + i}`,
  rating: Math.round((3.4 + random() * 1.6) * 2) / 2,
  reviews: 4 + Math.floor(random() * 180),
  published: i % 5 !== 3,
  tags: i % 3 === 0 ? ["bestseller"] : i % 4 === 0 ? ["new", "eco"] : ["eco"],
}));

const STATUSES: OrderStatus[] = [
  "delivered",
  "delivered",
  "delivered",
  "shipped",
  "paid",
  "pending",
  "refunded",
];

/** 180 days of orders, newest first: the 90-day view has a previous period to compare with. */
export const orders: Order[] = Array.from({ length: 840 }, (_, i) => {
  const product = pick(products);
  const quantity = 1 + Math.floor(random() * 3);
  const age = Math.floor(random() * 180);
  // Recent orders are still on their way.
  const status: OrderStatus =
    age < 2 ? pick(["pending", "paid"]) : age < 6 ? pick(["paid", "shipped"]) : pick(STATUSES);
  return {
    id: `#${6200 - i}`,
    customer: pick(customers),
    product,
    quantity,
    total: product.price * quantity,
    status,
    placed: new Date(TODAY.getTime() - age * DAY - Math.floor(random() * DAY)),
  };
}).sort((a, b) => b.placed.getTime() - a.placed.getTime());

/** Orders placed in the last `days` days, and in the `days` before that (to compare). */
export function ordersInRange(days: number) {
  const start = TODAY.getTime() - days * DAY;
  const before = start - days * DAY;
  return {
    current: orders.filter((o) => o.placed.getTime() >= start),
    previous: orders.filter((o) => o.placed.getTime() >= before && o.placed.getTime() < start),
  };
}

/** Revenue per day (or per week past 30 days), oldest first. */
export function revenueSeries(days: number) {
  const step = days > 30 ? 7 : 1;
  const buckets = Math.ceil(days / step);
  const values = Array.from({ length: buckets }, () => 0);
  const start = TODAY.getTime() - days * DAY;
  for (const order of orders) {
    const offset = order.placed.getTime() - start;
    if (offset < 0 || order.status === "refunded") continue;
    const index = Math.min(buckets - 1, Math.floor(offset / (step * DAY)));
    values[index] = (values[index] ?? 0) + order.total;
  }
  const labels = values.map((_, i) => new Date(start + i * step * DAY));
  return { labels, values };
}

export const revenueOf = (list: Order[]) =>
  list.reduce((sum, o) => (o.status === "refunded" ? sum : sum + o.total), 0);

export const CATEGORIES: Category[] = ["Apparel", "Footwear", "Accessories", "Home", "Beauty"];

export interface Notification {
  id: string;
  kind: "order" | "stock" | "review" | "system";
  text: Words;
  time: Words;
  read: boolean;
}

export const notifications: Notification[] = [
  {
    id: "n1",
    kind: "order",
    text: ["New order #6200 from Sara Karimi", "سفارش تازهٔ #۶۲۰۰ از سارا کریمی"],
    time: ["2 min ago", "۲ دقیقه پیش"],
    read: false,
  },
  {
    id: "n2",
    kind: "stock",
    text: ["Steel watch is down to 3 in stock", "از ساعت استیل فقط ۳ عدد مانده است"],
    time: ["1 h ago", "۱ ساعت پیش"],
    read: false,
  },
  {
    id: "n3",
    kind: "review",
    text: ["Trail runners got a 5-star review", "کفش کوه‌پیمایی یک نظر ۵ ستاره گرفت"],
    time: ["3 h ago", "۳ ساعت پیش"],
    read: false,
  },
  {
    id: "n4",
    kind: "order",
    text: ["Order #6188 was refunded", "وجه سفارش #۶۱۸۸ برگشت داده شد"],
    time: ["Yesterday", "دیروز"],
    read: true,
  },
  {
    id: "n5",
    kind: "system",
    text: ["Your payout of $4,210 is on its way", "واریزی $۴٬۲۱۰ شما در راه است"],
    time: ["2 days ago", "۲ روز پیش"],
    read: true,
  },
];

/** Orders of one customer, newest first. */
export const ordersOf = (customerId: string) => orders.filter((o) => o.customer.id === customerId);
