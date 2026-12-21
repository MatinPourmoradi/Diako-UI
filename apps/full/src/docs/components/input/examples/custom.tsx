import { Input } from "diakokit";
import { Sparkles } from "lucide-react";

export default function Custom() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input
        aria-label="Ask"
        placeholder="Ask anything…"
        leadingIcon={<Sparkles className="text-brand-ink" />}
        className="border-brand bg-brand-subtle"
        inputClassName="placeholder:text-brand-ink"
      />
    </div>
  );
}
