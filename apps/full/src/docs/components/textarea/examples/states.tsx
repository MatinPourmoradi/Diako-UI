import { Textarea } from "diakokit";

export default function States() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      <Textarea aria-label="Disabled" disabled defaultValue="Comments are closed on this request." />
      <Textarea
        aria-label="Read-only"
        readOnly
        defaultValue="Approved by Sara on 12 March. This note cannot be edited."
      />
    </div>
  );
}
