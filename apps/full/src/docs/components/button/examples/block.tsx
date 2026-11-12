import { Button } from "@halo/ui";

export default function Block() {
  return (
    <div className="flex w-full max-w-(--auth-width) flex-col gap-3">
      <Button block size="lg">
        Sign in
      </Button>
      {/* Full width on phones, natural width from sm up. */}
      <Button variant="secondary" className="w-full sm:w-auto">
        Create account
      </Button>
    </div>
  );
}
