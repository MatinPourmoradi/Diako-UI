import type { ComponentDoc } from "../../types.ts";
import Counts from "./examples/counts.tsx";
import countsCode from "./examples/counts.tsx?raw";
import Autoplay from "./examples/autoplay.tsx";
import autoplayCode from "./examples/autoplay.tsx?raw";
import Carousel from "./examples/carousel.tsx";
import carouselCode from "./examples/carousel.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "In a tile",
      description:
        "The current dot stretches into a dash by scaleX. It takes the text colour, so it works on ink tiles.",
      Component: Carousel,
      code: carouselCode,
    },
    {
      title: "Autoplay",
      description:
        "Advances every 3 seconds and pauses while the pointer is over it or focus is inside. The active dash stretches to the new position.",
      Component: Autoplay,
      code: autoplayCode,
    },
    {
      title: "Counts",
      description: "From 2 to 8 pages. Past that, use Pagination.",
      Component: Counts,
      code: countsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the positions; aria-current marks the active one." },
    { keys: "Enter / Space", action: "Jumps to that position." },
  ],
  responsive: ["16px targets: always pair with previous / next buttons on touch screens."],
};

export default doc;
