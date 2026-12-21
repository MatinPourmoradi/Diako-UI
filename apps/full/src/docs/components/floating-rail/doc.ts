import type { ComponentDoc } from "../../types.ts";
import Actions from "./examples/actions.tsx";
import actionsCode from "./examples/actions.tsx?raw";
import Rails from "./examples/rails.tsx";
import railsCode from "./examples/rails.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Vertical and horizontal",
      description:
        "Separators and a spacer split the rail; the selected disc is one element that glides (duration-slow, ease-expo).",
      Component: Rails,
      code: railsCode,
    },
    {
      title: "Actions only",
      description:
        "Without value the rail is a row of actions: nothing stays selected. Each click here shows a toast.",
      Component: Actions,
      code: actionsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves into the rail; the rail is one tab stop." },
    { keys: "↑ ↓ / ← →", action: "Moves focus along the rail (horizontal follows the reading direction)." },
    { keys: "Enter / Space", action: "Activates the focused button." },
  ],
  responsive: [
    "At most six buttons. On phones prefer the horizontal rail under the content.",
    "Not a replacement for the Sidebar or BottomNav.",
  ],
};

export default doc;
