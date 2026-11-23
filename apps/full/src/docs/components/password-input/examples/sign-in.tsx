import { FormField, PasswordInput } from "halokit";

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
