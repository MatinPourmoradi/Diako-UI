import { FormField, Select } from "diakokit";
import { useState } from "react";

const COUNTRIES = [
  { value: "ir", label: "Iran" },
  { value: "de", label: "Germany" },
];
const CITIES: Record<string, { value: string; label: string }[]> = {
  ir: [
    { value: "thr", label: "Tehran" },
    { value: "isf", label: "Isfahan" },
  ],
  de: [
    { value: "ber", label: "Berlin" },
    { value: "muc", label: "Munich" },
  ],
};

export default function Controlled() {
  const [country, setCountry] = useState("ir");
  const [city, setCity] = useState<string | null>(null);
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
      <FormField label="Country">
        <Select
          options={COUNTRIES}
          value={country}
          onValueChange={(next) => {
            setCountry(next);
            setCity(null);
          }}
        />
      </FormField>
      <FormField label="City">
        <Select
          key={country}
          options={CITIES[country] ?? []}
          value={city}
          onValueChange={setCity}
          placeholder="Choose a city"
        />
      </FormField>
    </div>
  );
}
