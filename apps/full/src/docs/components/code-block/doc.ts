import type { ComponentDoc } from "../../types.ts";
import Options from "./examples/options.tsx";
import optionsCode from "./examples/options.tsx?raw";
import Snippet from "./examples/snippet.tsx";
import snippetCode from "./examples/snippet.tsx?raw";
import Logs from "./examples/logs.tsx";
import logsCode from "./examples/logs.tsx?raw";
import Inline from "./examples/inline.tsx";
import inlineCode from "./examples/inline.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Snippet with a filename",
      description:
        "Light built-in highlighting (keywords, strings, numbers, comments) with no dependencies. Colour is never the only cue: the code reads the same without it.",
      Component: Snippet,
      code: snippetCode,
    },
    {
      title: "Logs",
      description:
        'language="text" turns highlighting off; wrap breaks long lines; maxLines caps the height and the block scrolls.',
      Component: Logs,
      code: logsCode,
    },
    {
      title: "Inline code",
      description: "Code is the chip for identifiers inside prose. It stays LTR in a Persian sentence.",
      Component: Inline,
      code: inlineCode,
    },
    {
      title: "Wrap, height and plain text",
      description:
        'wrap breaks long lines; maxLines caps the height before scrolling; language="text" turns highlighting off.',
      Component: Options,
      code: optionsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Focuses the copy button, then the scroll area." },
    { keys: "Arrow keys", action: "Scroll the focused code area." },
  ],
  responsive: ["Long lines scroll sideways inside the block (or wrap); the page never scrolls."],
};

export default doc;
