import { Button, FormField, Input } from "@halo/ui";
import { useState, type FormEvent } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailError = (value: string) =>
  value === ""
    ? "Enter your work email."
    : EMAIL.test(value)
      ? undefined
      : "Enter an email like name@company.com.";

export default function Validation() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();

  // Validate on blur; once invalid, re-validate on every change so the error clears as soon as it is fixed.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError(emailError(email));
  };

  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-sm flex-col gap-5">
      <FormField label="Work email" required hint="We send the invite here." error={error}>
        <Input
          type="email"
          dir="ltr"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError(emailError(event.target.value));
          }}
          onBlur={() => setError(emailError(email))}
          placeholder="name@company.com"
        />
      </FormField>
      <Button type="submit" className="self-start">
        Send invite
      </Button>
    </form>
  );
}
