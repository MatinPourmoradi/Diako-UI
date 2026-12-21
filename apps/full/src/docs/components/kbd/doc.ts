import type { ComponentDoc } from "../../types.ts";
import Sheet from "./examples/sheet.tsx";
import sheetCode from "./examples/sheet.tsx?raw";
import InText from "./examples/in-text.tsx";
import inTextCode from "./examples/in-text.tsx?raw";
import Keys from "./examples/keys.tsx";
import keysCode from "./examples/keys.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Keys and chords",
      description:
        "Mod shows ⌘ on Apple devices and Ctrl elsewhere. Symbols are spelled out for screen readers.",
      Component: Keys,
      code: keysCode,
    },
    {
      title: "In text",
      description: "Sits on the text line and stays LTR inside Persian.",
      Component: InText,
      code: inTextCode,
    },
    {
      title: "A shortcut sheet",
      description: "Mod shows ⌘ on Apple devices and Ctrl elsewhere.",
      Component: Sheet,
      code: sheetCode,
    },
  ],
  responsive: [
    "Shortcut hints matter only with a keyboard: hide them on touch-only layouts (e.g. hidden md:inline-flex).",
  ],
};

export default doc;
