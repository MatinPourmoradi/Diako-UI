import { Input } from "@halo/ui";

export default function Basics() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input size="sm" aria-label="Small" placeholder="Small, 32px" />
      <Input aria-label="Medium" placeholder="Medium, 40px" />
      <Input size="lg" aria-label="Large" placeholder="Large, 48px" />
    </div>
  );
}
