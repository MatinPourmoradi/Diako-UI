import { IconButton } from "@halo/ui";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

const REFRESH_MS = 2000;

export default function States() {
  const [refreshing, setRefreshing] = useState(false);

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), REFRESH_MS);
  };

  return (
    <>
      <IconButton
        variant="secondary"
        icon={<RefreshCw />}
        aria-label="Refresh"
        loading={refreshing}
        onClick={refresh}
      />
      <IconButton variant="secondary" icon={<RefreshCw />} aria-label="Refresh" disabled />
    </>
  );
}
