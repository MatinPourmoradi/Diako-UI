import { Button } from "diakokit";
import { Plus, Sparkles } from "lucide-react";

export default function Custom() {
  return (
    <>
      <Button
        radius="full"
        leadingIcon={<Sparkles />}
        className="bg-linear-to-r from-brand to-info text-on-brand hover:opacity-90"
      >
        Upgrade
      </Button>
      <Button variant="ghost" leadingIcon={<Plus />} className="border-dashed border-default text-secondary">
        Add step
      </Button>
    </>
  );
}
