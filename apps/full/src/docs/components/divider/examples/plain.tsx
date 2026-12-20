import { Divider } from "diakokit";

export default function Plain() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4 text-body text-secondary">
      <p>Account details</p>
      <Divider />
      <p>Notification settings</p>
    </div>
  );
}
