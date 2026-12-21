import { FormField, Textarea } from "diakokit";
import { useState } from "react";

const MIN = 20;

export default function Validation() {
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const error = touched && text.trim().length < MIN ? `Write at least ${MIN} characters.` : undefined;
  return (
    <div className="w-full max-w-md">
      <FormField label="What went wrong?" required hint="Steps to reproduce help us most." error={error}>
        <Textarea
          autoGrow
          value={text}
          onChange={(event) => setText(event.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Describe the problem…"
        />
      </FormField>
    </div>
  );
}
