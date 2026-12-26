import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";
import { loadDoc } from "./docs/catalog.ts";

// The soft edges in styles.css wait for this: a graphics card needs a moment to prepare them on a first visit, and
// the page should not stay blank for that long.
new PerformanceObserver((_, observer) => {
  document.documentElement.dataset.painted = "";
  observer.disconnect();
}).observe({ type: "paint", buffered: true });

// A component's examples arrive before React takes the page over; were it to wait for them half way, it would
// throw away the HTML that is already on screen.
const slug = /\/components\/([^/]+)\/?$/.exec(location.pathname)?.[1];
if (slug) await loadDoc(slug).catch(() => undefined);

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});
