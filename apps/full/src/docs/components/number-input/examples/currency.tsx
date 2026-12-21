import { FormField, NumberInput } from "diakokit";
import { useState } from "react";

export default function Currency() {
  const [price, setPrice] = useState<number | null>(49.9);
  const [tax, setTax] = useState<number | null>(0.09);
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
      <FormField label="Price" hint={`Value: ${price ?? "empty"}`}>
        <NumberInput
          value={price}
          onValueChange={setPrice}
          step={0.5}
          format={{ style: "currency", currency: "USD" }}
        />
      </FormField>
      <FormField label="Tax" hint={`Value: ${tax ?? "empty"}`}>
        <NumberInput
          value={tax}
          onValueChange={setTax}
          step={0.01}
          min={0}
          max={1}
          format={{ style: "percent" }}
        />
      </FormField>
    </div>
  );
}
