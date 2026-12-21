import type { ComponentDoc } from "../../types.ts";
import Max from "./examples/max.tsx";
import maxCode from "./examples/max.tsx?raw";
import FreeText from "./examples/free-text.tsx";
import freeTextCode from "./examples/free-text.tsx?raw";
import FromOptions from "./examples/from-options.tsx";
import fromOptionsCode from "./examples/from-options.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Free text with validation",
      description:
        "Tags are trimmed and never duplicated; a tag that fails validate is kept and shown in danger.",
      Component: FreeText,
      code: freeTextCode,
    },
    {
      title: "Restricted to options",
      description: "Base UI Combobox in multiple mode. Options past max are disabled.",
      Component: FromOptions,
      code: fromOptionsCode,
    },
    {
      title: "A limit",
      description:
        "max stops new tags at the limit; the hint counts down. Backspace in the empty field removes the last tag.",
      Component: Max,
      code: maxCode,
    },
  ],
  keyboard: [
    { keys: "Enter / , / ،", action: "Adds the typed text as a tag (free text)." },
    { keys: "Backspace", action: "On an empty input selects the last chip; again removes it." },
    { keys: "Tab", action: "Moves through each chip's remove button, then the input." },
  ],
  responsive: [
    "Chips wrap onto new lines and the input follows the last chip; it keeps at least 80px.",
    "For more than ~20 values show a count and a manage dialog instead.",
  ],
};

export default doc;
