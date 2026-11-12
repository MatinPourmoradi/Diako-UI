import { ToggleButton, ToggleButtonGroup } from "@halo/ui";
import { Bold, Italic, Underline } from "lucide-react";

export default function MultipleToggle() {
  return (
    <ToggleButtonGroup aria-label="Text style" multiple defaultValue={["bold"]}>
      <ToggleButton value="bold" size="sm" leadingIcon={<Bold />}>
        Bold
      </ToggleButton>
      <ToggleButton value="italic" size="sm" leadingIcon={<Italic />}>
        Italic
      </ToggleButton>
      <ToggleButton value="underline" size="sm" leadingIcon={<Underline />}>
        Underline
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
