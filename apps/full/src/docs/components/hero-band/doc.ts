import type { ComponentDoc } from "../../types.ts";
import Persian from "./examples/persian.tsx";
import persianCode from "./examples/persian.tsx?raw";
import Typing from "./examples/typing.tsx";
import typingCode from "./examples/typing.tsx?raw";
import Home from "./examples/home.tsx";
import homeCode from "./examples/home.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "The home dashboard band",
      description:
        "Date, the one forward action, round actions, and the greeting with a command prompt. The prompt's focus is where a CommandPalette opens.",
      Component: Home,
      fresh: true,
      code: homeCode,
    },
    {
      title: "Typing greeting",
      description:
        "The greeting types once per session. Press the button to clear that memory and watch it type again.",
      Component: Typing,
      fresh: true,
      code: typingCode,
    },
    {
      title: "Persian calendar, no typing",
      description:
        'calendar="persian" shows the Jalali date in the disc. typeOnce={false} shows the greeting at once. Switch the stage to RTL.',
      Component: Persian,
      fresh: true,
      code: persianCode,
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
