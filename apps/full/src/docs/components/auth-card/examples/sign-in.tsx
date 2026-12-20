import { Alert, AuthCard, Button, Checkbox, Divider, FormField, Input, Link, PasswordInput } from "diakokit";
import { KeyRound, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

export default function SignIn() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    // Your auth call goes here; this demo always fails after a moment.
    setTimeout(() => {
      setLoading(false);
      setError("That email and password don't match an account.");
    }, 900);
  };

  return (
    <div className="grid w-full place-items-center rounded-tile bg-canvas px-4 py-10">
      <AuthCard
        brand={
          <>
            <span className="size-6 shrink-0 rounded-full border-6 border-current" />
            <span>Diako</span>
          </>
        }
        title="Sign in to your panel"
        description="Use your work email to continue."
        footer={
          <>
            New here? <Link href="#">Request access</Link>
          </>
        }
      >
        <form onSubmit={submit} className="grid gap-4" noValidate>
          {error && (
            <Alert tone="danger" title="Couldn't sign you in">
              {error}
            </Alert>
          )}
          <FormField label="Email">
            <Input
              size="lg"
              type="email"
              name="email"
              autoComplete="email"
              dir="ltr"
              placeholder="name@company.com"
              leadingIcon={<Mail />}
            />
          </FormField>
          <FormField label="Password">
            <PasswordInput size="lg" name="password" autoComplete="current-password" dir="ltr" />
          </FormField>
          <div className="flex items-center justify-between gap-3 text-body-sm">
            <Checkbox label="Remember me" defaultChecked />
            <Link href="#">Forgot password?</Link>
          </div>
          <Button type="submit" size="lg" block loading={loading}>
            Sign in
          </Button>
        </form>
        <Divider label="or" />
        <Button variant="secondary" size="lg" block leadingIcon={<KeyRound />}>
          Continue with SSO
        </Button>
      </AuthCard>
    </div>
  );
}
