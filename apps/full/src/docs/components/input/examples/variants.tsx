import { FormField, Input } from "diakokit";

export default function Variants() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
      <FormField label="Outline">
        <Input placeholder="you@company.com" />
      </FormField>
      <FormField label="Soft">
        <Input variant="soft" placeholder="you@company.com" />
      </FormField>
      <FormField label="Underline">
        <Input variant="underline" placeholder="you@company.com" />
      </FormField>
    </div>
  );
}
