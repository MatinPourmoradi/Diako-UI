import { Badge, StatTile } from "@halo/ui";
import { Clock, CreditCard, Gauge } from "lucide-react";

export default function Figures() {
  return (
    <div className="grid w-full grid-cols-1 gap-(--gap-bento) rounded-[calc(var(--radius-tile)+var(--gap-bento))] bg-canvas p-(--gap-bento) sm:grid-cols-3">
      {/* Only the unit is tinted; the digits stay ink. Numbers count up the first time they are seen. */}
      <StatTile
        icon={<CreditCard />}
        label="Monthly spend"
        figure={{ value: 2480, unit: "$", unitPosition: "before", secondary: "/ mo", animate: true }}
        footer={<Badge tone="down">−4%</Badge>}
      />
      <StatTile
        icon={<Clock />}
        label="Time to approve"
        figure={{ value: 6.5, unit: "min", format: { maximumFractionDigits: 1 }, animate: true }}
      />
      <StatTile tone="ink" icon={<Gauge />} label="Uptime" figure={{ value: "99.98", unit: "%" }} />
    </div>
  );
}
