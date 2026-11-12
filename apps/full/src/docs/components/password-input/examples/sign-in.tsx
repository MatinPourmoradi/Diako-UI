import { FormField, PasswordInput } from "@halo/ui";

export default function SignIn() {
  // Sign-in: the toggle only, no strength meter.
  return (
    <div className="w-full max-w-sm">
      <FormField label="Password">
        <PasswordInput autoComplete="current-password" />
      </FormField>
    </div>
  );
}
