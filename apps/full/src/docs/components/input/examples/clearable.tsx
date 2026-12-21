import { Input } from "diakokit";
import { Search } from "lucide-react";
import { useState } from "react";

export default function Clearable() {
  const [query, setQuery] = useState("Quarterly report");
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {/* Uncontrolled: clears itself. */}
      <Input
        clearable
        aria-label="Search"
        placeholder="Search…"
        leadingIcon={<Search />}
        defaultValue="invoices"
      />
      {/* Controlled: clear it in onClear. */}
      <Input
        clearable
        aria-label="Report name"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery("")}
      />
    </div>
  );
}
