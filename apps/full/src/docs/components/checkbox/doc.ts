import type { ComponentDoc } from "../../types.ts";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import LineThrough from "./examples/line-through.tsx";
import lineThroughCode from "./examples/line-through.tsx?raw";
import Group from "./examples/group.tsx";
import groupCode from "./examples/group.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Indeterminate from "./examples/indeterminate.tsx";
import indeterminateCode from "./examples/indeterminate.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Label, description and states",
      description: "Checked is the selection colour; the box pops and the tick draws itself.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Indeterminate parent",
      description: "Toggle the children: the parent shows a dash while only some are checked.",
      Component: Indeterminate,
      code: indeterminateCode,
    },
    {
      title: "Sizes",
      description: "Box 16, 20 (default) and 24 px; the label text follows.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Tones",
      description: "The fill when checked. Default is the panel's selection colour.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Controlled",
      description: "checked and onCheckedChange keep the state in your hands.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Group",
      description: "Several checkboxes under one legend, with select all. The count follows.",
      Component: Group,
      code: groupCode,
    },
    {
      title: "Task list",
      description: "lineThrough strikes the label while checked. Tick a task.",
      Component: LineThrough,
      code: lineThroughCode,
    },
    {
      title: "Disabled",
      Component: Disabled,
      code: disabledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the checkbox." },
    { keys: "Space", action: "Toggles it." },
  ],
  responsive: [
    "The whole label is the click target; keep 12px (gap-3) between stacked checkboxes on touch screens.",
    "Long labels wrap beside the box; the box stays on the first line.",
  ],
};

export default doc;
