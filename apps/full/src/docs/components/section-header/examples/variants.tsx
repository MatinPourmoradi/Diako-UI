import { Button, DropdownMenu, IconButton, SectionHeader } from "diakokit";
import { Ellipsis, Plus } from "lucide-react";

export default function Variants() {
  return (
    <div className="flex w-full flex-col gap-8">
      <SectionHeader title="Recent orders" description="Orders placed in the last 30 days." />
      <SectionHeader
        title="Team members"
        count={12}
        actions={
          <>
            <Button size="sm" variant="secondary" leadingIcon={<Plus />}>
              Invite
            </Button>
            <DropdownMenu
              trigger={
                <IconButton size="sm" variant="ghost" icon={<Ellipsis />} aria-label="More team actions" />
              }
              items={[{ label: "Export list" }, { label: "Manage roles" }]}
            />
          </>
        }
      />
    </div>
  );
}
