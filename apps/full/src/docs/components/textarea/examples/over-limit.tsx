import { Textarea } from "diakokit";

const DRAFT =
  "The sync job failed three times overnight because the token expired before the batch finished.";

export default function OverLimit() {
  return (
    <div className="w-full max-w-sm">
      {/* Past the soft limit the counter turns red and the field becomes invalid; typing is not blocked. */}
      <Textarea aria-label="Summary" maxCount={80} defaultValue={DRAFT} />
    </div>
  );
}
