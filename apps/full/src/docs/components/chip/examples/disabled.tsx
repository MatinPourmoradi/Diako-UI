import { Chip } from "diakokit";

export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip disabled>Plain</Chip>
      <Chip disabled selected>
        Selected
      </Chip>
      <Chip disabled onRemove={() => {}}>
        Removable
      </Chip>
    </div>
  );
}
