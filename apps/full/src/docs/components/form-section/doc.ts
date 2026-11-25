import type { ComponentDoc } from "../../types.ts";
import Settings from "./examples/settings.tsx";
import settingsCode from "./examples/settings.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "A settings page",
      description:
        "Each section is a region labelled by its title. One FormActions row ends the page; it sticks to the bottom while the form is dirty.",
      Component: Settings,
      code: settingsCode,
    },
  ],
  responsive: [
    "Two columns (1fr / 2fr) from 768px; below, the title and description stack above the fields.",
    "The sticky actions row spans the content width and keeps the confirming action last.",
  ],
};

export default doc;
