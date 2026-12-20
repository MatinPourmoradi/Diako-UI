import { Avatar, Breadcrumb, IconButton, Topbar } from "diakokit";
import { Bell, PanelLeft } from "lucide-react";

export default function WithBreadcrumb() {
  return (
    <div className="w-full rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento)">
      <Topbar
        sticky={false}
        start={
          <>
            <IconButton
              variant="ghost"
              icon={<PanelLeft className="rtl:-scale-x-100" />}
              aria-label="Toggle sidebar"
            />
            <Breadcrumb items={[{ label: "Settings", href: "#" }, { label: "Billing" }]} />
          </>
        }
        end={
          <>
            <IconButton variant="soft" icon={<Bell />} aria-label="Notifications" />
            <Avatar name="Sara Ahmadi" />
          </>
        }
      />
    </div>
  );
}
