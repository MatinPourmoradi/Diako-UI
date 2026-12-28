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
import { useWords } from "../lib/words.ts";

export function SignInPage() {
  const { t } = useWords();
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
        title={t("Sign in", "ورود")}
        description={t("Use your work email to continue.", "با ایمیل کاری خود وارد شوید.")}
      >
        <form onSubmit={submit} className="grid gap-4" noValidate>
          <FormField label={t("Email", "ایمیل")}>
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
          <FormField label={t("Password", "رمز عبور")}>
            <PasswordInput size="lg" name="password" autoComplete="current-password" dir="ltr" />
          </FormField>
          <div className="flex items-center justify-between gap-3">
            <Checkbox label={t("Remember me", "مرا به خاطر بسپار")} name="remember" defaultChecked />
            <Link href="#" onClick={(e) => e.preventDefault()}>
              {t("Forgot password?", "رمز را فراموش کرده‌اید؟")}
            </Link>
          </div>
          <Button type="submit" size="lg">
            {t("Sign in", "ورود")}
          </Button>
          <Divider label={t("or", "یا")} />
          <Button type="button" variant="secondary" size="lg" onClick={() => navigate("/")}>
            {t("Continue with Google", "ادامه با Google")}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
