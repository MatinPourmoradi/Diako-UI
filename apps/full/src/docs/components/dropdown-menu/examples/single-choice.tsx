import { Button, DropdownMenu } from "diakokit";
import { ArrowUpDown } from "lucide-react";
import { useState } from "react";

const SORTS = ["Newest", "Oldest", "Amount", "Customer"];

export default function SingleChoice() {
  const [sort, setSort] = useState("Newest");
  return (
    <DropdownMenu
      trigger={
        <Button variant="secondary" leadingIcon={<ArrowUpDown />}>
          Sort: {sort}
        </Button>
      }
      items={[
        { type: "label", label: "Sort by" },
        ...SORTS.map((option) => ({
          label: option,
          checked: sort === option,
          onSelect: () => setSort(option),
        })),
      ]}
    />
  );
}
