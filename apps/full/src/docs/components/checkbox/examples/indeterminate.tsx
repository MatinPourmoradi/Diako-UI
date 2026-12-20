import { Checkbox } from "diakokit";
import { useState } from "react";

const PERMISSIONS = ["Read", "Write", "Delete"] as const;

export default function Indeterminate() {
  const [granted, setGranted] = useState<string[]>(["Read"]);
  const all = granted.length === PERMISSIONS.length;
  const some = granted.length > 0 && !all;

  const toggle = (permission: string, checked: boolean) =>
    setGranted((current) => (checked ? [...current, permission] : current.filter((p) => p !== permission)));

  return (
    <div className="flex flex-col gap-3">
      {/* The parent shows a dash while only some children are checked. */}
      <Checkbox
        label="All permissions"
        checked={all}
        indeterminate={some}
        onCheckedChange={(checked) => setGranted(checked ? [...PERMISSIONS] : [])}
      />
      <div className="flex flex-col gap-3 ps-8">
        {PERMISSIONS.map((permission) => (
          <Checkbox
            key={permission}
            label={permission}
            checked={granted.includes(permission)}
            onCheckedChange={(checked) => toggle(permission, checked)}
          />
        ))}
      </div>
    </div>
  );
}
