import type { ComponentDoc } from "../../types.ts";
import Delays from "./examples/delays.tsx";
import delaysCode from "./examples/delays.tsx?raw";
import Tooltips from "./examples/tooltips.tsx";
import tooltipsCode from "./examples/tooltips.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/ui/tooltip.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Labels and shortcuts",
      description:
        "Start and end are logical sides, so they follow the reading direction. The tooltip fades and shifts 4px from its side.",
      Component: Tooltips,
      code: tooltipsCode,
    },
    {
      title: "Delays",
      description:
        "delay sets how soon it opens on hover (0 = instant); closeDelay how long it stays. IconButton and FloatingRail take tooltipDelay.",
      Component: Delays,
      code: delaysCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Focusing the trigger opens the tooltip at once." },
    { keys: "Escape", action: "Closes it." },
  ],
  responsive: [
    "Touch screens have no hover: never put essential information only in a tooltip.",
    "The tooltip flips to stay inside the viewport.",
  ],
};

export default doc;
