import type { ComponentDoc } from "../../types.ts";
import Cards from "./examples/cards.tsx";
import cardsCode from "./examples/cards.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Tiles that open a page",
      description:
        "The notch sits at the bottom inline-end corner in both directions. Set ground to the colour behind the card.",
      Component: Cards,
      code: cardsCode,
    },
  ],
  keyboard: [{ keys: "Tab / Enter", action: "The card is one link; the round button is decorative." }],
  responsive: ["Fills its BentoGrid cell. Keep other controls away from the notched corner."],
};

export default doc;
