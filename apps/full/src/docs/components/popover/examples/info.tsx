import { IconButton, Popover, PopoverText } from "diakokit";
import { Info } from "lucide-react";

export default function InfoPopovers() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(["top", "bottom", "start", "end"] as const).map((side) => (
        <Popover
          key={side}
          side={side}
          title="Uptime"
          trigger={<IconButton variant="soft" icon={<Info />} aria-label={`About uptime (${side})`} />}
        >
          <PopoverText>
            Share of the last 30 days the device answered health checks. Above 99% is healthy.
          </PopoverText>
        </Popover>
      ))}
    </div>
  );
}
