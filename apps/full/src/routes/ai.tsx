import { breadcrumbs, pageMeta } from "../lib/seo.ts";

export const meta = () =>
  pageMeta({
    title: "MCP server for AI assistants",
    description:
      "Connect Claude, Cursor, VS Code or Codex to Diako UI. The MCP server gives your AI assistant the real components, props, examples and design rules.",
    path: "/docs/ai",
    data: [breadcrumbs({ name: "Home", path: "/" }, { name: "MCP server", path: "/docs/ai" })],
  });

export { AiPage as default } from "../pages/ai-page.tsx";
