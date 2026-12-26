import { Badge, Button, DataTable, Input, TableToolbar, UserCell, type DataTableColumn } from "diakokit";
import { useState } from "react";

interface Member {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Member";
  seats: number;
  joined: string;
}

const members: Member[] = [
  {
    id: "u1",
    name: "Sara Ahmadi",
    email: "sara@northwind.io",
    role: "Owner",
    seats: 12,
    joined: "2024-03-02",
  },
  {
    id: "u2",
    name: "Daniel Kim",
    email: "daniel@northwind.io",
    role: "Admin",
    seats: 4,
    joined: "2025-01-18",
  },
  {
    id: "u3",
    name: "Leila Rahimi",
    email: "leila@northwind.io",
    role: "Member",
    seats: 1,
    joined: "2025-07-09",
  },
  {
    id: "u4",
    name: "Omid Karimi",
    email: "omid@northwind.io",
    role: "Member",
    seats: 2,
    joined: "2026-02-21",
  },
  { id: "u5", name: "Iris Chen", email: "iris@northwind.io", role: "Admin", seats: 6, joined: "2023-11-30" },
  {
    id: "u6",
    name: "Reza Moradi",
    email: "reza@northwind.io",
    role: "Member",
    seats: 3,
    joined: "2025-05-14",
  },
  {
    id: "u7",
    name: "Mina Hosseini",
    email: "mina@northwind.io",
    role: "Member",
    seats: 1,
    joined: "2026-01-03",
  },
  {
    id: "u8",
    name: "Lucas Silva",
    email: "lucas@northwind.io",
    role: "Admin",
    seats: 5,
    joined: "2024-09-27",
  },
  {
    id: "u9",
    name: "Nora Weber",
    email: "nora@northwind.io",
    role: "Member",
    seats: 2,
    joined: "2025-12-11",
  },
  {
    id: "u10",
    name: "Kian Jafari",
    email: "kian@northwind.io",
    role: "Member",
    seats: 1,
    joined: "2026-03-08",
  },
  {
    id: "u11",
    name: "Emma Rossi",
    email: "emma@northwind.io",
    role: "Member",
    seats: 4,
    joined: "2024-06-19",
  },
  {
    id: "u12",
    name: "Arash Tehrani",
    email: "arash@northwind.io",
    role: "Admin",
    seats: 7,
    joined: "2023-08-05",
  },
  {
    id: "u13",
    name: "Yuki Sato",
    email: "yuki@northwind.io",
    role: "Member",
    seats: 2,
    joined: "2025-10-22",
  },
];

const columns: DataTableColumn<Member>[] = [
  {
    id: "name",
    header: "Name",
    primary: true,
    sortValue: (m) => m.name,
    cell: (m) => <UserCell name={m.name} meta={m.email} metaLtr />,
  },
  {
    id: "role",
    header: "Role",
    sortValue: (m) => m.role,
    cell: (m) => <Badge tone={m.role === "Owner" ? "brand" : "neutral"}>{m.role}</Badge>,
  },
  { id: "seats", header: "Seats", align: "end", sortValue: (m) => m.seats, cell: (m) => m.seats },
  { id: "joined", header: "Joined", muted: true, sortValue: (m) => m.joined, cell: (m) => m.joined },
];

export default function Members() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const rows = members.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="grid w-full gap-4">
      <TableToolbar
        count={{ value: rows.length, label: "members" }}
        search={
          <Input
            variant="soft"
            aria-label="Search members"
            placeholder="Search…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        }
        actions={
          selected.length > 0 ? (
            <Button variant="danger" size="sm">
              Remove {selected.length}
            </Button>
          ) : (
            <Button variant="secondary" size="sm">
              Export
            </Button>
          )
        }
      />
      <DataTable
        aria-label="Members"
        columns={columns}
        rows={rows}
        getRowId={(m) => m.id}
        defaultSort={{ column: "name", direction: "asc" }}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
        rowLabel={(m) => `Select ${m.name}`}
        stackOnMobile
        pageSize={5}
      />
    </div>
  );
}
