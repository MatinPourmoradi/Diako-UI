import { Avatar } from "diakokit";

export default function Bordered() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar bordered name="Sara Ahmadi" />
      <Avatar bordered tone="success" name="Leo Park" status="online" />
      <Avatar bordered tone="danger" name="Mina Rahimi" size="lg" />
    </div>
  );
}
