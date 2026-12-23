import { useEffect, useSyncExternalStore } from "react";
import { useBlocker, type Blocker } from "react-router";

let dropped = typeof window !== "undefined" && !navigator.onLine;

function subscribe(changed: () => void) {
  const drop = () => {
    dropped = true;
    changed();
  };
  window.addEventListener("offline", drop);
  return () => window.removeEventListener("offline", drop);
}

function Guard({ onChange }: { onChange: (blocker: Blocker) => void }) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !navigator.onLine && currentLocation.pathname !== nextLocation.pathname,
  );
  useEffect(() => onChange(blocker), [blocker, onChange]);
  return null;
}

/**
 * Holds a visit to another page while there is no connection: the page could not arrive, and the browser would put
 * its own error in the site's place. It starts with the first lost connection, because the router complains about
 * every in-page link as long as a blocker is there.
 */
export function OfflineGuard(props: { onChange: (blocker: Blocker) => void }) {
  const needed = useSyncExternalStore(
    subscribe,
    () => dropped,
    () => false,
  );
  return needed && <Guard {...props} />;
}
