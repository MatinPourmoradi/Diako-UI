import { Combobox, FormField } from "diakokit";
import { useState } from "react";

const CITIES = ["Tehran", "Isfahan", "Shiraz", "Tabriz", "Mashhad", "Berlin", "Vienna", "Tokyo"].map(
  (city) => ({
    value: city.toLowerCase(),
    label: city,
  }),
);

export default function Controlled() {
  const [city, setCity] = useState<string | null>("shiraz");
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <FormField label="Office">
        <Combobox options={CITIES} value={city} onValueChange={setCity} placeholder="Search a city" />
      </FormField>
      <p className="text-body-sm text-muted">
        {city ? `Selected: ${CITIES.find((option) => option.value === city)?.label}` : "Nothing selected"}
      </p>
    </div>
  );
}
