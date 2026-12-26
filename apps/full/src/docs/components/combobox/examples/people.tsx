import { Avatar, Combobox, FormField } from "diakokit";
import { useState } from "react";

const people = [
  "Ben Carter",
  "Chloe Kim",
  "Daniel Rossi",
  "Elena Petrova",
  "Farid Rahimi",
  "Grace Lee",
  "Hugo Martin",
  "Iris Moradi",
].map((name) => ({
  value: name.toLowerCase().replace(" ", "-"),
  label: name,
  description: `${name.split(" ")[0]?.toLowerCase()}@diako.app`,
  icon: <Avatar name={name} size="xs" />,
}));

export default function People() {
  const [owner, setOwner] = useState<string | null>("chloe-kim");
  return (
    <div className="w-full max-w-xs">
      {/* Type to filter; the match is bold. Arrows move, Enter picks, Escape closes. */}
      <FormField label="Owner">
        <Combobox options={people} value={owner} onValueChange={setOwner} placeholder="Search people" />
      </FormField>
    </div>
  );
}
