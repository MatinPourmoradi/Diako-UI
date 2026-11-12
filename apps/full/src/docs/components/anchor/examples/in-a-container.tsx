import { Anchor, type AnchorItem } from "@halo/ui";
import { useState } from "react";

const SECTIONS: AnchorItem[] = [
  { id: "demo-profile", label: "Profile" },
  { id: "demo-security", label: "Security" },
  { id: "demo-sessions", label: "Sessions", level: 2 },
  { id: "demo-notifications", label: "Notifications" },
  { id: "demo-billing", label: "Billing" },
];

export default function InAContainer() {
  // The Anchor follows this element's scroll instead of the window's.
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
      <div ref={setContainer} className="h-72 overflow-y-auto rounded-card bg-tile p-(--pad-card-compact)">
        {SECTIONS.map(({ id, label }) => (
          <section key={id} id={id} tabIndex={-1} className="min-h-48 scroll-mt-4 outline-none">
            <h3 className="text-h4 text-primary">{label}</h3>
            <p className="text-body text-secondary">Settings for {label.toLowerCase()} go here.</p>
          </section>
        ))}
      </div>
      <Anchor items={SECTIONS} container={container} offset={24} title="Settings" />
    </div>
  );
}
