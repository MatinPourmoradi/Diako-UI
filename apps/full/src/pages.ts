import { extensions } from "./docs/extensions.ts";
import { catalogIndex } from "./docs/generated/index.generated.ts";

/** Every address that is built as a page of its own. */
export const PAGES = [
  "/",
  "/components",
  "/docs/start",
  "/docs/ai",
  "/docs/structure",
  "/tokens",
  ...[...catalogIndex, ...extensions].map(({ slug }) => `/components/${slug}`),
];
