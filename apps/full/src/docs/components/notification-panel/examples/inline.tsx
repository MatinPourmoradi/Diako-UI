import { NotificationPanel } from "diakokit";

export default function Inline() {
  return (
    <div className="w-full max-w-95 overflow-hidden rounded-tile border border-subtle">
      <NotificationPanel items={[]} footerHref="#notifications" />
    </div>
  );
}
