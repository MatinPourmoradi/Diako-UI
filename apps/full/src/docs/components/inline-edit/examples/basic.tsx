import { InlineEdit } from "diakokit";
import { useState } from "react";

export default function Basic() {
  const [title, setTitle] = useState("Engineering laptops");
  const [owner, setOwner] = useState("Sara Ahmadi");

  return (
    <div className="grid gap-4">
      <h3 className="text-h3">
        <InlineEdit aria-label="Name" value={title} onSave={setTitle} />
      </h3>
      <p className="text-body-sm text-secondary">
        Owner: <InlineEdit aria-label="Owner" value={owner} onSave={setOwner} placeholder="Add an owner" />
      </p>
    </div>
  );
}
