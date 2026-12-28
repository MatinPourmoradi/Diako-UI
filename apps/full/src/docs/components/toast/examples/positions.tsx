import { Button, Select, ToastRegion, useToast, type ToastPosition } from "diakokit";
import { useState } from "react";

const POSITIONS: { value: ToastPosition; label: string }[] = [
  { value: "top-start", label: "Top start" },
  { value: "top", label: "Top" },
  { value: "top-end", label: "Top end" },
  { value: "bottom-start", label: "Bottom start" },
  { value: "bottom", label: "Bottom" },
  { value: "bottom-end", label: "Bottom end (default)" },
];

function ShowButton({ position }: { position: ToastPosition }) {
  const toast = useToast();
  return (
    <Button onClick={() => toast.show({ title: `Shown at ${position}`, status: "success" })}>
      Show toast
    </Button>
  );
}

export default function Positions() {
  const [position, setPosition] = useState<ToastPosition>("top-end");
  // In an app, ToastRegion wraps everything once; this demo nests its own region to move it live.
  return (
    <ToastRegion position={position} aria-label="Messages of this demo">
      <div className="flex flex-wrap items-center gap-3">
        <Select
          aria-label="Toast position"
          options={POSITIONS}
          value={position}
          onValueChange={setPosition}
          className="w-52"
        />
        <ShowButton position={position} />
      </div>
    </ToastRegion>
  );
}
