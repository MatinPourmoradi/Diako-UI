import { LayoutDashboard, Package, Settings, ShoppingBag, Users } from "lucide-react";
import { lazy, type ComponentType, type ReactNode } from "react";

export interface PanelPage {
  /** Route path; "" is the home page. */
  path: string;
  label: string;
  icon: ReactNode;
  section: string;
  page: ComponentType;
}

const load = <K extends string>(factory: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => factory().then((module) => ({ default: module[name] })));

/**
 * Every page of the panel, once: the routes and the sidebar are both built from this list.
 * To add a page, write it in src/pages and add one line here.
 */
export const pages: PanelPage[] = [
  {
    path: "",
    label: "Dashboard",
    icon: <LayoutDashboard />,
    section: "Overview",
    page: load(() => import("./pages/dashboard-page.tsx"), "DashboardPage"),
  },
  {
    path: "orders",
    label: "Orders",
    icon: <ShoppingBag />,
    section: "Store",
    page: load(() => import("./pages/orders-page.tsx"), "OrdersPage"),
  },
  {
    path: "products",
    label: "Products",
    icon: <Package />,
    section: "Store",
    page: load(() => import("./pages/products-page.tsx"), "ProductsPage"),
  },
  {
    path: "customers",
    label: "Customers",
    icon: <Users />,
    section: "Store",
    page: load(() => import("./pages/customers-page.tsx"), "CustomersPage"),
  },
  {
    path: "settings",
    label: "Settings",
    icon: <Settings />,
    section: "Account",
    page: load(() => import("./pages/settings-page.tsx"), "SettingsPage"),
  },
];
