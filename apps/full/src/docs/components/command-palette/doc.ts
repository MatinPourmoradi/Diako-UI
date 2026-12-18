import type { ComponentDoc } from "../../types.ts";
import Global from "./examples/global.tsx";
import globalCode from "./examples/global.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Global quick navigation",
      description:
        "Press ⌘K (Ctrl+K) anywhere, or CommandPaletteTrigger: a soft search field with the shortcut chip, made for the Topbar. Groups of pages and actions; recent items while the search is empty; keywords find items by other words (“invoices” finds Billing). The highlight follows arrows and the pointer; Enter runs the item and closes.",
      Component: Global,
      code: globalCode,
    },
  ],
  keyboard: [
    { keys: "⌘K / Ctrl+K", action: "Opens or closes the palette." },
    { keys: "↑ / ↓", action: "Moves the highlight." },
    { keys: "Enter", action: "Runs the highlighted item and closes." },
    { keys: "Escape", action: "Closes and returns focus." },
  ],
  responsive: ["Full width less 16px on phones, 560px from there; the key hints footer hides below 640px."],
};

export default doc;
