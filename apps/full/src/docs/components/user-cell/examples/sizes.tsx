import { UserCell } from "diakokit";

export default function Sizes() {
  return (
    <div className="grid gap-5">
      <UserCell name="Sara Ahmadi" meta="Product design" status="online" />
      <UserCell size="md" name="Daniel Kim" meta="daniel.kim@northwind.io" metaLtr />
      <div dir="rtl" lang="fa">
        <UserCell size="md" name="لیلا رحیمی" meta="leila@northwind.io" metaLtr status="away" />
      </div>
    </div>
  );
}
