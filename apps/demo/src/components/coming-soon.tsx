import { EmptyState, PageHeader } from "halokit";
import { Hammer } from "lucide-react";

/** Placeholder for a page that is built in a later step of the demo. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState
        icon={<Hammer />}
        title="Coming in the next step"
        description="This page is not built yet."
      />
    </>
  );
}
