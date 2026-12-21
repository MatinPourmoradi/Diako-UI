import { Button, Input, InputGroup, Select } from "diakokit";
import { Search } from "lucide-react";

const SCOPES = [
  { value: "all", label: "All" },
  { value: "orders", label: "Orders" },
  { value: "people", label: "People" },
];

export default function SearchGroup() {
  return (
    <div className="w-full max-w-lg">
      <InputGroup>
        <Select aria-label="Search in" options={SCOPES} defaultValue="all" className="w-32" />
        <Input aria-label="Search" placeholder="Search…" leadingIcon={<Search />} />
        <Button>Search</Button>
      </InputGroup>
    </div>
  );
}
