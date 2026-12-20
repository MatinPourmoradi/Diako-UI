import { Button, Coachmark } from "diakokit";
import { Download } from "lucide-react";
import { useRef, useState } from "react";

export default function SingleTip() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button ref={target} variant="soft" leadingIcon={<Download />}>
        Export
      </Button>
      <Button variant="ghost" onClick={() => setOpen(true)}>
        Show the tip
      </Button>
      <Coachmark
        open={open}
        target={target}
        side="end"
        title="New: export to Excel"
        description="Download any table as .xlsx, filters included."
        onNext={() => setOpen(false)}
        onSkip={() => setOpen(false)}
      />
    </div>
  );
}
