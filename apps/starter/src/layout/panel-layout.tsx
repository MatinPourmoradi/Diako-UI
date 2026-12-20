import {
  AppShell,
  AppShellMenuButton,
  NavItem,
  Sidebar,
  SidebarSection,
  SidebarUser,
  Topbar,
} from "diakokit";
import { LayoutDashboard, LogOut } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { PreferenceMenu } from "./preference-menu.tsx";

/** The signed-in frame: sidebar, topbar and the routed page. Add your sections and links here. */
export function PanelLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();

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
              <span>Panel</span>
            </>
          }
          footer={<SidebarUser name="Your Name" detail="you@example.com" />}
        >
          <SidebarSection label="Overview">
            <NavItem
              icon={<LayoutDashboard />}
              label="Dashboard"
              active={pathname === "/"}
              render={<Link to="/" />}
            />
          </SidebarSection>
          <SidebarSection label="Account">
            <NavItem icon={<LogOut />} label="Sign out" render={<Link to="/sign-in" />} />
          </SidebarSection>
        </Sidebar>
      }
      topbar={<Topbar start={<AppShellMenuButton />} end={<PreferenceMenu />} />}
    >
      <Outlet />
    </AppShell>
  );
}
