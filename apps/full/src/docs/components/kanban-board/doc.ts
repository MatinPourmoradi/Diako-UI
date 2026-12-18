import type { ComponentDoc } from "../../types.ts";
import Requests from "./examples/requests.tsx";
import requestsCode from "./examples/requests.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Request board",
      description:
        "Drag cards with a mouse or pen; on touch, hold a card for a moment, then drag. From the keyboard, focus a card, press Space to lift it, arrows to move and Space to drop. Every card also has a “Move to…” menu. The board only reports moves through onMove; you update the columns.",
      Component: Requests,
      code: requestsCode,
    },
  ],
  keyboard: [
    { keys: "Space / Enter", action: "Lifts the focused card, or drops a lifted one." },
    { keys: "↑ / ↓", action: "Moves a lifted card within its column." },
    { keys: "← / →", action: "Moves a lifted card to the neighbouring column (mirrored in RTL)." },
    { keys: "Escape", action: "Cancels the move; the card returns to its place." },
  ],
  responsive: [
    "Columns are at least 240px wide; past the container width the board scrolls sideways from the start edge.",
    "columnMaxHeight lets each column scroll on its own; dragging near an edge scrolls it.",
  ],
};

export default doc;
