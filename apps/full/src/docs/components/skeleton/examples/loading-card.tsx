import { Card, Skeleton } from "diakokit";

export default function LoadingCard() {
  // Lay skeletons out like the real content; the container says it is busy.
  return (
    <Card aria-busy="true" className="w-full max-w-md">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton shape="title" />
          <Skeleton width="60%" />
        </div>
      </div>
      <Skeleton shape="block" />
      <Skeleton />
      <Skeleton width="80%" />
    </Card>
  );
}
