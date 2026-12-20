import { IconButton } from "diakokit";
import { Bell, ChevronRight, MoreHorizontal } from "lucide-react";

export default function OnATile() {
  return (
    // The dot's halo matches the ground behind the button: re-point it on non-surface grounds.
    <div className="flex items-center gap-2 rounded-tile bg-tile p-(--pad-tile) [--icon-button-dot-halo:var(--tile-bg)]">
      <IconButton variant="ghost" icon={<Bell />} aria-label="Notifications, 1 unread" dot />
      <IconButton variant="ghost" icon={<MoreHorizontal />} aria-label="More actions" />
      {/* Directional icons mirror in RTL. */}
      <IconButton variant="ghost" icon={<ChevronRight className="rtl:-scale-x-100" />} aria-label="Next" />
    </div>
  );
}
