import { Avatar, Badge, IconButton } from "diakokit";
import { Bell, Mail } from "lucide-react";

export default function OnAvatar() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <span className="relative inline-flex">
        <Avatar name="Sara Ahmadi" size="lg" />
        <Badge tone="danger" size="sm" className="absolute -inset-e-1 -top-1">
          5
        </Badge>
      </span>
      <span className="relative inline-flex">
        <IconButton icon={<Bell />} variant="secondary" aria-label="Notifications, 12 new" />
        <Badge tone="brand" size="sm" className="absolute -inset-e-1.5 -top-1.5">
          12
        </Badge>
      </span>
      <span className="relative inline-flex">
        <IconButton icon={<Mail />} variant="secondary" aria-label="Inbox, 99+ unread" />
        <Badge tone="danger" size="sm" className="absolute -inset-e-2 -top-1.5">
          99+
        </Badge>
      </span>
    </div>
  );
}
