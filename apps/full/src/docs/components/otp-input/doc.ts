import type { ComponentDoc } from "../../types.ts";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";
import FourCells from "./examples/four-cells.tsx";
import fourCellsCode from "./examples/four-cells.tsx?raw";
import Verify from "./examples/verify.tsx";
import verifyCode from "./examples/verify.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Verification",
      description:
        "Base UI OTPField. onComplete fires on the last cell; show a confirming state before acting.",
      Component: Verify,
      code: verifyCode,
    },
    { title: "Four cells, letters, disabled", Component: FourCells, code: fourCellsCode },
    {
      title: "Checking, error and success",
      description: "Type 123456 for success, anything else for an error: the cells shake and clear.",
      Component: States,
      code: statesCode,
    },
  ],
  keyboard: [
    { keys: "Type", action: "Fills the cell and moves to the next." },
    { keys: "Backspace", action: "Clears the cell, then moves back." },
    { keys: "← / →", action: "Moves between cells (always left to right)." },
    { keys: "Paste", action: "Fills every cell at once." },
  ],
  responsive: [
    "Six 48px cells with gaps are ~330px; on very narrow phones the cells shrink to fit.",
    "autocomplete=one-time-code lets iOS and Android offer the code from SMS.",
  ],
};

export default doc;
