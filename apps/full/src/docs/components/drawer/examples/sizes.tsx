import { Button, Drawer } from "diakokit";
import { useState } from "react";

const SIZES = ["sm", "md", "lg", "full"] as const;

export default function Sizes() {
  const [size, setSize] = useState<(typeof SIZES)[number] | null>(null);
  return (
    <>
      {SIZES.map((option) => (
        <Button key={option} variant="secondary" onClick={() => setSize(option)}>
          {option}
        </Button>
      ))}
      <Drawer
        open={size !== null}
        onOpenChange={(next) => !next && setSize(null)}
        size={size ?? "md"}
        title={`Size ${size ?? "md"}`}
      >
        <p className="text-body text-secondary">
          Swipe toward the edge, press Escape or click outside to close.
        </p>
      </Drawer>
    </>
  );
}
