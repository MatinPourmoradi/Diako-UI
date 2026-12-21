import { FormField, Input } from "diakokit";
import { Mail } from "lucide-react";
import { useState } from "react";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function Validation() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const error = touched && !isEmail(email) ? "Enter an email like name@company.com." : undefined;
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Work email" required hint="We send the invite here." error={error}>
        <Input
          type="email"
          dir="ltr"
          leadingIcon={<Mail />}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="name@company.com"
        />
      </FormField>
    </div>
  );
}
