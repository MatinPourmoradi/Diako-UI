import { Input, NumberInput } from "@halo/ui";
import { Search, User } from "lucide-react";

export default function Adornments() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {/* Soft is for search and toolbars only, never inside forms. */}
      <Input
        variant="soft"
        leadingIcon={<Search />}
        kbd={["Mod", "K"]}
        aria-label="Search"
        placeholder="Search"
      />
      <Input leadingIcon={<User />} aria-label="Username" placeholder="Username" />
      <Input affix="per month" aria-label="Plan name" defaultValue="Team" />
      {/* Numbers with steppers: use NumberInput, not type="number" (the browser's spinners are removed). */}
      <NumberInput unit="GB" aria-label="Storage quota" defaultValue={50} min={1} max={500} />
    </div>
  );
}
