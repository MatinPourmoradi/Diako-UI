import type { ComponentDoc } from "../../types.ts";
import InText from "./examples/in-text.tsx";
import inTextCode from "./examples/in-text.tsx?raw";
import Keys from "./examples/keys.tsx";
import keysCode from "./examples/keys.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/kbd.tsx",
      "packages/ui/src/lib/cn.ts",
      "packages/ui/src/styles/globals.css (shadow-kbd utility)",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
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
  ],
  responsive: [
    "Shortcut hints matter only with a keyboard: hide them on touch-only layouts (e.g. hidden md:inline-flex).",
  ],
};

export default doc;
