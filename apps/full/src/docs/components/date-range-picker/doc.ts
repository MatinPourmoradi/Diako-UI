import type { ComponentDoc } from "../../types.ts";
import Summary from "./examples/summary.tsx";
import summaryCode from "./examples/summary.tsx?raw";
import Jalali from "./examples/jalali.tsx";
import jalaliCode from "./examples/jalali.tsx?raw";
import Report from "./examples/report.tsx";
import reportCode from "./examples/report.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Presets and a two-month calendar",
      description:
        "A preset applies at once and is marked when it matches the value. Only a complete range is emitted.",
      Component: Report,
      fresh: true,
      code: reportCode,
    },
    { title: "Jalali", Component: Jalali, code: jalaliCode },
    {
      title: "Controlled, with a summary",
      description: "The range lives in your state: here it prices a stay by the number of nights.",
      Component: Summary,
      code: summaryCode,
    },
  ],
  keyboard: [
    { keys: "↑ / ↓", action: "Moves between presets." },
    { keys: "Tab", action: "From the presets to the calendar." },
    { keys: "Arrows / Page keys", action: "Move through days as in DatePicker; Enter picks an end." },
  ],
  responsive: [
    "Two months side by side where they fit (from 672px, or 896px with presets), else one. Under 640px the presets wrap above it.",
    "The trigger fills its container and truncates a long range.",
  ],
};

export default doc;
