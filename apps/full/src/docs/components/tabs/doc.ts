import type { ComponentDoc } from "../../types.ts";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import FullWidth from "./examples/full-width.tsx";
import fullWidthCode from "./examples/full-width.tsx?raw";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import VariantsAll from "./examples/variants-all.tsx";
import variantsAllCode from "./examples/variants-all.tsx?raw";
import Pill from "./examples/pill.tsx";
import pillCode from "./examples/pill.tsx?raw";
import Underline from "./examples/underline.tsx";
import underlineCode from "./examples/underline.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Underline",
      description:
        "Sections of one page. The ink underline glides to the active tab; a count rides in a small Badge. A disabled tab stays focusable so it can be discovered, but it never activates.",
      Component: Underline,
      code: underlineCode,
    },
    {
      title: "Pill",
      description: "Sibling views inside one page: the selection pill glides behind the labels.",
      Component: Pill,
      code: pillCode,
    },
    {
      title: "All variants",
      description:
        "underline for sections of a page; pill, solid and bordered for switching views. The indicator glides to the tab you pick.",
      Component: VariantsAll,
      code: variantsAllCode,
    },
    {
      title: "Sizes",
      description: "sm 32, md and lg 48 px tall.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Tones",
      description: "The colour of the active pill.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Icons and counts",
      description: "An icon before the label, a count after it.",
      Component: Icons,
      code: iconsCode,
    },
    {
      title: "Full width",
      description: "fullWidth shares the row equally, as on a phone.",
      Component: FullWidth,
      code: fullWidthCode,
    },
    {
      title: "Controlled",
      description: "The active tab lives in your state; buttons outside move it.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled tab",
      description: "A disabled tab is skipped by the arrow keys.",
      Component: Disabled,
      code: disabledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the active tab, then into its panel." },
    { keys: "Arrow keys", action: "Move between tabs and activate them, following the reading direction." },
    { keys: "Home / End", action: "Jump to the first or last tab." },
  ],
  responsive: [
    "The tab row never wraps: on narrow screens it scrolls sideways, and the indicator scrolls with it.",
    "Keep labels to one or two words so most rows fit a phone without scrolling.",
  ],
};

export default doc;
