import { Button, Tooltip } from "diakokit";

const SIDES = ["top", "bottom", "start", "end"] as const;
const ALIGNS = ["start", "center", "end"] as const;

export default function Placement() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {SIDES.flatMap((side) =>
        ALIGNS.map((align) => (
          <Tooltip
            key={`${side}-${align}`}
            content={`${side} · ${align}`}
            side={side}
            align={align}
            delay={0}
          >
            <Button size="sm" variant="secondary">
              {side} {align}
            </Button>
          </Tooltip>
        )),
      )}
    </div>
  );
}
