import {
  AppShell,
  AppShellMenuButton,
  BottomNav,
  IconButton,
  Input,
  NavItem,
  PageHeader,
  SegmentedControl,
  Sidebar,
  SidebarSection,
  SidebarUser,
  StatCard,
  Grid,
  GridItem,
  Topbar,
} from "diakokit";
import { Bell, House, LayoutDashboard, Search, Settings, ShoppingCart, Users, Wallet } from "lucide-react";
import { useState, type MouseEvent } from "react";

export default function Panel() {
  const [variant, setVariant] = useState<"flush" | "inset">("flush");
  const [collapsed, setCollapsed] = useState(false);
  const [page, setPage] = useState("dashboard");

  // In an app, pass your router's link through `render` and derive `active` from the route.
  const item = (id: string) => ({
    href: `#${id}`,
    active: page === id,
    onClick: (event: MouseEvent<HTMLElement>) => {
      event.preventDefault();
      setPage(id);
    },
  });

  return (
    <div className="grid w-full gap-4">
      <SegmentedControl
        aria-label="Variant"
        value={variant}
        onChange={setVariant}
        options={[
          { value: "flush", label: "Flush" },
          { value: "inset", label: "Inset" },
        ]}
      />
      {/* An app uses the default full-viewport height; the docs frame fixes it. */}
      <AppShell
        variant={variant}
        className="h-180 rounded-[calc(var(--radius-tile)+var(--gap-bento))] border border-subtle"
        sidebar={
          <Sidebar
            aria-label="Main"
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            brand={
              <>
                <span className="size-6 shrink-0 rounded-full border-6 border-current" />
                <span>Diako</span>
              </>
            }
            footer={<SidebarUser name="Sara Ahmadi" detail="sara@example.com" />}
          >
            <SidebarSection label="Overview">
              <NavItem icon={<LayoutDashboard />} label="Dashboard" {...item("dashboard")} />
              <NavItem icon={<ShoppingCart />} label="Orders" {...item("orders")} />
              <NavItem icon={<Users />} label="Customers" {...item("customers")} />
            </SidebarSection>
            <SidebarSection label="Account">
              <NavItem icon={<Wallet />} label="Billing" {...item("billing")} />
              <NavItem icon={<Settings />} label="Settings" {...item("settings")} />
            </SidebarSection>
          </Sidebar>
        }
        topbar={
          <Topbar
            start={
              <>
                <AppShellMenuButton />
                <Input
                  variant="soft"
                  placeholder="Search"
                  leadingIcon={<Search />}
                  aria-label="Search"
                  className="max-w-72"
                />
              </>
            }
            end={<IconButton variant="soft" icon={<Bell />} aria-label="Notifications" dot />}
          />
        }
        bottomNav={
          <BottomNav
            items={[
              { href: "#dashboard", label: "Home", icon: <House />, active: page === "dashboard" },
              { href: "#orders", label: "Orders", icon: <ShoppingCart />, active: page === "orders" },
              { href: "#customers", label: "Customers", icon: <Users />, active: page === "customers" },
            ]}
            renderLink={(link) => (
              <a
                onClick={(event) => {
                  event.preventDefault();
                  setPage(link.href.slice(1));
                }}
              />
            )}
          />
        }
      >
        <PageHeader title="Dashboard" description="Orders and revenue for the last 30 days." />
        <Grid>
          <GridItem span={4}>
            <StatCard
              label="Orders"
              value="1,395"
              delta={{ value: "+33%", direction: "up", "aria-label": "Up 33%" }}
            />
          </GridItem>
          <GridItem span={4}>
            <StatCard
              label="Revenue"
              value="$48.2k"
              delta={{ value: "+12%", direction: "up", "aria-label": "Up 12%" }}
            />
          </GridItem>
          <GridItem span={4}>
            <StatCard
              label="Refunds"
              value="62"
              delta={{ value: "−8%", direction: "down", "aria-label": "Down 8%" }}
            />
          </GridItem>
        </Grid>
        <div className="h-96 rounded-tile bg-tile-quiet" />
      </AppShell>
    </div>
  );
}
