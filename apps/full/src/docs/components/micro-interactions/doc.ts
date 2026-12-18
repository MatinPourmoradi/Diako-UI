import type { ComponentDoc } from "../../types.ts";
import Reveal from "./examples/reveal.tsx";
import revealCode from "./examples/reveal.tsx?raw";
import CountUp from "./examples/count-up.tsx";
import countUpCode from "./examples/count-up.tsx?raw";
import Indicator from "./examples/indicator.tsx";
import indicatorCode from "./examples/indicator.tsx?raw";
import Magnetic from "./examples/magnetic.tsx";
import magneticCode from "./examples/magnetic.tsx?raw";
import TypeOnce from "./examples/type-once.tsx";
import typeOnceCode from "./examples/type-once.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Entrance: useReveal",
      description:
        "Children rise in turn the first time the container is seen (600ms class, stagger-step apart), and never again on scroll back. Replay remounts it.",
      Component: Reveal,
      code: revealCode,
    },
    {
      title: "State: useCountUp",
      description:
        "A number counts up when first seen and from its old value on later changes. The hook writes the text, so React does not re-render per frame.",
      Component: CountUp,
      code: countUpCode,
    },
    {
      title: "State: useSharedIndicator",
      description:
        "One indicator glides onto the active item instead of jumping. Only its translate transitions; the first placement never glides.",
      Component: Indicator,
      code: indicatorCode,
    },
    {
      title: "Feedback: useMagnetic",
      description:
        "The button leans a few pixels toward a fine pointer and springs back on leave. Off for touch and reduced motion. Press scale still works.",
      Component: Magnetic,
      code: magneticCode,
    },
    {
      title: "Entrance: useTypeOnce",
      description:
        "Text types in once per session; screen readers get the full text at once. Replay uses a new session key.",
      Component: TypeOnce,
      code: typeOnceCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Every sample is a real control; motion never delays focus or input." }],
  responsive: [
    "Hover motion only runs on devices that hover; everything turns into instant state changes under reduced motion.",
  ],
};

export default doc;
