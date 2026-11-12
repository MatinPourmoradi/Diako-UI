import { IconButton } from "@halo/ui";
import { Bell, Search, Settings } from "lucide-react";

export default function Overview() {
  return (
    <>
      <IconButton variant="soft" icon={<Search />} aria-label="Search" />
      <IconButton variant="soft" icon={<Bell />} aria-label="Notifications, 3 unread" dot />
      <IconButton variant="soft" icon={<Settings />} aria-label="Settings" />
    </>
  );
}
