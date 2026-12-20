import { Badge, BentoGrid, BentoItem, Link, StatTile, Tile, TileHead, TileLabel } from "diakokit";
import { Activity, Clock, ShieldCheck, Users } from "lucide-react";
import { useState } from "react";

const PERIODS = [
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
];
const RUNS = { week: 1395, month: 5820 } as const;

export default function Dashboard() {
  const [period, setPeriod] = useState<keyof typeof RUNS>("week");
  // Mixed sizes, one ink tile, one colour tile. Tiles rise in turn the first time the grid is seen.
  return (
    <BentoGrid className="w-full">
      <BentoItem colSpan={5} rowSpan={2}>
        <StatTile
          icon={<Activity />}
          label="Authorized runs"
          figure={{
            value: RUNS[period],
            size: "xl",
            animate: true,
            "aria-label": `${RUNS[period]} authorized runs`,
          }}
          period={{
            value: period,
            options: PERIODS,
            onChange: (value) => setPeriod(value as keyof typeof RUNS),
          }}
          footer={<Badge tone="up">+12%</Badge>}
        />
      </BentoItem>
      <BentoItem colSpan={4}>
        <StatTile
          icon={<Clock />}
          label="Median approval"
          figure={{ value: 14, unit: "min", animate: true }}
        />
      </BentoItem>
      <BentoItem colSpan={3}>
        <StatTile
          tone="ink"
          icon={<ShieldCheck />}
          label="Coverage"
          figure={{ value: 84, unit: "%", animate: true }}
        />
      </BentoItem>
      <BentoItem colSpan={4}>
        <StatTile
          icon={<Users />}
          label="Active admins"
          figure={{ value: 32, animate: true }}
          footer={<Link href="#admins">View all</Link>}
        />
      </BentoItem>
      <BentoItem colSpan={3}>
        <Tile tone="brand">
          <TileHead title="Enable SSO" />
          <TileLabel>Let people sign in with your identity provider.</TileLabel>
        </Tile>
      </BentoItem>
    </BentoGrid>
  );
}
