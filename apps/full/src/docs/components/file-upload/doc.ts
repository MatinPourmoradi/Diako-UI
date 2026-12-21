import type { ComponentDoc } from "../../types.ts";
import Rejections from "./examples/rejections.tsx";
import rejectionsCode from "./examples/rejections.tsx?raw";
import ButtonVariant from "./examples/button.tsx";
import buttonCode from "./examples/button.tsx?raw";
import Import from "./examples/import.tsx";
import importCode from "./examples/import.tsx?raw";

const doc: ComponentDoc = {
  examples: [
    {
      title: "Dropzone with file rows",
      description:
        "Drop or browse. accept and maxSizeMb are checked: accepted files go to onFiles, the rest to onReject with a reason. Pass the File to FileItem for a thumbnail by kind and a Preview: image, video, audio, PDF, a CSV table, text, or a ZIP's folder tree.",
      Component: Import,
      code: importCode,
    },
    { title: "Button only", Component: ButtonVariant, code: buttonCode },
    {
      title: "Type and size limits",
      description: "Images up to 1 MB. Drop a PDF or a large photo to see the rejection toast.",
      Component: Rejections,
      code: rejectionsCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Focuses the hidden file input; the dropzone shows the focus ring." },
    { keys: "Enter / Space", action: "Opens the file dialog." },
    { keys: "Tab (rows)", action: "Moves to each row's retry and remove buttons." },
  ],
  responsive: [
    "The dropzone fills its container; on phones tapping it opens the camera roll or files.",
    "Long file names truncate; the size line and actions keep their place.",
  ],
};

export default doc;
