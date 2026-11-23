import type { ComponentDoc } from "../../types.ts";
import EditForm from "./examples/edit-form.tsx";
import editFormCode from "./examples/edit-form.tsx?raw";
import ScrollBehavior from "./examples/scroll-behavior.tsx";
import scrollBehaviorCode from "./examples/scroll-behavior.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A short form",
      description:
        "The footer's submit button targets the form by id. The dialog scales in from 0.96 while the scrim fades.",
      Component: EditForm,
      code: editFormCode,
    },
    {
      title: "Sizes",
      description:
        "sm, md (the default) and lg for forms; xl and 2xl for tables and previews; full for editors.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Scroll inside or outside",
      description:
        '`scrollBehavior="inside"` (the default) caps the dialog at the viewport and scrolls its body. `outside` lets the dialog grow and scrolls the layer behind it, which suits long reading.',
      Component: ScrollBehavior,
      code: scrollBehaviorCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Cycles through the dialog; focus stays inside while it is open." },
    { keys: "Escape", action: "Closes it and returns focus to the trigger." },
  ],
  responsive: [
    "Width is capped by its size and the viewport, keeping 24px around it. Inside scrolling keeps the height within the viewport.",
    "Longer tasks belong in a Drawer or a page.",
  ],
};

export default doc;
