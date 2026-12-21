import { Link } from "diakokit";

export default function External() {
  return (
    <div className="flex flex-col gap-3">
      <Link href="https://react.dev" external>
        React docs
      </Link>
      <p className="text-body text-secondary">
        Built on{" "}
        <Link variant="inline" href="https://base-ui.com" external>
          Base UI
        </Link>{" "}
        primitives.
      </p>
    </div>
  );
}
