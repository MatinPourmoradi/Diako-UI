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

export interface PanelPage {
  /** Route path; "" is the home page. A page also owns its sub-paths (/orders/…). */
  path: string;
  label: string;
  icon: ReactNode;
  section: string;
  page: ComponentType;
  /** Also shown in the phone's bottom bar (at most five). */
  bottomNav?: boolean;
}

const load = <K extends string>(factory: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => factory().then((module) => ({ default: module[name] })));

/**
 * Every page of the panel, once: the routes, the sidebar, the bottom bar and the command palette are all
 * built from this list. To add a page, write it in src/pages and add one entry here.
 */
export const pages: PanelPage[] = [
  {
    path: "",
    label: "Dashboard",
    icon: <LayoutDashboard />,
    section: "Overview",
    bottomNav: true,
    page: load(() => import("./pages/dashboard-page.tsx"), "DashboardPage"),
  },
  {
    path: "insights",
    label: "Insights",
    icon: <Sparkles />,
    section: "Overview",
    page: load(() => import("./pages/insights-page.tsx"), "InsightsPage"),
  },
  {
    path: "orders",
    label: "Orders",
    icon: <ShoppingBag />,
    section: "Store",
    bottomNav: true,
    page: load(() => import("./pages/orders-page.tsx"), "OrdersPage"),
  },
  {
    path: "fulfilment",
    label: "Fulfilment",
    icon: <KanbanSquare />,
    section: "Store",
    page: load(() => import("./pages/fulfilment-page.tsx"), "FulfilmentPage"),
  },
  {
    path: "products",
    label: "Products",
    icon: <Package />,
    section: "Store",
    bottomNav: true,
    page: load(() => import("./pages/products-page.tsx"), "ProductsPage"),
  },
  {
    path: "customers",
    label: "Customers",
    icon: <Users />,
    section: "Store",
    bottomNav: true,
    page: load(() => import("./pages/customers-page.tsx"), "CustomersPage"),
  },
  {
    path: "marketing",
    label: "Marketing",
    icon: <Megaphone />,
    section: "Growth",
    page: load(() => import("./pages/marketing-page.tsx"), "MarketingPage"),
  },
  {
    path: "billing",
    label: "Plan & billing",
    icon: <CreditCard />,
    section: "Account",
    page: load(() => import("./pages/billing-page.tsx"), "BillingPage"),
  },
  {
    path: "settings",
    label: "Settings",
    icon: <Settings />,
    section: "Account",
    page: load(() => import("./pages/settings-page.tsx"), "SettingsPage"),
  },
];
