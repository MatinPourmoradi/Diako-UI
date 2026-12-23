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
import { usePreferences } from "../hooks/use-preferences.ts";
import { pages } from "../nav.tsx";
import { PreferenceMenu } from "./preference-menu.tsx";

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
      label: "Pages",
      items: pages.map((page) => ({
        id: `page-${page.path}`,
        label: page.label,
        icon: page.icon,
        onSelect: () => navigate(`/${page.path}`),
      })),
    },
    {
      label: "Actions",
      items: [
        {
          id: "new-product",
          label: "Add a product",
          icon: <Plus />,
          onSelect: () => navigate("/products/new"),
        },
        {
          id: "theme",
          label: "Toggle dark theme",
          icon: <Moon />,
          onSelect: () => updatePreferences({ theme: preferences.theme === "dark" ? "light" : "dark" }),
        },
        { id: "settings", label: "Open settings", icon: <Settings />, onSelect: () => navigate("/settings") },
      ],
    },
    {
      label: "Latest orders",
      items: orders.slice(0, 5).map((o) => ({
        id: `order-${o.id}`,
        label: `Order ${o.id}`,
        hint: o.customer.name,
        icon: <Package />,
        keywords: [o.customer.name],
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
          aria-label="Main"
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          brand={
            <>
              <span className="size-6 shrink-0 rounded-full border-6 border-current" />
              <span>{store}</span>
            </>
          }
          footer={
            <SidebarUser name="Sara Karimi" detail="sara@northwind.shop" render={<Link to="/settings" />} />
          }
        >
          <div ref={navRef} className="grid gap-(--gap-stack)">
            {sections.map(([section, items]) => (
              <SidebarSection key={section} label={section}>
                {items.map((item) => (
                  <NavItem
                    key={item.path}
                    icon={item.icon}
                    label={item.label}
                    active={isActive(item.path)}
                    badge={item.path === "orders" && pendingCount > 0 ? pendingCount : undefined}
                    render={<Link to={`/${item.path}`} />}
                  />
                ))}
              </SidebarSection>
            ))}
          </div>
          <SidebarSection label="Session">
            <NavItem icon={<LogOut />} label="Sign out" render={<Link to="/sign-in" />} />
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
                  { type: "label", label: "Switch store" },
                  ...STORES.map((name) => ({
                    label: name,
                    checked: name === store,
                    onSelect: () => setStore(name),
                  })),
                  { type: "separator" },
                  { label: "Add a store", icon: <Plus />, disabled: true },
                ]}
              />
              <span ref={searchRef} className="max-md:hidden">
                <CommandPaletteTrigger onClick={() => setPaletteOpen(true)} label="Search pages, orders…" />
              </span>
            </>
          }
          end={
            <>
              <span ref={bellRef} className="inline-flex">
                <NotificationPanel
                  items={notifications.map((n) => ({
                    id: n.id,
                    content: n.text,
                    time: n.time,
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
                      aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
                      dot={unread > 0}
                    />
                  }
                />
              </span>
              <IconButton
                variant="soft"
                className="md:hidden"
                icon={<Search />}
                aria-label="Search"
                onClick={() => setPaletteOpen(true)}
              />
              <PreferenceMenu />
            </>
          }
        />
      }
      bottomNav={
        <BottomNav
          aria-label="Main"
          items={pages
            .filter((p) => p.bottomNav)
            .map((p) => ({ href: `/${p.path}`, label: p.label, icon: p.icon, active: isActive(p.path) }))}
          renderLink={(item) => <Link to={item.href} />}
        />
      }
    >
      <Suspense
        fallback={
          <div className="grid min-h-64 place-items-center">
            <Spinner size="lg" tone="brand" label="Loading page" />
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
            title: "Your store, page by page",
            description: "Orders, products and customers live here. On a phone they move to the bottom bar.",
          },
          {
            id: "search",
            target: searchRef,
            title: "Find anything",
            description: "Search pages, orders and actions. Press Ctrl K from anywhere.",
          },
          {
            id: "bell",
            target: bellRef,
            title: "Stay on top of things",
            description: "New orders, low stock and reviews show up here.",
          },
        ]}
      />
    </AppShell>
  );
}
