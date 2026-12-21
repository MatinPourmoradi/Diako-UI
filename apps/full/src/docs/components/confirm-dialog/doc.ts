import type { ComponentDoc } from "../../types.ts";
import Async from "./examples/async.tsx";
import asyncCode from "./examples/async.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Danger, warning and typed confirmation",
      description:
        "Delete returns a promise: the confirm button loads and the dialog can't be dismissed until it settles. Discard uses the warning tone. Deleting the workspace needs its name typed first.",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Async confirm",
      description:
        "Return a promise from onConfirm: the button loads until it settles, then the dialog closes.",
      Component: Async,
      code: asyncCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Focus starts on Cancel and stays inside the dialog." },
    { keys: "Enter / Space", action: "Activates the focused button." },
    { keys: "Escape", action: "Cancels, unless the action is running." },
  ],
  responsive: ["400px wide with a 24px margin on small screens; both buttons share the row equally."],
};

export default doc;
