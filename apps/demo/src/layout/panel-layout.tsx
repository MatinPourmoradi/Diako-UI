import {
  AppShell,
  AppShellMenuButton,
  BottomNav,
  CommandPalette,
  CommandPaletteTrigger,
  ContextSwitcher,
  DropdownMenu,
  IconButton,
  NavItem,
  NotificationPanel,
  Sidebar,
  SidebarSection,
  SidebarUser,
  Spinner,
  Topbar,
  Tour,
  type CommandGroup,
} from "diakokit";
import {
  Bell,
  LogOut,
  MessageSquareText,
  Moon,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Store,
  TriangleAlert,
} from "lucide-react";
import { Suspense, useRef, useState, type ReactNode } from "react";
import { Link, Outlet, matchPath, useLocation, useNavigate } from "react-router";
import { notifications as allNotifications, orders, type Notification } from "../data/shop.ts";
import { useFormat } from "../lib/format.ts";
import { usePreferences } from "../hooks/use-preferences.ts";
import { pages } from "../nav.tsx";
import { PreferenceMenu } from "./preference-menu.tsx";
import { useWords } from "../lib/words.ts";

const sections = [...Map.groupBy(pages, (page) => page.section)];
const STORES = ["Northwind", "Northwind Outlet", "Northwind EU"];
const TOUR_KEY = "demo-tour-done";
const pendingCount = orders.filter((o) => o.status === "pending").length;

const NOTIFICATION_LOOK: Record<
  Notification["kind"],
  { icon: ReactNode; tone: "brand" | "danger" | "neutral" }
> = {
  order: { icon: <ShoppingBag />, tone: "brand" },
  stock: { icon: <TriangleAlert />, tone: "danger" },
  review: { icon: <MessageSquareText />, tone: "neutral" },
  system: { icon: <Bell />, tone: "neutral" },
};

/** The signed-in frame. Pages, links, the bottom bar and the command palette all come from src/nav.tsx. */
export function PanelLayout() {
  const { t, term } = useWords();
  const format = useFormat();
  const [collapsed, setCollapsed] = useState(false);
  const [store, setStore] = useState(STORES[0] ?? "");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifications, setNotifications] = useState(allNotifications);
  const [tourOpen, setTourOpen] = useState(
    // The tour points at the docked sidebar and the search field, so it runs on wide screens only.
    // Not in the small copy that the docs site shows in a frame.
    () =>
      window.parent === window &&
      localStorage.getItem(TOUR_KEY) === null &&
      matchMedia("(min-width: 64rem)").matches,
  );
  const [preferences, updatePreferences] = usePreferences();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef<HTMLSpanElement>(null);
  const bellRef = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // The home page matches only "/"; every other page also matches its sub-pages (/orders/6200).
  const isActive = (path: string) => matchPath({ path: `/${path}`, end: path === "" }, pathname) !== null;
  const unread = notifications.filter((n) => !n.read).length;

  const commandGroups: CommandGroup[] = [
    {
      label: t("Pages", "صفحه‌ها"),
      items: pages.map((page) => ({
        id: `page-${page.path}`,
        label: t(...page.label),
        keywords: [...page.label],
        icon: page.icon,
        onSelect: () => navigate(`/${page.path}`),
      })),
    },
    {
      label: t("Actions", "کارها"),
      items: [
        {
          id: "new-product",
          label: t("Add a product", "افزودن محصول"),
          icon: <Plus />,
          onSelect: () => navigate("/products/new"),
        },
        {
          id: "theme",
          label: t("Toggle dark theme", "روشن یا تیره کردن تم"),
          icon: <Moon />,
          onSelect: () => updatePreferences({ theme: preferences.theme === "dark" ? "light" : "dark" }),
        },
        {
          id: "settings",
          label: t("Open settings", "باز کردن تنظیمات"),
          icon: <Settings />,
          onSelect: () => navigate("/settings"),
        },
      ],
    },
    {
      label: t("Latest orders", "آخرین سفارش‌ها"),
      items: orders.slice(0, 5).map((o) => ({
        id: `order-${o.id}`,
        label: t(`Order ${o.id}`, `سفارش ${format.digits(o.id)}`),
        hint: term(o.customer.name),
        icon: <Package />,
        keywords: [o.customer.name, term(o.customer.name), o.id],
        onSelect: () => navigate(`/orders?order=${o.id.slice(1)}`),
      })),
    },
  ];

  const changeTour = (open: boolean) => {
    setTourOpen(open);
    if (!open) localStorage.setItem(TOUR_KEY, "1");
  };

  return (
    <AppShell
      sidebar={
        <Sidebar
          aria-label={t("Main", "منوی اصلی")}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          brand={
            <>
              <span className="size-6 shrink-0 rounded-full border-6 border-current" />
              <span>{store}</span>
            </>
          }
          footer={
            <SidebarUser
              name={term("Sara Karimi")}
              detail="sara@northwind.shop"
              render={<Link to="/settings" />}
            />
          }
        >
          <div ref={navRef} className="grid gap-(--gap-stack)">
            {sections.map(([section, items]) => (
              <SidebarSection key={section[0]} label={t(...section)}>
                {items.map((item) => (
                  <NavItem
                    key={item.path}
                    icon={item.icon}
                    label={t(...item.label)}
                    active={isActive(item.path)}
                    badge={
                      item.path === "orders" && pendingCount > 0 ? format.count(pendingCount) : undefined
                    }
                    render={<Link to={`/${item.path}`} />}
                  />
                ))}
              </SidebarSection>
            ))}
          </div>
          <SidebarSection label={t("Session", "نشست")}>
            <NavItem
              icon={<LogOut className="rtl:-scale-x-100" />}
              label={t("Sign out", "خروج")}
              render={<Link to="/sign-in" />}
            />
          </SidebarSection>
        </Sidebar>
      }
      topbar={
        <Topbar
          start={
            <>
              <AppShellMenuButton />
              <DropdownMenu
                trigger={<ContextSwitcher icon={<Store />} label={store} className="max-sm:hidden" />}
                items={[
                  { type: "label", label: t("Switch store", "تغییر فروشگاه") },
                  ...STORES.map((name) => ({
                    label: name,
                    checked: name === store,
                    onSelect: () => setStore(name),
                  })),
                  { type: "separator" },
                  { label: t("Add a store", "افزودن فروشگاه"), icon: <Plus />, disabled: true },
                ]}
              />
              <span ref={searchRef} className="max-md:hidden">
                <CommandPaletteTrigger
                  onClick={() => setPaletteOpen(true)}
                  label={t("Search pages, orders…", "جستجو در پنل…")}
                />
              </span>
            </>
          }
          end={
            <>
              <span ref={bellRef} className="inline-flex">
                <NotificationPanel
                  items={notifications.map((n) => ({
                    id: n.id,
                    content: t(...n.text),
                    time: t(...n.time),
                    read: n.read,
                    ...NOTIFICATION_LOOK[n.kind],
                  }))}
                  onItemClick={(id) =>
                    setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)))
                  }
                  onMarkAllRead={() => setNotifications((list) => list.map((n) => ({ ...n, read: true })))}
                  trigger={
                    <IconButton
                      variant="soft"
                      icon={<Bell />}
                      aria-label={
                        unread
                          ? t(
                              `Notifications, ${unread} unread`,
                              `اعلان‌ها، ${format.count(unread)} خوانده‌نشده`,
                            )
                          : t("Notifications", "اعلان‌ها")
                      }
                      dot={unread > 0}
                    />
                  }
                />
              </span>
              <IconButton
                variant="soft"
                className="md:hidden"
                icon={<Search />}
                aria-label={t("Search", "جستجو")}
                onClick={() => setPaletteOpen(true)}
              />
              <PreferenceMenu />
            </>
          }
        />
      }
      bottomNav={
        <BottomNav
          aria-label={t("Main", "منوی اصلی")}
          items={pages
            .filter((p) => p.bottomNav)
            .map((p) => ({
              href: `/${p.path}`,
              label: t(...p.label),
              icon: p.icon,
              active: isActive(p.path),
            }))}
          renderLink={(item) => <Link to={item.href} />}
        />
      }
    >
      <Suspense
        fallback={
          <div className="grid min-h-64 place-items-center">
            <Spinner size="lg" tone="brand" label={t("Loading page", "در حال بارگذاری صفحه")} />
          </div>
        }
      >
        <Outlet />
      </Suspense>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} groups={commandGroups} hotkey />
      <Tour
        open={tourOpen}
        onOpenChange={changeTour}
        steps={[
          {
            id: "nav",
            target: navRef,
            title: t("Your store, page by page", "فروشگاه شما، صفحه به صفحه"),
            description: t(
              "Orders, products and customers live here. On a phone they move to the bottom bar.",
              "سفارش‌ها، محصولات و مشتریان اینجا هستند. در موبایل به نوار پایین می‌روند.",
            ),
          },
          {
            id: "search",
            target: searchRef,
            title: t("Find anything", "هر چیزی را پیدا کنید"),
            description: t(
              "Search pages, orders and actions. Press Ctrl K from anywhere.",
              "صفحه‌ها، سفارش‌ها و کارها را جستجو کنید. از هر جا Ctrl K را بزنید.",
            ),
          },
          {
            id: "bell",
            target: bellRef,
            title: t("Stay on top of things", "از همه چیز باخبر باشید"),
            description: t(
              "New orders, low stock and reviews show up here.",
              "سفارش‌های تازه، موجودی کم و نظرها اینجا دیده می‌شوند.",
            ),
          },
        ]}
      />
    </AppShell>
  );
}
