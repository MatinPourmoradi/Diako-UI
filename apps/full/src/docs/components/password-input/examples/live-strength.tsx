import { FormField, PasswordInput } from "diakokit";
import { useState } from "react";

const LABELS = ["", "Weak", "Fair", "Good", "Strong"];

function score(value: string) {
  if (!value) return 0;
  let points = 0;
  if (value.length >= 8) points++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) points++;
  if (/\d/.test(value)) points++;
  if (/[^A-Za-z0-9]/.test(value)) points++;
  return Math.max(1, points) as 1 | 2 | 3 | 4;
}

export default function LiveStrength() {
  const [value, setValue] = useState("");
  const strength = score(value);
  return (
    <div className="w-full max-w-sm">
      <FormField label="New password" hint="8+ characters, mix cases, a number and a symbol">
        <PasswordInput
          value={value}
          onChange={(event) => setValue(event.target.value)}
          strength={strength}
          strengthLabel={LABELS[strength]}
          autoComplete="new-password"
        />
      </FormField>
    </div>
  );
}
