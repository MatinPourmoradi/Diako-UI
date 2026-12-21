import type { ComponentDoc } from "../../types.ts";
import Validation from "./examples/validation.tsx";
import validationCode from "./examples/validation.tsx?raw";
import Currency from "./examples/currency.tsx";
import currencyCode from "./examples/currency.tsx?raw";
import Basics from "./examples/basics.tsx";
import basicsCode from "./examples/basics.tsx?raw";
import FormatsAndSizes from "./examples/formats-and-sizes.tsx";
import formatsAndSizesCode from "./examples/formats-and-sizes.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "With a unit and limits",
      description: "Base UI NumberField. The value is null while the field is empty.",
      Component: Basics,
      code: basicsCode,
    },
    { title: "Formats and sizes", Component: FormatsAndSizes, code: formatsAndSizesCode },
    {
      title: "Currency and percent",
      description: "format takes any Intl.NumberFormat options; the value stays a plain number.",
      Component: Currency,
      code: currencyCode,
    },
    {
      title: "Validation",
      description: "Past the limits the field is marked invalid and the error explains why.",
      Component: Validation,
      code: validationCode,
    },
  ],
  keyboard: [
    { keys: "↑ / ↓", action: "Steps the value by step." },
    { keys: "Shift + ↑ / ↓", action: "Steps by ten times step." },
    { keys: "Home / End", action: "Jumps to min / max when they are set." },
  ],
  responsive: [
    "Fills its container; the steppers stay at inline-end. On phones the numeric keyboard opens.",
    "Steppers are 32px; use size lg on touch-first forms.",
  ],
};

export default doc;
