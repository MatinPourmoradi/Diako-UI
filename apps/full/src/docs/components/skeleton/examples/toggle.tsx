import { Avatar, Skeleton, Switch } from "diakokit";
import { useState } from "react";

export default function Toggle() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Switch checked={loaded} onCheckedChange={setLoaded} label="Show content" />
      <div className="flex items-center gap-3 rounded-card border border-subtle p-4" aria-busy={!loaded}>
        {loaded ? (
          <Avatar name="Sara Ahmadi" />
        ) : (
          <Skeleton shape="circle" width="var(--avatar-md)" height="var(--avatar-md)" />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {loaded ? (
            <>
              <span className="text-label text-primary">Sara Ahmadi</span>
              <span className="text-body-sm text-muted">Approved 3 requests today</span>
            </>
          ) : (
            <>
              <Skeleton shape="line" width="50%" />
              <Skeleton shape="line" width="80%" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
