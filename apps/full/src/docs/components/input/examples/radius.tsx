import { Input } from "diakokit";

const RADII = ["default", "md", "sm", "none"] as const;

export default function Radius() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      {RADII.map((radius) => (
        <Input
          key={radius}
          radius={radius}
          aria-label={`Radius ${radius}`}
          placeholder={`radius ${radius}`}
        />
      ))}
    </div>
  );
}
