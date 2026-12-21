import { FileUpload, useToast } from "diakokit";
import { useState } from "react";

export default function Rejections() {
  const toast = useToast();
  const [names, setNames] = useState<string[]>([]);
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileUpload
        accept="image/*"
        maxSizeMb={1}
        multiple
        hint="PNG, JPG or WebP · up to 1 MB each"
        onFiles={(files) => setNames((list) => [...list, ...files.map((file) => file.name)])}
        onReject={(rejections) =>
          rejections.forEach(({ file, reason }) =>
            toast.show({
              status: "danger",
              title: `${file.name} was not added`,
              description: reason === "type" ? "Only images are allowed." : "It is larger than 1 MB.",
            }),
          )
        }
      />
      {names.length > 0 && <p className="text-body-sm text-muted">Added: {names.join(", ")}</p>}
    </div>
  );
}
