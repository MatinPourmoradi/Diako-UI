import { FileItem, FileUpload } from "diakokit";
import { useState } from "react";

export default function ButtonVariant() {
  const [avatar, setAvatar] = useState<File | null>(null);
  return (
    <div className="grid w-full max-w-sm gap-3">
      {/* The compact form: a Button that opens the file dialog. */}
      <FileUpload
        variant="button"
        label="Upload avatar"
        accept="image/*"
        maxSizeMb={2}
        hint="PNG or JPG, up to 2 MB"
        onFiles={([file]) => setAvatar(file ?? null)}
      />
      {avatar && <FileItem name={avatar.name} size={avatar.size} onRemove={() => setAvatar(null)} />}
    </div>
  );
}
