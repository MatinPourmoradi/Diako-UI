import { BottomNav } from "diakokit";
import { Bell, House, Menu, ShoppingCart, Users } from "lucide-react";
import { useState } from "react";

export default function Tabs() {
  const [page, setPage] = useState("/home");
  const items = [
    { href: "/home", label: "Home", icon: <House /> },
    { href: "/orders", label: "Orders", icon: <ShoppingCart /> },
    { href: "/customers", label: "Customers", icon: <Users /> },
    { href: "/alerts", label: "Alerts", icon: <Bell />, dot: true },
    { href: "/more", label: "More", icon: <Menu /> },
  ].map((item) => ({ ...item, active: item.href === page }));

  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-tile border border-subtle">
      <div className="h-40 bg-page" />
      <BottomNav
        items={items}
        // In an app, render your router's link and derive `active` from the route.
        renderLink={(item) => (
          <a
            onClick={(event) => {
              event.preventDefault();
              setPage(item.href);
            }}
          />
        )}
      />
    </div>
  );
}
