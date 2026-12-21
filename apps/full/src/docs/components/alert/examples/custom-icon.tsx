import { Alert } from "diakokit";
import { Rocket } from "lucide-react";

export default function CustomIcon() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Alert tone="brand" icon={<Rocket />} title="Launch week">
        Everything ships on Monday. Freeze merges on Friday.
      </Alert>
      <Alert tone="neutral" icon={false} title="Read-only mode">
        Maintenance until 03:00. You can browse but not edit.
      </Alert>
    </div>
  );
}
