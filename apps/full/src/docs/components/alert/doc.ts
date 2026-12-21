import type { ComponentDoc } from "../../types.ts";
import SolidTones from "./examples/solid-tones.tsx";
import solidTonesCode from "./examples/solid-tones.tsx?raw";
import CustomIcon from "./examples/custom-icon.tsx";
import customIconCode from "./examples/custom-icon.tsx?raw";
import ActionsDismiss from "./examples/actions-dismiss.tsx";
import actionsDismissCode from "./examples/actions-dismiss.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";
import Tones from "./examples/tones.tsx";
import tonesCode from "./examples/tones.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tones",
      description:
        "Each tone has its own icon in a raised disc. Dismiss the red one: it fades, then the space collapses (no shaking, no jump).",
      Component: Tones,
      code: tonesCode,
    },
    {
      title: "Variants",
      description: "soft (default), outline, and solid for the one message that must not be missed.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "Actions and dismiss",
      description:
        "Actions under the text; onDismiss adds × and the alert collapses away. Bring it back with the button.",
      Component: ActionsDismiss,
      code: actionsDismissCode,
    },
    {
      title: "Custom icon or none",
      description: "Replace the tone icon, or pass icon={false} for a text-only alert.",
      Component: CustomIcon,
      code: customIconCode,
    },
    {
      title: "Solid tones",
      description: "Every tone in the solid variant.",
      Component: SolidTones,
      code: solidTonesCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "Reaches the actions and the dismiss button." }],
  responsive: [
    "Alerts fill their container; text and actions wrap. Stack at most two; summarise beyond that.",
  ],
};

export default doc;
