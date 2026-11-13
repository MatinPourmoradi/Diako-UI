import type { ComponentDoc } from "../../types.ts";
import Refresh from "./examples/refresh.tsx";
import refreshCode from "./examples/refresh.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: [
      "packages/ui/src/components/ui/loading-overlay.tsx",
      "packages/ui/src/components/ui/spinner.tsx",
      "packages/ui/src/lib/cn.ts",
    ],
    dependencies: ["clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "Refreshing a card",
      description:
        "Click Refresh. Quick refreshes under 300ms never flash the veil. Focus stays where it was.",
      Component: Refresh,
      code: refreshCode,
    },
  ],
  responsive: ["Covers exactly its region at every width; the spinner stays centred."],
};

export default doc;
