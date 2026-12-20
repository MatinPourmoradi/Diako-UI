import { Stepper } from "diakokit";

export default function Vertical() {
  return (
    <Stepper
      orientation="vertical"
      aria-label="Import progress"
      current="map"
      className="max-w-xs"
      steps={[
        { id: "upload", title: "Upload file" },
        { id: "check", title: "Check rows", status: "error" },
        { id: "map", title: "Map columns", description: "Match each column in the file to a field." },
        { id: "import", title: "Import" },
      ]}
    />
  );
}
