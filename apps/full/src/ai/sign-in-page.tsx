import { AuthCard, Button, Checkbox, FormField, Input, PasswordInput } from "diakokit";
import { Mail } from "lucide-react";
import { useState } from "react";

export function SignInPage() {
  const [loading, setLoading] = useState(false);
  return (
    <AuthCard title="Welcome back" description="Use your work email to continue.">
      <form
        noValidate
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setLoading(true);
          setTimeout(() => setLoading(false), 1200); // Your sign-in call goes here.
        }}
      >
        <FormField label="Email">
          <Input type="email" dir="ltr" placeholder="name@company.com" leadingIcon={<Mail />} />
        </FormField>
        <FormField label="Password">
          <PasswordInput dir="ltr" />
        </FormField>
        <Checkbox label="Remember me" defaultChecked />
        <Button type="submit" block loading={loading}>
          Sign in
        </Button>
      </form>
    </AuthCard>
  );
}
