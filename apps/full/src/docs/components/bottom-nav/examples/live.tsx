import { BottomNav } from "diakokit";
import { Bell, Home, Search, User } from "lucide-react";
import { useState } from "react";

const TABS = [
  { id: "home", label: "Home", icon: <Home /> },
  { id: "search", label: "Search", icon: <Search /> },
  { id: "alerts", label: "Alerts", icon: <Bell />, dot: true },
  { id: "me", label: "Profile", icon: <User /> },
];

export default function Live() {
  const [active, setActive] = useState("home");
  return (
    <div
      className="relative w-full max-w-sm overflow-hidden rounded-lg border border-border"
      onClickCapture={(event) => {
        const link = (event.target as HTMLElement).closest("a");
        if (!link) return;
        event.preventDefault();
        setActive(link.getAttribute("href")?.slice(1) ?? "home");
      }}
    >
      <BottomNav
        items={TABS.map((tab) => ({
          href: `#${tab.id}`,
          label: tab.label,
          icon: tab.icon,
          active: tab.id === active,
          dot: tab.dot && active !== tab.id,
        }))}
      />
    </div>
  );
}
