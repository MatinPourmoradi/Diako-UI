import { NotificationPanel, type NotificationPanelProps } from "diakokit";
import { AtSign, CircleAlert } from "lucide-react";
import { useState } from "react";

const ITEMS: NotificationPanelProps["items"] = [
  {
    id: "1",
    icon: <AtSign />,
    tone: "brand",
    content: "Sara mentioned you in Q3 report",
    time: "5 min",
    read: false,
  },
  {
    id: "2",
    icon: <CircleAlert />,
    tone: "danger",
    content: "Payment failed for invoice #1042",
    time: "1 h",
    read: false,
  },
  { id: "3", content: "Leo joined the workspace", time: "Yesterday", read: true },
];

export default function MarkRead() {
  const [items, setItems] = useState(ITEMS);
  return (
    <div className="w-full max-w-sm">
      <NotificationPanel
        items={items}
        onMarkAllRead={() => setItems((list) => list.map((item) => ({ ...item, read: true })))}
      />
    </div>
  );
}
