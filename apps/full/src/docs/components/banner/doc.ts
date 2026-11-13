import type { ComponentDoc } from "../../types.ts";
import Banners from "./examples/banners.tsx";
import bannersCode from "./examples/banners.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Full width and inset",
      description:
        "Ink by default; danger is an alert for outages. Pass dismissKey to remember a dismissal across visits.",
      Component: Banners,
      code: bannersCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "Reaches the link, then the dismiss button." }],
  responsive: ["The text stays centred and wraps on phones; the dismiss button keeps to inline-end."],
};

export default doc;
