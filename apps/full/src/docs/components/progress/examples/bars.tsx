import { Button, Progress } from "diakokit";
import { useState } from "react";

export default function Bars() {
  const [upload, setUpload] = useState(40);
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Progress label="Uploading report.csv" value={upload} showValue />
      <Progress label="Storage" value={72} tone="ink" showValue />
      <Progress label="Healthy checks" value={96} tone="success" size="lg" showValue />
      <Progress label="Error budget used" value={88} tone="danger" showValue />
      {/* null: the amount is unknown, so the track shimmers. */}
      <Progress label="Preparing export" value={null} />
      <Button
        size="sm"
        variant="secondary"
        className="self-start"
        onClick={() => setUpload((v) => (v >= 100 ? 0 : v + 20))}
      >
        Advance upload
      </Button>
    </div>
  );
}
