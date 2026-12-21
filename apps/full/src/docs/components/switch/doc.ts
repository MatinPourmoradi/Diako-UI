import type { ComponentDoc } from "../../types.ts";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import ThumbIcon from "./examples/thumb-icon.tsx";
import thumbIconCode from "./examples/thumb-icon.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import SettingsRows from "./examples/settings-rows.tsx";
import settingsRowsCode from "./examples/settings-rows.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Label at inline-end",
      description:
        "Toggle one: the thumb travels with a small overshoot and widens while pressed. It mirrors in RTL.",
      Component: Basics,
      code: basicsCode,
    },
    { title: "Settings rows", Component: SettingsRows, code: settingsRowsCode },
    {
      title: "Sizes",
      description: "Track 32 × 20, 40 × 24 (default) and 48 × 28 px.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Tones",
      description: "The track colour when on.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Thumb icon",
      description:
        "An icon rides in the thumb. Pass a function to change it with the state: flip the theme switch.",
      Component: ThumbIcon,
      code: thumbIconCode,
    },
    {
      title: "Controlled",
      description: "The setting applies at once; here it shows a toast.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled",
      Component: Disabled,
      code: disabledCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the switch." },
    { keys: "Space / Enter", action: "Turns it on or off." },
  ],
  responsive: [
    "Row layout keeps the switch at inline-end at every width; the label and description wrap.",
    "The whole row is the click target, which suits touch screens.",
  ],
};

export default doc;
