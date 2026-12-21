import { DashPager } from "diakokit";
import { useState } from "react";

function Pager({ count }: { count: number }) {
  const [index, setIndex] = useState(0);
  return <DashPager count={count} index={index} onIndexChange={setIndex} aria-label={`${count} pages`} />;
}

export default function Counts() {
  return (
    <div className="flex flex-col items-start gap-4">
      <Pager count={2} />
      <Pager count={5} />
      <Pager count={8} />
    </div>
  );
}
