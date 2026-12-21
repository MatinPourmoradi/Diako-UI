import { Avatar, Tooltip } from "diakokit";

export default function Rich() {
  return (
    <Tooltip
      delay={200}
      content={
        <span className="flex flex-col gap-0.5">
          <span className="font-semibold">Sara Ahmadi</span>
          <span className="opacity-72">Product designer · Tehran</span>
        </span>
      }
    >
      <button type="button" className="rounded-full focus-visible:shadow-focus">
        <Avatar name="Sara Ahmadi" />
      </button>
    </Tooltip>
  );
}
