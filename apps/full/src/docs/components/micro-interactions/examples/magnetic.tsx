import { Button, useMagnetic } from "diakokit";
import { useRef } from "react";

export default function Magnetic() {
  const ref = useRef<HTMLButtonElement>(null);
  useMagnetic(ref, { strength: 0.3, max: 8 });
  return (
    <Button ref={ref} variant="brand" size="lg">
      Start free trial
    </Button>
  );
}
