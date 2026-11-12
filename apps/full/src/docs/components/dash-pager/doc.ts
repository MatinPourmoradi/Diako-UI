import type { ComponentDoc } from "../../types.ts";
import Carousel from "./examples/carousel.tsx";
import carouselCode from "./examples/carousel.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/signature/dash-pager.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "In a tile",
      description:
        "The current dot stretches into a dash by scaleX. It takes the text colour, so it works on ink tiles.",
      Component: Carousel,
      code: carouselCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the positions; aria-current marks the active one." },
    { keys: "Enter / Space", action: "Jumps to that position." },
  ],
  responsive: ["16px targets: always pair with previous / next buttons on touch screens."],
};

export default doc;
