import { FormField, NumberInput } from "@halo/ui";
import { useState } from "react";

export default function Basics() {
  const [seats, setSeats] = useState<number | null>(5);
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      {/* Steppers disable themselves at min and max; hold one to repeat. */}
      <FormField label="Seats" hint="Between 1 and 50.">
        <NumberInput value={seats} onValueChange={setSeats} min={1} max={50} unit="seats" />
      </FormField>
      <FormField label="Session timeout">
        <NumberInput defaultValue={30} min={5} max={240} step={5} unit="min" />
      </FormField>
    </div>
  );
}
