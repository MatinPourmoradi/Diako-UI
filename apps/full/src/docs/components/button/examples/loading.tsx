import { Button } from "@halo/ui";
import { Save } from "lucide-react";
import { useState } from "react";

const SAVE_MS = 2000;

export default function Loading() {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), SAVE_MS);
  };

  return (
    <>
      {/* With a leading icon the spinner takes its place; without one it covers the label. Width never changes. */}
      <Button leadingIcon={<Save />} loading={saving} onClick={save}>
        Save changes
      </Button>
      <Button variant="secondary" loading={saving} onClick={save}>
        Sync now
      </Button>
    </>
  );
}
