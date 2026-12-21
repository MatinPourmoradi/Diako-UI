import { Avatar } from "diakokit";
import { Bot, User } from "lucide-react";

export default function Fallbacks() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name="Sara Ahmadi" src="/missing-photo.jpg" />
      <Avatar name="Unknown user" tone="neutral" fallback={<User />} />
      <Avatar name="Support bot" tone="info" fallback={<Bot />} />
      <Avatar name="سارا احمدی" tone="warning" />
    </div>
  );
}
