import { Badge } from "diakokit";
import { Ban, FileSpreadsheet } from "lucide-react";

export default function DotAndIcon() {
  return (
    <>
      <Badge tone="success" variant="soft" dot>
        Active
      </Badge>
      <Badge tone="danger" variant="soft" icon={<Ban />}>
        Blocked
      </Badge>
      <Badge size="sm" icon={<FileSpreadsheet />}>
        CSV
      </Badge>
      <Badge size="sm" tone="brand">
        New
      </Badge>
    </>
  );
}
