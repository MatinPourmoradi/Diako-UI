import type { ComponentDoc } from "../../types.ts";
import Disabled from "./examples/disabled.tsx";
import disabledCode from "./examples/disabled.tsx?raw";
import Controlled from "./examples/controlled.tsx";
import controlledCode from "./examples/controlled.tsx?raw";
import SubtitleIcon from "./examples/subtitle-icon.tsx";
import subtitleIconCode from "./examples/subtitle-icon.tsx?raw";
import Faq from "./examples/faq.tsx";
import faqCode from "./examples/faq.tsx?raw";
import Cards from "./examples/cards.tsx";
import cardsCode from "./examples/cards.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "FAQ",
      description:
        "Hairline list, one item open at a time. Each trigger is a button inside a real heading (headingLevel, default 3); the panel height animates.",
      Component: Faq,
      code: faqCode,
    },
    {
      title: "Card items, several open",
      description:
        'variant="card" boxes each item; type="multiple" lets any number stay open. Items can be disabled.',
      Component: Cards,
      code: cardsCode,
    },
    {
      title: "Icons and subtitles",
      description: "An icon or avatar at inline-start and a muted second line.",
      Component: SubtitleIcon,
      code: subtitleIconCode,
    },
    {
      title: "Controlled",
      description: "value and onValueChange: expand and collapse everything from outside.",
      Component: Controlled,
      code: controlledCode,
    },
    {
      title: "Disabled item",
      description: "A disabled item cannot open and is skipped by the arrow keys.",
      Component: Disabled,
      code: disabledCode,
    },
  ],
  keyboard: [
    { keys: "Enter / Space", action: "Opens or closes the focused item." },
    { keys: "↑ / ↓", action: "Move between triggers." },
    { keys: "Home / End", action: "First or last trigger." },
  ],
  responsive: ["Full width of its container; panel text stops at 68 characters per line."],
};

export default doc;
