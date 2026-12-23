import { MCP_PACKAGE } from "../site.ts";

const json = (key: string) =>
  JSON.stringify({ [key]: { diakokit: { command: "npx", args: ["-y", MCP_PACKAGE] } } }, null, 2);

interface Client {
  value: string;
  label: string;
  /** Where the lines below go. */
  where: string;
  file: string;
  code: string;
}

/** The programs people write code with, and what each needs to start the server. */
export const CLIENTS: [Client, ...Client[]] = [
  {
    value: "claude",
    label: "Claude Code",
    where: "Run this in your project's folder.",
    file: "Terminal",
    code: `claude mcp add diakokit -- npx -y ${MCP_PACKAGE}`,
  },
  {
    value: "cursor",
    label: "Cursor",
    where: "Put this in a file in your project.",
    file: ".cursor/mcp.json",
    code: json("mcpServers"),
  },
  {
    value: "vscode",
    label: "VS Code",
    where: "Put this in a file in your project.",
    file: ".vscode/mcp.json",
    code: json("servers"),
  },
  {
    value: "codex",
    label: "Codex",
    where: "Add this to your settings file.",
    file: "~/.codex/config.toml",
    code: `[mcp_servers.diakokit]\ncommand = "npx"\nargs = ["-y", "${MCP_PACKAGE}"]`,
  },
  {
    value: "other",
    label: "Others",
    where: "Claude Desktop, Windsurf and most others take this in their MCP settings.",
    file: "MCP settings",
    code: json("mcpServers"),
  },
];
