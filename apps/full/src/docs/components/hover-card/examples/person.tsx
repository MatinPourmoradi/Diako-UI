import { Avatar, Button, HoverCard, HoverCardStats, Link } from "diakokit";

export default function Person() {
  return (
    <p className="text-body text-secondary">
      Assigned to{" "}
      <HoverCard trigger={<Link href="#sara">Sara Ahmadi</Link>}>
        <div className="flex items-center gap-3">
          <Avatar name="Sara Ahmadi" size="md" status="online" />
          <div className="grid min-w-0">
            <span className="text-label text-primary">Sara Ahmadi</span>
            <span dir="ltr" className="truncate text-body-sm text-muted [unicode-bidi:isolate]">
              sara@example.com
            </span>
          </div>
        </div>
        <p className="text-body-sm text-secondary">IT support lead · Tehran office</p>
        <HoverCardStats
          stats={[
            { label: "devices", value: 12 },
            { label: "open requests", value: 3 },
          ]}
        />
        <Button variant="soft" size="sm" render={<a href="#sara" />}>
          View profile
        </Button>
      </HoverCard>{" "}
      since Monday.
    </p>
  );
}
