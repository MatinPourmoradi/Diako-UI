import type { ComponentDoc } from "../../types.ts";
import Custom from "./examples/custom.tsx";
import customCode from "./examples/custom.tsx?raw";
import Types from "./examples/types.tsx";
import typesCode from "./examples/types.tsx?raw";
import Validation from "./examples/validation.tsx";
import validationCode from "./examples/validation.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import Clearable from "./examples/clearable.tsx";
import clearableCode from "./examples/clearable.tsx?raw";
import Radius from "./examples/radius.tsx";
import radiusCode from "./examples/radius.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";
import Adornments from "./examples/adornments.tsx";
import adornmentsCode from "./examples/adornments.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";

const doc: ComponentDoc = {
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
    {
      title: "Variants",
      description:
        "outline in forms; soft (borderless) for search and toolbars; underline for dense or editorial forms.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Radius",
      description: "default follows the panel's field radius (a pill); keep one shape per form.",
      Component: Radius,
      code: radiusCode,
    },
    {
      title: "Clearable",
      description: "Type something: × appears and empties the field, then focus returns to it.",
      Component: Clearable,
      code: clearableCode,
    },
    {
      title: "Controlled",
      description: "The value lives in your state. Here it is shown as you type and counted.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Validation",
      description:
        "Check on blur, then live while the error shows. FormField swaps the hint for the error and marks the field invalid.",
      Component: Validation,
      code: validationCode,
    },
    {
      title: "Input types",
      description:
        'Native types bring the right phone keyboard and autofill. Emails, URLs and numbers stay LTR (dir="ltr") in an RTL form.',
      Component: Types,
      code: typesCode,
    },
    {
      title: "Custom styles",
      description: "className styles the box, inputClassName the text inside.",
      Component: Custom,
      code: customCode,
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
