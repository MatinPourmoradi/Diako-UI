import type { ComponentDoc } from "../../types.ts";
import TonesDisabled from "./examples/tones-disabled.tsx";
import tonesDisabledCode from "./examples/tones-disabled.tsx?raw";
import IconsFull from "./examples/icons-full.tsx";
import iconsFullCode from "./examples/icons-full.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Track and plain",
      description:
        "The default sits in a sunken track; `plain` drops it under a chart. Options are typed, so `onChange` receives the option's value type.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Sizes",
      description: "sm 32 (default), md 40 and lg 48 px.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Icons and full width",
      description: "An icon before each label; fullWidth shares the row.",
      Component: IconsFull,
      code: iconsFullCode,
    },
    {
      title: "Tones and a disabled option",
      description: "The selected item takes the tone; one option can be off.",
      Component: TonesDisabled,
      code: tonesDisabledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the selected option." },
    { keys: "Arrow keys", action: "Select the previous or next option, following the reading direction." },
  ],
  responsive: [
    "Fits its content and never stretches; at most five short options keep it inside a phone's width.",
  ],
};

export default doc;
