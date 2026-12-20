import {
  AuthCard,
  AuthLayout,
  Button,
  Checkbox,
  Divider,
  FormField,
  Input,
  Link,
  PasswordInput,
} from "diakokit";
import { Mail } from "lucide-react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";

export function SignInPage() {
  const navigate = useNavigate();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    // Call your auth API here, then go to the panel.
    navigate("/");
  };

  return (
    <AuthLayout>
      <AuthCard
        brand={
          <>
            <span className="size-6 shrink-0 rounded-full border-6 border-current" />
            <span>Northwind</span>
          </>
        }
        title="Sign in"
        description="Use your work email to continue."
      >
        <form onSubmit={submit} className="grid gap-4" noValidate>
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
          <div className="flex items-center justify-between gap-3">
            <Checkbox label="Remember me" name="remember" defaultChecked />
            <Link href="#" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </Link>
          </div>
          <Button type="submit" size="lg">
            Sign in
          </Button>
          <Divider label="or" />
          <Button type="button" variant="secondary" size="lg" onClick={() => navigate("/")}>
            Continue with Google
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
