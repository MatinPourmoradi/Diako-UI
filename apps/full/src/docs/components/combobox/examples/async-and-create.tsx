import { Combobox, FormField } from "diakokit";
import { useEffect, useState } from "react";

const HOSTS = [
  "WINDEV2407EVAL",
  "WINDEV2311SRV",
  "WIN-FINANCE-02",
  "MAC-DESIGN-01",
  "LNX-BUILD-07",
  "LNX-CACHE-03",
];

export default function AsyncAndCreate() {
  const [host, setHost] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ value: string; label: string }[]>([]);
  const [loading, setLoading] = useState(false);

  // A fake server search: 600ms latency, filtered on the "server". Loading starts as the user types.
  const search = (next: string) => {
    setQuery(next);
    setLoading(true);
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = query.trim().toLowerCase();
      setResults(HOSTS.filter((h) => h.toLowerCase().includes(q)).map((h) => ({ value: h, label: h })));
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [query]);

  const [tags, setTags] = useState([
    { value: "billing", label: "billing" },
    { value: "onboarding", label: "onboarding" },
  ]);
  const [tag, setTag] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <FormField label="Computer" hint="Results come from the server as you type.">
        <Combobox
          options={results}
          value={host}
          onValueChange={setHost}
          onSearch={search}
          loading={loading}
          emptyText="No computers match."
          placeholder="Search computers"
        />
      </FormField>
      <FormField label="Label" hint="Type a new name to create it.">
        <Combobox
          options={tags}
          value={tag}
          onValueChange={setTag}
          creatable
          onCreate={(name) => {
            const value = name.toLowerCase();
            setTags((all) => [...all, { value, label: name }]);
            setTag(value);
          }}
          placeholder="Pick or create"
        />
      </FormField>
    </div>
  );
}
