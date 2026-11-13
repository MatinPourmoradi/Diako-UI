import type { ComponentDoc } from "../../types.ts";
import Calendars from "./examples/calendars.tsx";
import calendarsCode from "./examples/calendars.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Gregorian and Jalali",
      description:
        "Switch the page to FA: Persian digits, Jalali day and month. The full date is the accessible name.",
      Component: Calendars,
      code: calendarsCode,
    },
  ],
  responsive: ["Use size sm in narrow headers; the weekday and month stay beside the disc."],
};

export default doc;
