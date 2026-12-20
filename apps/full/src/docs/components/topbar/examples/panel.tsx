import { Avatar, ContextSwitcher, DropdownMenu, IconButton, Input, Kbd, Topbar, useToast } from "diakokit";
import { Bell, Boxes, PanelLeft, Search, Settings } from "lucide-react";

export default function Panel() {
  const toast = useToast();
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
            <Input
              variant="soft"
              type="search"
              placeholder="Search"
              aria-label="Search"
              leadingIcon={<Search />}
              action={<Kbd keys={["Mod", "K"]} />}
              className="hidden w-80 max-w-full sm:flex"
            />
          </>
        }
        end={
          <>
            <DropdownMenu
              trigger={<ContextSwitcher icon={<Boxes />} label="Acme Store" className="max-md:hidden" />}
              items={[
                { type: "label", label: "Workspaces" },
                { label: "Acme Store", checked: true },
                { label: "Acme Wholesale", checked: false },
                { type: "separator" },
                { label: "Create workspace", onSelect: () => toast.show({ title: "Create workspace" }) },
              ]}
            />
            <IconButton variant="soft" icon={<Search />} aria-label="Search" className="sm:hidden" />
            <IconButton variant="soft" icon={<Bell />} dot aria-label="Notifications, 3 unread" />
            <IconButton variant="soft" icon={<Settings />} aria-label="Settings" className="max-sm:hidden" />
            <DropdownMenu
              trigger={
                <button
                  type="button"
                  aria-label="Account"
                  className="rounded-full outline-none focus-visible:shadow-focus"
                >
                  <Avatar name="Sara Ahmadi" />
                </button>
              }
              items={[
                { type: "label", label: "Sara Ahmadi" },
                { label: "Profile" },
                { label: "Billing" },
                { type: "separator" },
                { label: "Sign out", danger: true },
              ]}
            />
          </>
        }
      />
    </div>
  );
}
