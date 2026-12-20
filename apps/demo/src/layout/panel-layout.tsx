import {
  AppShell,
  AppShellMenuButton,
  NavItem,
  Sidebar,
  SidebarSection,
  SidebarUser,
  Spinner,
  Topbar,
} from "halokit";
import { LogOut } from "lucide-react";
import { Suspense, useState } from "react";
import { Link, Outlet, matchPath, useLocation } from "react-router";
import { pages } from "../nav.tsx";
import { PreferenceMenu } from "./preference-menu.tsx";

const sections = [...Map.groupBy(pages, (page) => page.section)];

/** The signed-in frame: sidebar, topbar and the routed page. Pages and links come from src/nav.tsx. */
export function PanelLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  // The home page matches only "/"; every other page also matches its sub-pages (/orders/5812).
  const isActive = (path: string) => matchPath({ path: `/${path}`, end: path === "" }, pathname) !== null;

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
              <span>Northwind</span>
            </>
          }
          footer={<SidebarUser name="Sara Karimi" detail="sara@northwind.shop" />}
        >
          {sections.map(([section, items]) => (
            <SidebarSection key={section} label={section}>
              {items.map((item) => (
                <NavItem
                  key={item.path}
                  icon={item.icon}
                  label={item.label}
                  active={isActive(item.path)}
                  render={<Link to={`/${item.path}`} />}
                />
              ))}
            </SidebarSection>
          ))}
          <SidebarSection label="Session">
            <NavItem icon={<LogOut />} label="Sign out" render={<Link to="/sign-in" />} />
          </SidebarSection>
        </Sidebar>
      }
      topbar={<Topbar start={<AppShellMenuButton />} end={<PreferenceMenu />} />}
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
    </AppShell>
  );
}
