import { AuthCard, AuthLayout, Button, FormField, Input, PasswordInput } from "diakokit";
import { Mail } from "lucide-react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { useText } from "../text.ts";

export function SignInPage() {
  const navigate = useNavigate();
  const text = useText();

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
            <span>{text.panel}</span>
          </>
        }
        title={text.signIn}
        description={text.signInIntro}
      >
        <form onSubmit={submit} className="grid gap-4" noValidate>
          <FormField label={text.email}>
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
          <FormField label={text.password}>
            <PasswordInput size="lg" name="password" autoComplete="current-password" dir="ltr" />
          </FormField>
          <Button type="submit" size="lg">
            {text.signIn}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
