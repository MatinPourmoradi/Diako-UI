import type { ComponentDoc } from "../../types.ts";
import Pick from "./examples/pick.tsx";
import pickCode from "./examples/pick.tsx?raw";
import Calendars from "./examples/calendars.tsx";
import calendarsCode from "./examples/calendars.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Gregorian and Jalali",
      description:
        "Switch the page to FA: Persian digits, Jalali day and month. The full date is the accessible name.",
      Component: Calendars,
      fresh: true,
      code: calendarsCode,
    },
    {
      title: "Any date",
      description: "Pick a date: the disc shows its day, month and weekday in both calendars.",
      Component: Pick,
      code: pickCode,
    },
  ],
  responsive: ["Use size sm in narrow headers; the weekday and month stay beside the disc."],
};

export default doc;
