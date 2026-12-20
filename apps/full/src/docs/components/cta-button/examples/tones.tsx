import { CtaButton, Tile } from "diakokit";

export default function Tones() {
  // Hover: the arrow disc slides toward inline-end. `magnetic` adds a small pull toward the pointer.
  return (
    <div className="flex flex-wrap items-center gap-4">
      <CtaButton magnetic>Review requests</CtaButton>
      <CtaButton tone="brand" size="md">
        See plans
      </CtaButton>
      <Tile tone="ink" className="flex-row items-center">
        <CtaButton tone="accent">Continue</CtaButton>
      </Tile>
    </div>
  );
}
