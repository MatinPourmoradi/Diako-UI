import type { ComponentDoc } from "../../types.ts";
import Loading from "./examples/loading.tsx";
import loadingCode from "./examples/loading.tsx?raw";
import Padding from "./examples/padding.tsx";
import paddingCode from "./examples/padding.tsx?raw";
import WithImage from "./examples/with-image.tsx";
import withImageCode from "./examples/with-image.tsx?raw";
import Composition from "./examples/composition.tsx";
import compositionCode from "./examples/composition.tsx?raw";
import Interactive from "./examples/interactive.tsx";
import interactiveCode from "./examples/interactive.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Variants",
      description:
        "Outline by default (border, no shadow). Header actions sit at inline-end; the footer is ruled off.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Interactive",
      description: "A whole card as one link through render.",
      Component: Interactive,
      code: interactiveCode,
    },
    {
      title: "Header, actions and footer",
      description: "title, description, actions at inline-end and a footer: the slots most cards need.",
      Component: Composition,
      code: compositionCode,
    },
    {
      title: "With a cover image",
      description: "An image flush with the card's top edge; padding stays on the text.",
      Component: WithImage,
      code: withImageCode,
    },
    {
      title: "Padding",
      description: "default for page content, compact for dense grids.",
      Component: Padding,
      code: paddingCode,
    },
    {
      title: "Loading",
      description: "Keep the card and its title; skeletons stand in for the content.",
      Component: Loading,
      code: loadingCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "An interactive card is one focusable link or button." }],
  responsive: [
    "Cards fill their container; put them in a Grid (gap-grid) or stack them.",
    "Header actions stay at inline-end; long titles wrap rather than truncate.",
  ],
};

export default doc;
