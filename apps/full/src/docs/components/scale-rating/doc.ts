import type { ComponentDoc } from "../../types.ts";
import Survey from "./examples/survey.tsx";
import surveyCode from "./examples/survey.tsx?raw";

const doc: ComponentDoc = {
  install: {
    files: ["packages/ui/src/components/signature/scale-rating.tsx", "packages/ui/src/lib/cn.ts"],
    dependencies: ["@base-ui/react", "clsx", "tailwind-merge"],
  },
  examples: [
    {
      title: "A quick survey",
      description:
        "Hover a disc (it scales, a documented exception), pick one, then send. Each disc is read by its word.",
      Component: Survey,
      code: surveyCode,
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the scale; it is one tab stop." },
    { keys: "← / →", action: "Moves along the scale, following the reading direction." },
  ],
  responsive: ["Five 44px discs (~236px) fit a phone; the end labels sit under the first and last disc."],
};

export default doc;
