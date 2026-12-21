import { Switch } from "diakokit";
import { Check, Moon, Sun, X } from "lucide-react";

export default function ThumbIcon() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Switch size="lg" aria-label="Dark theme" thumbIcon={(on) => (on ? <Moon /> : <Sun />)} />
      <Switch
        size="lg"
        tone="success"
        defaultChecked
        aria-label="Approved"
        thumbIcon={(on) => (on ? <Check /> : <X />)}
      />
    </div>
  );
}
