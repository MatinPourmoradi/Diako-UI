import { FormField, Select } from "diakokit";
import { Globe } from "lucide-react";

const ZONES = [
  { value: "tehran", label: "Tehran (UTC+3:30)", group: "Asia" },
  { value: "dubai", label: "Dubai (UTC+4)", group: "Asia" },
  { value: "tokyo", label: "Tokyo (UTC+9)", group: "Asia" },
  { value: "berlin", label: "Berlin (UTC+1)", group: "Europe" },
  { value: "london", label: "London (UTC+0)", group: "Europe" },
  { value: "nyc", label: "New York (UTC−5)", group: "Americas" },
];

export default function Groups() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Time zone">
        <Select options={ZONES} defaultValue="tehran" leadingIcon={<Globe />} />
      </FormField>
    </div>
  );
}
