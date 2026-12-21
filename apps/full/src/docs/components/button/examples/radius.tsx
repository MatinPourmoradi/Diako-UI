import { Button } from "diakokit";

const RADII = ["default", "full", "md", "sm", "none"] as const;

export default function Radius() {
  return (
    <>
      {RADII.map((radius) => (
        <Button key={radius} radius={radius} variant="secondary">
          {radius}
        </Button>
      ))}
    </>
  );
}
