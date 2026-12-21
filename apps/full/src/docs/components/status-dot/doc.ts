import type { ComponentDoc } from "../../types.ts";
import InList from "./examples/in-list.tsx";
import inListCode from "./examples/in-list.tsx?raw";
import Live from "./examples/live.tsx";
import liveCode from "./examples/live.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    { title: "Tones", description: "Always a dot and a word.", Component: Tones, code: tonesCode },
    {
      title: "Live",
      description: "pulse marks a live state and stops the moment it ends. Static under reduced motion.",
      Component: Live,
      code: liveCode,
    },
    {
      title: "In a service list",
      description: "Pulse only on the state that needs attention.",
      Component: InList,
      code: inListCode,
    },
  ],
  responsive: ["The word may truncate in narrow table cells (truncate); the dot never shrinks."],
};

export default doc;
