import type { ComponentDoc } from "../../types.ts";
import Members from "./examples/members.tsx";
import membersCode from "./examples/members.tsx?raw";
import Links from "./examples/links.tsx";
import linksCode from "./examples/links.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Plain rows",
      description:
        "Hairline rows with a leading Avatar, a title, a description and trailing meta. More than three columns of data per row means it is a Table.",
      Component: Members,
      code: membersCode,
    },
    {
      title: "Card with link rows",
      description:
        'variant="card" boxes the rows. A row with href is one link ending in a chevron (mirrored in RTL); onClick makes it one button. Never nest a second control inside.',
      Component: Links,
      code: linksCode,
    },
  ],
  keyboard: [{ keys: "Tab", action: "Moves between link and button rows; static rows are skipped." }],
  responsive: ["Title and description truncate; leading and trailing content never shrink."],
};

export default doc;
