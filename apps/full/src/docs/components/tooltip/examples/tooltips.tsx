import { Button, IconButton, Tooltip } from "diakokit";
import { Copy, Search, Trash2 } from "lucide-react";

export default function Tooltips() {
  // Hover (400ms) or Tab to a control. IconButtons show their label as a tooltip automatically.
  return (
    <>
      <IconButton variant="soft" icon={<Copy />} aria-label="Copy link" />
      <IconButton variant="soft" icon={<Trash2 />} aria-label="Delete" tooltipSide="bottom" />
      <Tooltip content="Search everything" shortcut="Ctrl K" side="end">
        <Button variant="secondary" leadingIcon={<Search />}>
          Search
        </Button>
      </Tooltip>
    </>
  );
}
