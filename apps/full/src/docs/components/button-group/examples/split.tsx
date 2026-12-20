import { SplitButton, useToast } from "diakokit";
import { Download } from "lucide-react";

export default function Split() {
  const toast = useToast();
  const exportAs = (format: string) => () => toast.show({ title: `Exported as ${format}` });
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SplitButton
        label="Export"
        leadingIcon={<Download />}
        onClick={exportAs("CSV")}
        menuLabel="More export options"
        menu={[
          { label: "Export as Excel", onSelect: exportAs("Excel") },
          { label: "Export as PDF", onSelect: exportAs("PDF") },
          { type: "separator" },
          { label: "Schedule export…", disabled: true },
        ]}
      />
      <SplitButton
        variant="secondary"
        label="Save draft"
        onClick={() => toast.show({ title: "Draft saved" })}
        menuLabel="More save options"
        menu={[
          { label: "Save as template", onSelect: () => toast.show({ title: "Template saved" }) },
          { label: "Save and close", onSelect: () => toast.show({ title: "Saved" }) },
        ]}
      />
    </div>
  );
}
