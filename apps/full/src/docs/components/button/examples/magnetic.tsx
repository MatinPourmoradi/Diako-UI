import { Button } from "diakokit";

export default function Magnetic() {
  return (
    <div className="flex flex-wrap items-center gap-12 p-6">
      <Button magnetic variant="brand" size="lg">
        Get started
      </Button>
      <Button size="lg" variant="secondary">
        Still
      </Button>
    </div>
  );
}
