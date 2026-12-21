import type { ComponentDoc } from "../../types.ts";
import Density from "./examples/density.tsx";
import densityCode from "./examples/density.tsx?raw";
import Members from "./examples/members.tsx";
import membersCode from "./examples/members.tsx?raw";
import States from "./examples/states.tsx";
import statesCode from "./examples/states.tsx?raw";
import Parts from "./examples/parts.tsx";
import partsCode from "./examples/parts.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "DataTable with toolbar, sorting, selection and paging",
      description:
        "Columns with sortValue sort on click (ascending → descending → off) and set aria-sort. selectable adds labelled row checkboxes and select-all. stackOnMobile turns rows into cards below 640px; the primary column becomes the card title. pageSize adds Pagination under the table; sorting returns to page 1 and select-all covers the current page. For server-side paging pass totalRows and give rows for the current page only.",
      Component: Members,
      code: membersCode,
    },
    {
      title: "Loading and empty",
      description:
        "loading shows Skeleton rows; with no rows an EmptyState fills one full-width cell (pass empty for your own). Errors go in an Alert above the table.",
      Component: States,
      code: statesCode,
    },
    {
      title: "Table parts",
      description:
        "For layouts DataTable doesn't cover, compose Table, TableHead, TableBody, TableRow, TableHeaderCell and TableCell. density changes row height; maxHeight scrolls inside with the header pinned.",
      Component: Parts,
      code: partsCode,
    },
    {
      title: "Density",
      description: "compact, default and relaxed row heights. Pick the one that fits how much people scan.",
      Component: Density,
      code: densityCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the scroll area, then sort buttons and row checkboxes." },
    { keys: "Enter / Space", action: "Sorts by the focused header, or toggles the focused checkbox." },
    { keys: "← / →", action: "Scroll a focused table that is wider than its container." },
  ],
  responsive: [
    "Wide tables scroll sideways inside their own focusable area; the page never scrolls.",
    "With stackOnMobile, below 640px each row is a card of label–value lines.",
  ],
};

export default doc;
