import { IconButton, NotificationPanel, type NotificationPanelItem } from "diakokit";
import { AlertTriangle, AtSign, Bell, Package } from "lucide-react";
import { useState } from "react";

const INITIAL: NotificationPanelItem[] = [
  {
    id: "1",
    icon: <AtSign />,
    tone: "brand",
    content: "Sara mentioned you in request #208: “Can you check the printer?”",
    time: "2 min ago",
    read: false,
  },
  {
    id: "2",
    icon: <AlertTriangle />,
    tone: "danger",
    content: "Backup failed on Reception PC.",
    time: "1 hour ago",
    read: false,
  },
  { id: "3", icon: <Package />, content: "Order #1042 was delivered.", time: "Yesterday", read: true },
];

export default function Inbox() {
  const [items, setItems] = useState(INITIAL);
  const [tab, setTab] = useState("all");
  const unread = items.filter((item) => !item.read).length;
  const shown = tab === "unread" ? items.filter((item) => !item.read) : items;
  const markRead = (id: string) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item)));

  return (
    <NotificationPanel
      trigger={
        <IconButton
          variant="soft"
          icon={<Bell />}
          dot={unread > 0}
          aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        />
      }
      items={shown}
      tabs={[
        { value: "all", label: "All" },
        { value: "unread", label: "Unread", badge: unread || undefined },
      ]}
      tab={tab}
      onTabChange={setTab}
      onItemClick={markRead}
      onMarkAllRead={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
      footerHref="#notifications"
    />
  );
}
