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
import { useText } from "../text.ts";

/** The signed-in frame: sidebar, topbar and the routed page. Add your sections and links here. */
export function PanelLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  const text = useText();

  return (
    <AppShell
      sidebar={
        <Sidebar
          aria-label={text.main}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          brand={
            <>
              <span className="size-6 shrink-0 rounded-full border-6 border-current" />
              <span>{text.panel}</span>
            </>
          }
          footer={<SidebarUser name={text.yourName} detail="you@example.com" />}
        >
          <SidebarSection label={text.overview}>
            <NavItem
              icon={<LayoutDashboard />}
              label={text.dashboard}
              active={pathname === "/"}
              render={<Link to="/" />}
            />
          </SidebarSection>
          <SidebarSection label={text.account}>
            <NavItem
              icon={<LogOut className="rtl:-scale-x-100" />}
              label={text.signOut}
              render={<Link to="/sign-in" />}
            />
          </SidebarSection>
        </Sidebar>
      }
      topbar={<Topbar start={<AppShellMenuButton />} end={<PreferenceMenu />} />}
    >
      <Outlet />
    </AppShell>
  );
}
