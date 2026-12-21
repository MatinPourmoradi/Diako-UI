import type { ComponentDoc } from "../../types.ts";
import LoadingDeltas from "./examples/loading-deltas.tsx";
import loadingDeltasCode from "./examples/loading-deltas.tsx?raw";
import Hero from "./examples/hero.tsx";
import heroCode from "./examples/hero.tsx?raw";
import Kpis from "./examples/kpis.tsx";
import kpisCode from "./examples/kpis.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A KPI row",
      description: "Numbers count up on first view; deltas carry their sign. Reload to see the skeletons.",
      Component: Kpis,
      code: kpisCode,
    },
    {
      title: "Hero",
      description: "72px, centred: the one headline figure.",
      Component: Hero,
      code: heroCode,
    },
    {
      title: "Deltas and loading",
      description: "Up, down and flat deltas; loading keeps the card's size with skeletons. Toggle it.",
      Component: LoadingDeltas,
      code: loadingDeltasCode,
    },
  ],
  responsive: [
    "A KPI row is 4 across on desktop and 2 across on phones (grid-cols-2 md:grid-cols-4).",
    "The badge wraps under the value when the column is narrow.",
  ],
};

export default doc;
