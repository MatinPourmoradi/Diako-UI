import { InlineEdit } from "diakokit";
import { useState } from "react";

const taken = ["admin", "root"];

export default function Async() {
  const [handle, setHandle] = useState("sara");

  // A fake request: "admin" and "root" fail on the server after a second.
  const save = (next: string) =>
    new Promise<void>((resolve, reject) =>
      setTimeout(() => {
        if (taken.includes(next)) reject(new Error(`“${next}” is already taken.`));
        else {
          setHandle(next);
          resolve();
        }
      }, 1000),
    );

  return (
    <InlineEdit
      aria-label="Handle"
      value={handle}
      onSave={save}
      validate={(v) =>
        /^[a-z0-9-]{3,}$/.test(v) ? undefined : "Use 3+ lowercase letters, digits or dashes."
      }
    />
  );
}
