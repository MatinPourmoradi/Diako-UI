import { FormField, PasswordInput, type PasswordStrength } from "diakokit";
import { useState } from "react";

/** A simple demo score; in a product, use a real estimator (e.g. zxcvbn) or your server's rules. */
function score(password: string): PasswordStrength {
  if (!password) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((kind) => kind.test(password)).length;
  if (password.length < 8) return 1;
  if (kinds <= 2) return 2;
  return password.length >= 12 && kinds === 4 ? 4 : 3;
}

export default function NewPassword() {
  const [password, setPassword] = useState("");
  return (
    <div className="w-full max-w-sm">
      <FormField label="New password" hint="At least 8 characters; mix letters, numbers and symbols.">
        <PasswordInput
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          strength={score(password)}
        />
      </FormField>
    </div>
  );
}
