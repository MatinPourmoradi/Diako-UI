import type { ComponentDoc } from "../../types.ts";
import DisabledOptions from "./examples/disabled-options.tsx";
import disabledOptionsCode from "./examples/disabled-options.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Multiple from "./examples/multiple.tsx";
import multipleCode from "./examples/multiple.tsx?raw";
import Groups from "./examples/groups.tsx";
import groupsCode from "./examples/groups.tsx?raw";
import VariantsRadius from "./examples/variants-radius.tsx";
import variantsRadiusCode from "./examples/variants-radius.tsx?raw";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "In a form",
      description:
        "The list grows from the trigger; the selected option is 600 weight with a check at inline-end.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Sizes, soft, invalid and disabled",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Icons and descriptions",
      description:
        "Each option can carry an icon and a second line. The chosen option's icon shows in the trigger.",
      Component: Icons,
      code: iconsCode,
    },
    {
      title: "Groups",
      description: "Options with the same group are listed under its heading.",
      Component: Groups,
      code: groupsCode,
    },
    {
      title: "Multiple selection",
      description: "multiple keeps the list open while you pick; the trigger lists the choices.",
      Component: Multiple,
      code: multipleCode,
    },
    {
      title: "Controlled",
      description: "Change one select and the other follows.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled options",
      description: "A disabled option stays visible but cannot be picked.",
      Component: DisabledOptions,
      code: disabledOptionsCode,
    },
    {
      title: "Variants and radius",
      description: "outline, soft and underline, plus the corner shapes.",
      Component: VariantsRadius,
      code: variantsRadiusCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space / ↓", action: "Opens the list on the trigger." },
    { keys: "↑ / ↓", action: "Moves the highlight; typing jumps to a matching option." },
    { keys: "Enter", action: "Selects the highlighted option and closes." },
    { keys: "Escape", action: "Closes without changing, and returns focus to the trigger." },
  ],
  responsive: [
    "The list is at least as wide as the trigger and never taller than the space available.",
    "Below sm, long lists read better in a BottomSheet.",
  ],
};

export default doc;
