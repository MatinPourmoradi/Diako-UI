import { FormField, Select } from "diakokit";
import { Crown, Eye, PenLine } from "lucide-react";
import { useState } from "react";

const ROLES = [
  { value: "viewer", label: "Viewer", description: "Can read reports", icon: <Eye /> },
  { value: "editor", label: "Editor", description: "Can edit and comment", icon: <PenLine /> },
  { value: "owner", label: "Owner", description: "Full access, billing included", icon: <Crown /> },
];

export default function Icons() {
  const [role, setRole] = useState("editor");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FormField label="Role">
        <Select options={ROLES} value={role} onValueChange={setRole} />
      </FormField>
    </div>
  );
}
