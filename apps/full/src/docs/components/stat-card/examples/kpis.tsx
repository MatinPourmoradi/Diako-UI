import { Button, Card, StatCard } from "@halo/ui";
import { useState } from "react";

export default function Kpis() {
  const [loading, setLoading] = useState(false);
  const reload = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };
  return (
    <div className="flex w-full flex-col gap-4">
      <Card padding="compact">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          <StatCard
            label="Active sessions"
            value={1395}
            loading={loading}
            delta={{ value: "+33%", direction: "up", "aria-label": "up 33 percent" }}
          />
          <StatCard
            label="Pending approvals"
            value={18}
            loading={loading}
            delta={{ value: "−4%", direction: "down", "aria-label": "down 4 percent" }}
          />
          <StatCard
            label="Median wait"
            value="6m 12s"
            loading={loading}
            delta={{ value: "0%", direction: "flat", "aria-label": "no change" }}
          />
          <StatCard
            label="Uptime"
            value={99.98}
            format={{ maximumFractionDigits: 2 }}
            loading={loading}
            meta="Last 30 days"
          />
        </div>
      </Card>
      <Button size="sm" variant="secondary" onClick={reload} className="self-start">
        Reload (shows skeletons)
      </Button>
    </div>
  );
}
