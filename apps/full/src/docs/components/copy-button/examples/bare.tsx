import { CopyButton } from "diakokit";

export default function Bare() {
  return (
    <p className="flex items-center gap-1 text-body text-secondary">
      Order <span className="font-mono text-primary">#INV-20481</span>
      <CopyButton value="INV-20481" label="Copy order ID" />
    </p>
  );
}
