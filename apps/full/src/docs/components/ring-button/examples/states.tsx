import { RingButton } from "diakokit";
import { Bell, Plus } from "lucide-react";
import { useState } from "react";

export default function States() {
  const [unread, setUnread] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-tile bg-canvas p-(--pad-tile)">
      {/* Click the bell to mark everything read. */}
      <RingButton
        icon={<Bell />}
        interaction="ring"
        dot={unread}
        aria-label={unread ? "Notifications, 3 unread" : "Notifications"}
        onClick={() => setUnread((value) => !value)}
      />
      <RingButton icon={<Plus />} interaction="turn" disabled aria-label="Add (disabled)" />
      <RingButton
        variant="ink"
        icon={<Plus />}
        interaction="turn"
        disabled
        aria-label="Add, ink (disabled)"
      />
    </div>
  );
}
