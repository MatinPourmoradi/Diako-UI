import type { ComponentDoc } from "../../types.ts";
import Range from "./examples/range.tsx";
import rangeCode from "./examples/range.tsx?raw";
import Single from "./examples/single.tsx";
import singleCode from "./examples/single.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Single value",
      description: "Base UI Slider. Hover scales the thumb (a documented exception); brand or ink fill.",
      Component: Single,
      code: singleCode,
    },
    {
      title: "Range",
      description: "Pass a [start, end] pair for two thumbs. Use onValueCommitted to save once on release.",
      Component: Range,
      code: rangeCode,
    },
  ],
  keyboard: [
    { keys: "← / →", action: "Steps the value, following the reading direction." },
    { keys: "↑ / ↓", action: "Steps the value up / down." },
    { keys: "Page Up / Page Down", action: "Jumps by a large step." },
    { keys: "Home / End", action: "Jumps to min / max." },
  ],
  responsive: [
    "Fills its container; the whole 20px row is the touch target, and dragging never scrolls the page.",
    "Pair with NumberInput when users need an exact number.",
  ],
};

export default doc;
