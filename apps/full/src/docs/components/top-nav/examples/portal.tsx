import { Avatar, IconButton, TopNav } from "diakokit";
import { Bell } from "lucide-react";

export default function Portal() {
  return (
    <div className="flex w-full flex-col gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento)">
      <TopNav
        brand={
          <>
            <span className="size-6 shrink-0 rounded-full border-6 border-current" />
            <span>Diako</span>
          </>
        }
        items={[
          { href: "#", label: "Overview", active: true },
          { href: "#orders", label: "Orders" },
          { href: "#invoices", label: "Invoices" },
          { href: "#support", label: "Support" },
        ]}
        end={
          <>
            <IconButton variant="soft" icon={<Bell />} dot aria-label="Notifications, 2 unread" />
            <Avatar name="Sara Ahmadi" />
          </>
        }
      />
      <TopNav
        align="start"
        aria-label="Acme portal"
        brand={<span>Acme portal</span>}
        items={[
          { href: "#", label: "Home" },
          { href: "#plans", label: "Plans", active: true },
          { href: "#help", label: "Help" },
        ]}
      />
    </div>
  );
}
