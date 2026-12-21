import { Card, Skeleton, Switch } from "diakokit";
import { useState } from "react";

export default function Loading() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Switch checked={loading} onCheckedChange={setLoading} label="Loading" />
      <Card title="Recent activity" aria-busy={loading}>
        {loading ? (
          <div className="flex flex-col gap-2">
            <Skeleton shape="line" />
            <Skeleton shape="line" width="70%" />
            <Skeleton shape="line" width="85%" />
          </div>
        ) : (
          <ul className="flex flex-col gap-2 text-body-sm text-secondary">
            <li>Sara approved request #204</li>
            <li>Leo invited 2 members</li>
            <li>Backup finished at 02:00</li>
          </ul>
        )}
      </Card>
    </div>
  );
}
