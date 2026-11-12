import { Button, ButtonGroup, IconButton } from "@halo/ui";
import { ChevronDown, Download } from "lucide-react";

export default function Split() {
  // The chevron opens a menu once DropdownMenu exists; SplitButton will wrap this pattern.
  return (
    <ButtonGroup variant="split" aria-label="Export">
      <Button leadingIcon={<Download />}>Export</Button>
      <IconButton icon={<ChevronDown />} aria-label="More export options" />
    </ButtonGroup>
  );
}
