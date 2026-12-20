import { FormField, Select } from "diakokit";
import { useState } from "react";

const ROLES = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
  { value: "billing", label: "Billing manager", disabled: true },
];

export default function Basics() {
  const [role, setRole] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xs">
      <FormField label="Role" hint="Admins can invite people and change billing.">
        <Select options={ROLES} value={role} onValueChange={setRole} placeholder="Choose a role" />
      </FormField>
    </div>
  );
}
