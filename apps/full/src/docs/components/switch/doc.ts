import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import SettingsRows from "./examples/settings-rows.tsx";
import settingsRowsCode from "./examples/settings-rows.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/switch.tsx",
      "packages/ui/src/components/ui/checkbox.tsx (shared ChoiceLabel)",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Label at inline-end",
      description:
        "Toggle one: the thumb travels with a small overshoot and widens while pressed. It mirrors in RTL.",
      Component: Basics,
      code: basicsCode,
    },
    { title: "Settings rows", Component: SettingsRows, code: settingsRowsCode },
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
