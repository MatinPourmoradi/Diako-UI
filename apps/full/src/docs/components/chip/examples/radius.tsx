import { Chip } from "diakokit";

const RADII = ["full", "md", "sm", "none"] as const;

export default function Radius() {
  return (
    <div className="flex flex-wrap gap-2">
      {RADII.map((radius) => (
        <Chip key={radius} radius={radius} variant="soft" tone="brand">
          {`radius ${radius}`}
        </Chip>
      ))}
    </div>
  );
}
