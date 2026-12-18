import type { ComponentDoc } from "../../types.ts";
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
  ],
  keyboard: [
    { keys: "Enter / Space", action: "Opens or closes the focused item." },
    { keys: "↑ / ↓", action: "Move between triggers." },
    { keys: "Home / End", action: "First or last trigger." },
  ],
  responsive: ["Full width of its container; panel text stops at 68 characters per line."],
};

export default doc;
