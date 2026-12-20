import { FormField, TagInput } from "diakokit";
import { useState } from "react";

const isDomain = (tag: string) => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(tag);

export default function FreeText() {
  const [domains, setDomains] = useState(["diako.app", "acme.com", "not a domain"]);
  return (
    <div className="w-full max-w-md">
      {/* Enter, comma or ، adds; paste "a, b, c" to add several. Backspace twice removes the last chip. */}
      <FormField label="Allowed domains" hint="Invalid entries stay, in red, until you fix or remove them.">
        <div dir="ltr">
          <TagInput
            value={domains}
            onValueChange={setDomains}
            validate={isDomain}
            max={10}
            placeholder="Add a domain"
          />
        </div>
      </FormField>
    </div>
  );
}
