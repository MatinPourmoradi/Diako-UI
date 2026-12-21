import { ScaleRating } from "diakokit";
import { useState } from "react";

const LABELS: [string, string, string, string, string] = ["Very hard", "Hard", "Okay", "Easy", "Very easy"];

export default function Controlled() {
  const [value, setValue] = useState<number>();
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ScaleRating
        aria-label="How easy was setup?"
        value={value}
        onValueChange={setValue}
        labels={LABELS}
        minLabel="Hard"
        maxLabel="Easy"
      />
      <p className="text-body-sm text-muted">
        {value ? `You picked: ${LABELS[value - 1]}` : "No answer yet"}
      </p>
    </div>
  );
}
