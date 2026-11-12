import { Button, Divider } from "@halo/ui";

export default function Labelled() {
  return (
    <div className="flex w-full max-w-(--auth-width) flex-col gap-4">
      <Button block>Sign in with email</Button>
      <Divider label="or" />
      <Button block variant="secondary">
        Continue with SSO
      </Button>
    </div>
  );
}
