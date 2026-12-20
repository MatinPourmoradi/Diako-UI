import { Button } from "diakokit";
import { ArrowRight, Download, Plus } from "lucide-react";

export default function Icons() {
  return (
    <>
      <Button leadingIcon={<Plus />}>New request</Button>
      <Button variant="secondary" leadingIcon={<Download />}>
        Export
      </Button>
      {/* Directional icons mirror in RTL; the trailing icon nudges toward inline-end on hover. */}
      <Button variant="ghost" trailingIcon={<ArrowRight className="rtl:-scale-x-100" />}>
        Continue
      </Button>
    </>
  );
}
