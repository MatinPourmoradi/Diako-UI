import type { ComponentDoc } from "../../types.ts";
import Inbox from "./examples/inbox.tsx";
import inboxCode from "./examples/inbox.tsx?raw";
import Inline from "./examples/inline.tsx";
import inlineCode from "./examples/inline.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "From the bell",
      description:
        "With a trigger it opens in a 380px popover at inline-end. Pass items already filtered by the tab. The bell's label carries the unread count.",
      Component: Inbox,
      code: inboxCode,
    },
    {
      title: "Inline and empty",
      description:
        "Without a trigger it renders in place, for a Drawer or a page on mobile. An empty list shows “You're all caught up”.",
      Component: Inline,
      code: inlineCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space", action: "Opens the panel from the bell; focus moves inside." },
    { keys: "← / →", action: "Switches tabs." },
    { keys: "Tab", action: "Moves through Mark all read, the tabs, the items and the footer link." },
    { keys: "Escape", action: "Closes it and returns focus to the bell." },
  ],
  responsive: [
    "Never wider than the screen minus 32px; the list scrolls when taller than the space available.",
    "Below sm, render it without a trigger inside a Drawer or on its own page.",
  ],
};

export default doc;
