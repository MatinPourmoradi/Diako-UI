import type { ComponentDoc } from "../../types.ts";
import Custom from "./examples/custom.tsx";
import customCode from "./examples/custom.tsx?raw";
import Confirm from "./examples/confirm.tsx";
import confirmCode from "./examples/confirm.tsx?raw";
import Async from "./examples/async.tsx";
import asyncCode from "./examples/async.tsx?raw";
import IconOnly from "./examples/icon-only.tsx";
import iconOnlyCode from "./examples/icon-only.tsx?raw";
import Magnetic from "./examples/magnetic.tsx";
import magneticCode from "./examples/magnetic.tsx?raw";
import Radius from "./examples/radius.tsx";
import radiusCode from "./examples/radius.tsx?raw";
import AsLink from "./examples/as-link.tsx";
import asLinkCode from "./examples/as-link.tsx?raw";
import Block from "./examples/block.tsx";
import blockCode from "./examples/block.tsx?raw";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Icons from "./examples/icons.tsx";
import iconsCode from "./examples/icons.tsx?raw";
import Loading from "./examples/loading.tsx";
import loadingCode from "./examples/loading.tsx?raw";
import Overview from "./examples/overview.tsx";
import overviewCode from "./examples/overview.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Primary with secondary",
      description: "One primary action per region, paired with a quieter one.",
      Component: Overview,
      code: overviewCode,
    },
    {
      title: "Variants",
      description: "Brand is for the single promotional action of a view; never next to primary.",
      Component: Variants,
      code: variantsCode,
    },
    { title: "Sizes", description: "32, 40 and 48px tall.", Component: Sizes, code: sizesCode },
    {
      title: "With icons",
      description: "Lucide icons at stroke 1.5. Mirror directional icons with rtl:-scale-x-100.",
      Component: Icons,
      code: iconsCode,
    },
    {
      title: "Loading",
      description: "Click to see it. The button keeps its width and focus, and ignores clicks.",
      Component: Loading,
      code: loadingCode,
    },
    { title: "Disabled", Component: Disabled, code: disabledCode },
    {
      title: "As a link",
      description: "Use render for navigation, e.g. a router link.",
      Component: AsLink,
      code: asLinkCode,
    },
    { title: "Full width", Component: Block, code: blockCode },
    {
      title: "Radius",
      description:
        "default follows the panel's control radius; full, md, sm and none override it for one button.",
      Component: Radius,
      code: radiusCode,
    },
    {
      title: "Magnetic",
      description:
        "Move the pointer around the first button: it leans toward the pointer. Use it on one hero action at most.",
      Component: Magnetic,
      code: magneticCode,
    },
    {
      title: "Icon only",
      description:
        "For a button with only an icon use IconButton: it requires a name and shows it as a tooltip.",
      Component: IconOnly,
      code: iconOnlyCode,
    },
    {
      title: "Async action",
      description:
        "A real save: loading while the request runs, then a toast. The second fails half the time to show the error path.",
      Component: Async,
      code: asyncCode,
    },
    {
      title: "Destructive with confirmation",
      description: "danger for actions that destroy data, always behind a ConfirmDialog.",
      Component: Confirm,
      code: confirmCode,
    },
    {
      title: "Custom styles",
      description:
        "className is merged last, so tokens you pass win. Here a gradient pill and a dashed add button.",
      Component: Custom,
      code: customCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves focus to the button and shows the focus ring." },
    { keys: "Enter", action: "Activates the button (or follows the link when rendered as one)." },
    { keys: "Space", action: "Activates a native button." },
  ],
  responsive: [
    "Height and padding are fixed by size; labels never wrap or truncate, so keep them to one or two words.",
    "Use block, or w-full sm:w-auto, for full-width buttons in narrow columns and phone forms.",
    "On touch-first screens prefer size lg (48px) for primary actions.",
    "Hover motion (the trailing-icon nudge) only runs on devices that can hover.",
  ],
};

export default doc;
