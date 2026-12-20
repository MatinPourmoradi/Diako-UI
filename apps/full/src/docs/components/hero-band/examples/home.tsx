import { CtaButton, HeroBand, RingButton } from "diakokit";
import { Bell, Plus } from "lucide-react";

export default function Home() {
  // The greeting types once per session (reload in a new tab to see it again). Press Mod+K to jump to the prompt.
  return (
    <HeroBand
      className="w-full"
      date={new Date()}
      greeting="Good morning, Sara"
      cta={<CtaButton>Review requests</CtaButton>}
      actions={
        <>
          <RingButton icon={<Plus />} interaction="turn" aria-label="New request" />
          <RingButton icon={<Bell />} interaction="ring" dot aria-label="Notifications, 3 unread" />
        </>
      }
      prompt={{ placeholder: "Ask or jump to…", shortcut: ["Mod", "K"] }}
    />
  );
}
