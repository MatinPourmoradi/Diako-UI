import type { ComponentDoc } from "../../types.ts";
import Thread from "./examples/thread.tsx";
import threadCode from "./examples/thread.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Thread with composer",
      description:
        "Comments are articles; replies indent one level. Your own comments show Edit and Delete. The composer grows with its text; ⌘/Ctrl+Enter sends, the Send button shows a spinner while the promise runs. Send “fail” to see the error.",
      Component: Thread,
      code: threadCode,
    },
  ],
  keyboard: [
    { keys: "⌘/Ctrl + Enter", action: "Sends the comment from the composer." },
    { keys: "Tab", action: "Moves through comment actions, then the composer." },
  ],
  responsive: ["Long words break inside the text; actions wrap onto a new line on narrow screens."],
};

export default doc;
