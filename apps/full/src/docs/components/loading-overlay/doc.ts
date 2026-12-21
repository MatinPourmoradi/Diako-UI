import type { ComponentDoc } from "../../types.ts";
import Delay from "./examples/delay.tsx";
import delayCode from "./examples/delay.tsx?raw";
import Refresh from "./examples/refresh.tsx";
import refreshCode from "./examples/refresh.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Refreshing a card",
      description:
        "Click Refresh. Quick refreshes under 300ms never flash the veil. Focus stays where it was.",
      Component: Refresh,
      code: refreshCode,
    },
    {
      title: "Delay",
      description:
        "Fast loads never flash the overlay: it waits `delay` ms. Compare a 200 ms and a 2 s refresh.",
      Component: Delay,
      code: delayCode,
    },
  ],
  responsive: ["Covers exactly its region at every width; the spinner stays centred."],
};

export default doc;
