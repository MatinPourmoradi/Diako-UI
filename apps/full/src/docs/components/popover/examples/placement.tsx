import { Button, Popover, PopoverText } from "diakokit";

const SIDES = ["top", "bottom", "start", "end"] as const;

export default function Placement() {
  return (
    <div className="flex flex-wrap gap-2 py-10">
      {SIDES.map((side) => (
        <Popover key={side} side={side} trigger={<Button variant="secondary">{side}</Button>}>
          <PopoverText>Opens on the {side} side.</PopoverText>
        </Popover>
      ))}
    </div>
  );
}
