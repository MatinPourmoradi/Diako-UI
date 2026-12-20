import { Rating } from "diakokit";

export default function ReadOnly() {
  return (
    <div className="flex flex-col items-start gap-3">
      {/* Read-only stars are one image named by the score; always show the number beside them. */}
      <Rating readOnly value={4.3} label="4.3 · 128 reviews" />
      <Rating readOnly value={3} tone="ink" label="3.0" />
    </div>
  );
}
