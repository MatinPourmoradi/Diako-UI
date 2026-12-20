import { Link } from "diakokit";

export default function Variants() {
  return (
    <div className="flex max-w-md flex-col items-start gap-3 text-body text-secondary">
      <Link href="#requests">View all requests</Link>
      <p>
        Sessions older than 30 days are archived. Read the{" "}
        <Link variant="inline" href="#policy">
          retention policy
        </Link>{" "}
        for details.
      </p>
      <Link variant="quiet" href="#help">
        Help centre
      </Link>
    </div>
  );
}
