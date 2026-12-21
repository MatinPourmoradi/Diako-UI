import { StatCard, Switch } from "diakokit";
import { useState } from "react";

export default function LoadingDeltas() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex w-full flex-col gap-4">
      <Switch checked={loading} onCheckedChange={setLoading} label="Loading" />
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard
          loading={loading}
          label="Revenue"
          value="$48,210"
          delta={{ value: "12%", direction: "up", "aria-label": "up 12 percent" }}
          meta="vs last month"
        />
        <StatCard
          loading={loading}
          label="Churn"
          value="2.4%"
          delta={{ value: "0.3%", direction: "down", "aria-label": "down 0.3 percent" }}
          meta="vs last month"
        />
        <StatCard
          loading={loading}
          label="Seats"
          value="128"
          delta={{ value: "0", direction: "flat", "aria-label": "no change" }}
          meta="vs last month"
        />
      </div>
    </div>
  );
}
