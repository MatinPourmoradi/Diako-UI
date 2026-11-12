import type { ComponentDoc } from "../../types.ts";
import Joined from "./examples/joined.tsx";
import joinedCode from "./examples/joined.tsx?raw";
import MultipleToggle from "./examples/multiple-toggle.tsx";
import multipleToggleCode from "./examples/multiple-toggle.tsx?raw";
import SingleToggle from "./examples/single-toggle.tsx";
import singleToggleCode from "./examples/single-toggle.tsx?raw";
import Split from "./examples/split.tsx";
import splitCode from "./examples/split.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/button-group.tsx",
      "packages/ui/src/components/ui/button.tsx",
      "packages/ui/src/components/ui/spinner.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Joined",
      description:
        "2–4 related actions share their borders; only the outer ends are round, and they swap in RTL.",
      Component: Joined,
      code: joinedCode,
    },
    {
      title: "Toggle group, one at a time",
      description:
        "ToggleButtonGroup + ToggleButton (Base UI ToggleGroup). The pressed segment takes the selection colour.",
      Component: SingleToggle,
      code: singleToggleCode,
    },
    { title: "Toggle group, several at once", Component: MultipleToggle, code: multipleToggleCode },
    {
      title: "Split",
      description: "An action and its chevron, 1px apart. The menu arrives with DropdownMenu (SplitButton).",
      Component: Split,
      code: splitCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves into the group; a toggle group is a single tab stop." },
    { keys: "← / →", action: "Moves between toggles, following the reading direction in RTL." },
    { keys: "Enter / Space", action: "Activates the button, or presses and releases the toggle." },
  ],
  responsive: [
    "Segments never wrap: keep labels short, or switch to icon-only segments on phones.",
    "With more than three options on a narrow screen, prefer a Select.",
  ],
};

export default doc;
