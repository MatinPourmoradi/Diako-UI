import { FormField, TagInput } from "diakokit";
import { useState } from "react";

const MAX = 5;

export default function Max() {
  const [tags, setTags] = useState(["urgent", "q3"]);
  return (
    <div className="w-full max-w-md">
      <FormField label="Labels" hint={`${MAX - tags.length} of ${MAX} left`}>
        <TagInput value={tags} onValueChange={setTags} max={MAX} placeholder="Add a label" />
      </FormField>
    </div>
  );
}
