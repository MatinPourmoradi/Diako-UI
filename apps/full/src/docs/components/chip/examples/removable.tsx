import { Button, Chip } from "diakokit";
import { useState } from "react";

const FRUITS = ["Apple", "Banana", "Cherry", "Mango", "Orange"];

export default function Removable() {
  const [fruits, setFruits] = useState(FRUITS);
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex min-h-(--control-sm) flex-wrap gap-2">
        {fruits.map((fruit) => (
          <Chip
            key={fruit}
            variant="soft"
            tone="brand"
            onRemove={() => setFruits((list) => list.filter((item) => item !== fruit))}
          >
            {fruit}
          </Chip>
        ))}
      </div>
      {fruits.length < FRUITS.length && (
        <Button variant="ghost" size="sm" onClick={() => setFruits(FRUITS)}>
          Reset
        </Button>
      )}
    </div>
  );
}
