import { ToggleButton, ToggleButtonGroup } from "@halo/ui";
import { useState } from "react";

export default function SingleToggle() {
  const [view, setView] = useState(["list"]);
  return (
    // Keep one option pressed: ignore the change that would release the last one.
    <ToggleButtonGroup
      aria-label="View"
      value={view}
      onValueChange={(next) => next.length > 0 && setView(next)}
    >
      <ToggleButton value="list">List</ToggleButton>
      <ToggleButton value="board">Board</ToggleButton>
      <ToggleButton value="calendar">Calendar</ToggleButton>
    </ToggleButtonGroup>
  );
}
