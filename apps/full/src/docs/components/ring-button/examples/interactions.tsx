import { RingButton } from "diakokit";
import { ArrowUpRight, Bell, Plus } from "lucide-react";

export default function Interactions() {
  // Hover each: the plus turns, the arrow tilts, the bell swings once. Pick by the icon's meaning.
  return (
    <>
      <RingButton icon={<Plus />} interaction="turn" aria-label="Add widget" />
      <RingButton
        icon={<ArrowUpRight className="rtl:-scale-x-100" />}
        interaction="tilt"
        aria-label="Open report"
      />
      <RingButton icon={<Bell />} interaction="ring" dot aria-label="Notifications, 2 unread" />
    </>
  );
}
