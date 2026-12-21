import { Button, Checkbox } from "diakokit";
import { useState } from "react";

export default function Controlled() {
  const [accepted, setAccepted] = useState(false);
  return (
    <div className="flex flex-col items-start gap-3">
      <Checkbox
        checked={accepted}
        onCheckedChange={setAccepted}
        label="I accept the terms of service"
        description="You can read them at any time in Settings."
      />
      <Button disabled={!accepted}>Create account</Button>
    </div>
  );
}
