import type { ComponentDoc } from "../../types.ts";
import AsLink from "./examples/as-link.tsx";
import asLinkCode from "./examples/as-link.tsx?raw";
import Magnetic from "./examples/magnetic.tsx";
import magneticCode from "./examples/magnetic.tsx?raw";
import Sizes from "./examples/sizes.tsx";
import sizesCode from "./examples/sizes.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tones and sizes",
      description:
        "Ink by default, brand for a promotional step, accent on ink or brand tiles. 48 and 40px. Use render for a link.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Sizes",
      description: "md for cards and tiles, lg (default) for the main call of a page.",
      Component: Sizes,
      code: sizesCode,
    },
    {
      title: "Magnetic pull",
      description:
        "Move the pointer near and around the first button: it leans toward the pointer. The second has no pull, for comparison.",
      Component: Magnetic,
      code: magneticCode,
    },
    {
      title: "As a link",
      description: "render swaps the element for a router link and keeps the look and motion.",
      Component: AsLink,
      code: asLinkCode,
    },
  ],
  keyboard: [
    { keys: "Tab / Enter", action: "A real button (or link with render); the arrow is decorative." },
  ],
  responsive: [
    "The label never wraps; on phones put the CtaButton on its own row (w-full sm:w-auto keeps the disc at inline-end).",
    "The magnetic pull only runs with a fine pointer and never under reduced motion.",
  ],
};

export default doc;
