import { Button, Rating } from "diakokit";
import { useState } from "react";

export default function Input() {
  const [score, setScore] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      {/* Hover previews up to the pointed star; arrows move and choose. */}
      <Rating aria-label="Rate this release" value={score} onValueChange={setScore} />
      <Rating aria-label="Rate support" value={3} onValueChange={() => {}} tone="ink" />
      <Button size="sm" variant="secondary" disabled={!score} onClick={() => setScore(0)}>
        Clear
      </Button>
    </div>
  );
}
