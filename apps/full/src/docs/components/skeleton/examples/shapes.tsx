import { Skeleton } from "diakokit";

export default function Shapes() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Skeleton shape="title" width="60%" />
      <Skeleton shape="line" />
      <Skeleton shape="line" width="80%" />
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" width={40} height={40} />
        <Skeleton shape="block" width={120} height={40} />
      </div>
    </div>
  );
}
