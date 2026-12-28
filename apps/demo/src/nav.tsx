import {
  CreditCard,
  KanbanSquare,
  LayoutDashboard,
  Megaphone,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { lazy, type ComponentType, type ReactNode } from "react";

import type { Words } from "./lib/words.ts";

export interface PanelPage {
  /** Route path; "" is the home page. A page also owns its sub-paths (/orders/…). */
  path: string;
  label: Words;
  icon: ReactNode;
  section: Words;
  page: ComponentType;
  /** Also shown in the phone's bottom bar (at most five). */
  bottomNav?: boolean;
}

const load = <K extends string>(factory: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => factory().then((module) => ({ default: module[name] })));

const OVERVIEW: Words = ["Overview", "نمای کلی"];
const STORE: Words = ["Store", "فروشگاه"];
const GROWTH: Words = ["Growth", "رشد"];
const ACCOUNT: Words = ["Account", "حساب کاربری"];

/**
 * Every page of the panel, once: the routes, the sidebar, the bottom bar and the command palette are all
 * built from this list. To add a page, write it in src/pages and add one entry here.
 */
export const pages: PanelPage[] = [
  {
    path: "",
    label: ["Dashboard", "داشبورد"],
    icon: <LayoutDashboard />,
    section: OVERVIEW,
    bottomNav: true,
    page: load(() => import("./pages/dashboard-page.tsx"), "DashboardPage"),
  },
  {
    path: "insights",
    label: ["Insights", "بینش‌ها"],
    icon: <Sparkles />,
    section: OVERVIEW,
    page: load(() => import("./pages/insights-page.tsx"), "InsightsPage"),
  },
  {
    path: "orders",
    label: ["Orders", "سفارش‌ها"],
    icon: <ShoppingBag />,
    section: STORE,
    bottomNav: true,
    page: load(() => import("./pages/orders-page.tsx"), "OrdersPage"),
  },
  {
    path: "fulfilment",
    label: ["Fulfilment", "آماده‌سازی"],
    icon: <KanbanSquare />,
    section: STORE,
    page: load(() => import("./pages/fulfilment-page.tsx"), "FulfilmentPage"),
  },
  {
    path: "products",
    label: ["Products", "محصولات"],
    icon: <Package />,
    section: STORE,
    bottomNav: true,
    page: load(() => import("./pages/products-page.tsx"), "ProductsPage"),
  },
  {
    path: "customers",
    label: ["Customers", "مشتریان"],
    icon: <Users />,
    section: STORE,
    bottomNav: true,
    page: load(() => import("./pages/customers-page.tsx"), "CustomersPage"),
  },
  {
    path: "marketing",
    label: ["Marketing", "بازاریابی"],
    icon: <Megaphone />,
    section: GROWTH,
    page: load(() => import("./pages/marketing-page.tsx"), "MarketingPage"),
  },
  {
    path: "billing",
    label: ["Plan & billing", "طرح و صورتحساب"],
    icon: <CreditCard />,
    section: ACCOUNT,
    page: load(() => import("./pages/billing-page.tsx"), "BillingPage"),
  },
  {
    path: "settings",
    label: ["Settings", "تنظیمات"],
    icon: <Settings />,
    section: ACCOUNT,
    page: load(() => import("./pages/settings-page.tsx"), "SettingsPage"),
  },
];
