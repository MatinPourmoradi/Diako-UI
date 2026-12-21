import type { ComponentDoc } from "../../types.ts";
import Committed from "./examples/committed.tsx";
import committedCode from "./examples/committed.tsx?raw";
import StartEnd from "./examples/start-end.tsx";
import startEndCode from "./examples/start-end.tsx?raw";
import Marks from "./examples/marks.tsx";
import marksCode from "./examples/marks.tsx?raw";
import SizesTones from "./examples/sizes-tones.tsx";
import sizesTonesCode from "./examples/sizes-tones.tsx?raw";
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
    {
      title: "Sizes and tones",
      description: "Track and thumb in three sizes; the fill takes the tone.",
      Component: SizesTones,
      code: sizesTonesCode,
    },
    {
      title: "Steps with marks",
      description: "step snaps the thumb; marks label the stops under the track.",
      Component: Marks,
      code: marksCode,
    },
    {
      title: "Start and end content",
      description: "Icons at both ends say what the extremes mean.",
      Component: StartEnd,
      code: startEndCode,
    },
    {
      title: "Save on release",
      description: "onValueChange runs while dragging; onValueCommitted once on release: save there.",
      Component: Committed,
      code: committedCode,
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
