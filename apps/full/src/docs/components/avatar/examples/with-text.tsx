import { UserCell } from "diakokit";

export default function WithText() {
  return (
    <div className="flex flex-col gap-4">
      <UserCell name="Sara Ahmadi" meta="sara@northwind.io" metaLtr status="online" />
      <UserCell name="Leo Park" meta="Product designer" />
    </div>
  );
}
