import type { ComponentDoc } from "../../types.ts";
import Settings from "./examples/settings.tsx";
import settingsCode from "./examples/settings.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Settings sections",
      description:
        "A nav beside the content: the current section is a sunken band (never the Sidebar’s ink pill). Give items href for real pages, or render for your router’s link; this example uses onValueChange, so items are buttons. Below 768px the list turns into a row that scrolls sideways.",
      Component: Settings,
      code: settingsCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Moves through the sections; Enter opens one." }],
  responsive: [
    "From 768px: a 220px column, sticky 32px from the top.",
    "Below 768px: one row of sections above the content, scrolling sideways.",
  ],
};

export default doc;
