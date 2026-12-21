import type { ComponentDoc } from "../../types.ts";
import InContext from "./examples/in-context.tsx";
import inContextCode from "./examples/in-context.tsx?raw";
import SizesTones from "./examples/sizes-tones.tsx";
import sizesTonesCode from "./examples/sizes-tones.tsx?raw";
import Dots from "./examples/dots.tsx";
import dotsCode from "./examples/dots.tsx?raw";
import Ring from "./examples/ring.tsx";
import ringCode from "./examples/ring.tsx?raw";
import WithLabel from "./examples/with-label.tsx";
import withLabelCode from "./examples/with-label.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Ring",
      description: "16px inside controls, 32px over a region. Inherits the text colour, or brand.",
      Component: Ring,
      code: ringCode,
    },
    { title: "With a label", Component: WithLabel, code: withLabelCode },
    {
      title: "Dots",
      description: "For generating or streaming. Under reduced motion the dots rest.",
      Component: Dots,
      code: dotsCode,
    },
    {
      title: "Sizes and tones",
      description: "sm and lg, in the text colour or brand.",
      Component: SizesTones,
      code: sizesTonesCode,
    },
    {
      title: "In context",
      description: "Inside a button, a list row, and a card while data loads.",
      Component: InContext,
      code: inContextCode,
    },
  ],
  responsive: [
    "Fixed size; it never reflows. Inside controls it takes the control's text colour.",
    "Over a region use size lg, centred (LoadingOverlay does this).",
  ],
};

export default doc;
