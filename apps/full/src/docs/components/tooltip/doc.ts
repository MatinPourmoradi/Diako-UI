import type { ComponentDoc } from "../../types.ts";
import Rich from "./examples/rich.tsx";
import richCode from "./examples/rich.tsx?raw";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Offset from "./examples/offset.tsx";
import offsetCode from "./examples/offset.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Placement from "./examples/placement.tsx";
import placementCode from "./examples/placement.tsx?raw";
import Delays from "./examples/delays.tsx";
import delaysCode from "./examples/delays.tsx?raw";
import Tooltips from "./examples/tooltips.tsx";
import tooltipsCode from "./examples/tooltips.tsx?raw";

const doc: ComponentDoc = {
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
    {
      title: "Placement",
      description: "Four sides times three alignments. start and end follow the reading direction.",
      Component: Placement,
      code: placementCode,
    },
    {
      title: "Tones and arrow",
      description: "Status colours, with an arrow pointing at the trigger.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Offset",
      description: "The gap between the tooltip and its trigger, in px.",
      Component: Offset,
      code: offsetCode,
    },
    {
      title: "Controlled",
      description: "open and onOpenChange: the switch keeps it open, for a guided tip.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled",
      description: "disabled stops it from opening, e.g. when the label is already visible.",
      Component: Disabled,
      code: disabledCode,
    },
    {
      title: "Rich content",
      description: "Content can be more than text: keep it short and never put buttons in it (use Popover).",
      Component: Rich,
      code: richCode,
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
