import type { ComponentDoc } from "../../types.ts";
import ApiKeys from "./examples/api-keys.tsx";
import apiKeysCode from "./examples/api-keys.tsx?raw";
import Variants from "./examples/variants.tsx";
import variantsCode from "./examples/variants.tsx?raw";
import Field from "./examples/field.tsx";
import fieldCode from "./examples/field.tsx?raw";
import Bare from "./examples/bare.tsx";
import bareCode from "./examples/bare.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Field form",
      description:
        "showValue puts the value in a read-only mono field, always LTR. Use wrap when the user must check the whole value by eye.",
      Component: Field,
      code: fieldCode,
    },
    {
      title: "Bare button",
      description:
        "An IconButton beside text. After copying it turns success with a check for 2 s and announces “Copied”.",
      Component: Bare,
      code: bareCode,
    },
    {
      title: "Variants and sizes",
      description: "The bare button in every variant and size; the icon swaps to a check for a moment.",
      Component: Variants,
      code: variantsCode,
    },
    {
      title: "In a list of keys",
      description: "showValue puts the value in a read-only field; onCopy can log or toast.",
      Component: ApiKeys,
      code: apiKeysCode,
    },
  ],
  keyboard: [{ keys: "Enter / Space", action: "Copies the value." }],
  responsive: ["The field never grows past its container; long values truncate (or wrap with wrap)."],
};

export default doc;
