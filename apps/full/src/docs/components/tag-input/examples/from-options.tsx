import { FormField, TagInput } from "diakokit";
import { useState } from "react";

const labels = ["Bug", "Feature", "Design", "Docs", "Billing", "Security", "Performance", "Mobile"].map(
  (label) => ({
    value: label.toLowerCase(),
    label,
  }),
);

export default function FromOptions() {
  const [value, setValue] = useState(["bug", "design"]);
  return (
    <div className="w-full max-w-md">
      {/* With options, only listed values can be added: the field opens a filtering list. */}
      <FormField label="Labels" hint="Up to four.">
        <TagInput options={labels} value={value} onValueChange={setValue} max={4} placeholder="Add a label" />
      </FormField>
    </div>
  );
}
