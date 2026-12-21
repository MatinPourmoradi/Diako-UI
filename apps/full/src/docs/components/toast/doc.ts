import type { ComponentDoc } from "../../types.ts";
import Stack from "./examples/stack.tsx";
import stackCode from "./examples/stack.tsx?raw";
import DescriptionDuration from "./examples/description-duration.tsx";
import descriptionDurationCode from "./examples/description-duration.tsx?raw";
import Positions from "./examples/positions.tsx";
import positionsCode from "./examples/positions.tsx?raw";
import Toasts from "./examples/toasts.tsx";
import toastsCode from "./examples/toasts.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "show, undo, error and promise",
      description:
        "Ink pills rise in at the bottom inline-end corner (bottom-left in RTL) and leave after 5s; hovering or focusing them pauses the timer. At most three.",
      Component: Toasts,
      code: toastsCode,
    },
    {
      title: "Position",
      description:
        "Six positions on ToastRegion: top or bottom, at start, centre or end. Start and end are logical, so they swap sides in RTL; toasts enter from that edge.",
      Component: Positions,
      code: positionsCode,
    },
    {
      title: "Description and duration",
      description: "A second line for detail; duration in ms (0 keeps it until closed).",
      Component: DescriptionDuration,
      code: descriptionDurationCode,
    },
    {
      title: "Stacking",
      description:
        "Fire several: they stack, the newest on top, and the oldest leave as the limit is reached.",
      Component: Stack,
      code: stackCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Toasts are announced politely; their action and close buttons are reachable." },
    { keys: "Escape", action: "Closes the focused toast." },
  ],
  responsive: [
    "A toast is never wider than the viewport minus its 24px inset; long text wraps inside the pill.",
    "Errors that need action are Alerts, not toasts.",
  ],
};

export default doc;
