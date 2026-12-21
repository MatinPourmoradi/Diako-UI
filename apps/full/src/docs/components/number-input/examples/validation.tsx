import { FormField, NumberInput } from "diakokit";
import { useState } from "react";

export default function Validation() {
  const [seats, setSeats] = useState<number | null>(25);
  const error =
    seats === null ? "Enter a number." : seats > 20 ? "Your plan allows up to 20 seats." : undefined;
  return (
    <div className="w-full max-w-xs">
      <FormField label="Seats" required error={error} hint="1 to 20 on the Team plan">
        <NumberInput value={seats} onValueChange={setSeats} min={1} />
      </FormField>
    </div>
  );
}
