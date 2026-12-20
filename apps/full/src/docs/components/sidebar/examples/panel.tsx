import { Badge, NavItem, Sidebar, SidebarSection, SidebarUser } from "diakokit";
import { ChartColumn, LayoutDashboard, Package, Settings, ShoppingCart, Users, Wallet } from "lucide-react";
import { useState, type MouseEvent } from "react";

export default function Panel() {
  const [collapsed, setCollapsed] = useState(false);
  const [page, setPage] = useState("dashboard");

  // In an app, pass your router's link through `render` and derive `active` from the route.
  const go = (id: string) => (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setPage(id);
  };
  const item = (id: string) => ({ href: "#", active: page === id, onClick: go(id) });

  return (
    <div className="h-172 w-full rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento)">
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
          <NavItem
            icon={<ShoppingCart />}
            label="Orders"
            badge={
              <Badge size="sm" tone="inverse">
                12
              </Badge>
            }
            {...item("orders")}
          />
          <NavItem icon={<Users />} label="Customers">
            <NavItem label="All customers" {...item("customers")} />
            <NavItem label="Segments" {...item("segments")} />
          </NavItem>
          <NavItem icon={<Package />} label="Products" {...item("products")} />
        </SidebarSection>
        <SidebarSection label="Finance">
          <NavItem icon={<Wallet />} label="Billing" {...item("billing")} />
          <NavItem icon={<ChartColumn />} label="Reports" disabled />
        </SidebarSection>
        <SidebarSection label="Account">
          <NavItem icon={<Settings />} label="Settings" {...item("settings")} />
        </SidebarSection>
      </Sidebar>
    </div>
  );
}
