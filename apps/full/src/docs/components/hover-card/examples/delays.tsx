import { HoverCard, Link } from "diakokit";

export default function Delays() {
  return (
    <p className="max-w-md text-body text-secondary">
      Read the{" "}
      <HoverCard openDelay={150} closeDelay={250} trigger={<Link href="#">pricing guide</Link>}>
        <div className="flex max-w-64 flex-col gap-1">
          <span className="text-label text-primary">Pricing guide</span>
          <span className="text-body-sm text-muted">
            How seats, add-ons and yearly billing work. 4 min read.
          </span>
        </div>
      </HoverCard>{" "}
      before you upgrade.
    </p>
  );
}
