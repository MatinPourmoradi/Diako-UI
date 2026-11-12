import type { ComponentDoc } from "../../types.ts";
import Adornments from "./examples/adornments.tsx";
import adornmentsCode from "./examples/adornments.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/input.tsx",
      "packages/ui/src/components/ui/field-box.ts",
      "packages/ui/src/components/ui/form-field.tsx",
      "packages/ui/src/components/ui/kbd.tsx",
      "packages/ui/src/lib/merge-refs.ts",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["@base-ui/react", "class-variance-authority", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Sizes",
      description: "32, 40 and 48px. Use a FormField for a visible label.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Icons, affix and shortcut",
      description: "One icon per side. Clicking anywhere in the box focuses the input.",
      Component: Adornments,
      code: adornmentsCode,
    },
    {
      title: "States",
      description: "Invalid, disabled, read-only (lock at inline-end), and an LTR email inside RTL.",
      Component: States,
      code: statesCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Moves focus into the field; the whole box shows the focus ring." }],
  responsive: [
    "Fields fill their container's width; set the width on the container (max-w-sm, a grid column).",
    "Use size lg on phones for primary forms (sign-in, checkout) so targets are 48px.",
    "Set inputMode and autoComplete for the right mobile keyboard (email, tel, numeric).",
  ],
};

export default doc;
