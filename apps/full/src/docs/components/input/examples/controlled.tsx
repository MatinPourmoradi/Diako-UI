import { FormField, Input } from "diakokit";
import { useState } from "react";

const MAX = 32;

export default function Controlled() {
  const [name, setName] = useState("Northwind");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Workspace name" hint={`${name.length} / ${MAX}`}>
        <Input value={name} maxLength={MAX} onChange={(event) => setName(event.target.value)} />
      </FormField>
      <p className="text-body-sm text-muted">
        Your URL: <span dir="ltr">app.example.com/{name.toLowerCase().replace(/\s+/g, "-") || "…"}</span>
      </p>
    </div>
  );
}
