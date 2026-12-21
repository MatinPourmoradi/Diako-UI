import { Avatar } from "diakokit";

const RADII = ["full", "lg", "md", "sm"] as const;

export default function Radius() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {RADII.map((radius) => (
        <Avatar key={radius} radius={radius} size="lg" name="Northwind Traders" />
      ))}
    </div>
  );
}
