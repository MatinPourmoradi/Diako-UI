import type { ComponentDoc } from "../../types.ts";
import Home from "./examples/home.tsx";
import homeCode from "./examples/home.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "The home dashboard band",
      description:
        "Date, the one forward action, round actions, and the greeting with a command prompt. The prompt's focus is where a CommandPalette opens.",
      Component: Home,
      code: homeCode,
    },
  ],
  keyboard: [
    { keys: "Mod + K", action: "Focuses the prompt from anywhere on the page." },
    { keys: "Tab", action: "CTA, round actions, then the prompt; the typing effect never delays focus." },
  ],
  responsive: [
    "The date and actions wrap above the greeting on narrow screens; the prompt keeps at least 280px.",
    "Top of the home dashboard only; other pages use PageHeader.",
  ],
};

export default doc;
