import type { ComponentDoc } from "../../types.ts";
import CustomFooter from "./examples/custom-footer.tsx";
import customFooterCode from "./examples/custom-footer.tsx?raw";
import NotDismissable from "./examples/not-dismissable.tsx";
import notDismissableCode from "./examples/not-dismissable.tsx?raw";
import Backdrop from "./examples/backdrop.tsx";
import backdropCode from "./examples/backdrop.tsx?raw";
import Placement from "./examples/placement.tsx";
import placementCode from "./examples/placement.tsx?raw";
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
    {
      title: "Placement",
      description: "center (default), top for search-like dialogs, bottom for thumb reach on phones.",
      Component: Placement,
      code: placementCode,
    },
    {
      title: "Backdrop",
      description: "opaque (default), blur, or transparent.",
      Component: Backdrop,
      code: backdropCode,
    },
    {
      title: "Not dismissable",
      description:
        "dismissable={false}: a click outside does nothing, so typed input is not lost. Escape and the buttons still close it.",
      Component: NotDismissable,
      code: notDismissableCode,
    },
    {
      title: "Without the close button",
      description:
        "hideClose removes the ×; the footer must then offer a way out. Here a short success message.",
      Component: CustomFooter,
      code: customFooterCode,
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
