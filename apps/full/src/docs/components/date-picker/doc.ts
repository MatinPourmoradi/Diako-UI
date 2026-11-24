import type { ComponentDoc } from "../../types.ts";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import Jalali from "./examples/jalali.tsx";
import jalaliCode from "./examples/jalali.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Typeable field with a calendar",
      description:
        "Values are ISO dates. min, max and disabledDates strike days through; typed dates outside them mark the field invalid.",
      Component: Basics,
      code: basicsCode,
    },
    {
      title: "Jalali and the inline Calendar",
      description:
        "Saturday-first, Persian digits, flowing right to left. The calendar math comes from Intl, with no date library.",
      Component: Jalali,
      code: jalaliCode,
    },
  ],
  keyboard: [
    { keys: "← / →", action: "Previous / next day, following the reading direction." },
    { keys: "↑ / ↓", action: "Same day last / next week." },
    { keys: "Page Up / Page Down", action: "Previous / next month (Shift: year)." },
    { keys: "Home / End", action: "First / last day of the week." },
    { keys: "Alt + ↓", action: "Opens the calendar from the field." },
    { keys: "Enter", action: "Commits a typed date; on a day, picks it." },
  ],
  responsive: [
    "The field fills its container; the calendar is 7 × 36px days plus padding (~290px) and fits any phone.",
    "On touch screens the numeric keyboard opens for typing; the calendar button stays a 32px target.",
  ],
};

export default doc;
