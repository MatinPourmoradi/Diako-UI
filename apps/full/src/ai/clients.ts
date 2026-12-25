import type { Manager } from "../lib/package-manager.ts";
import { MCP_PACKAGE } from "../site.ts";

/** How each package manager starts the server. It must print nothing else, hence yarn's -q; yarn 1 has no dlx. */
const START: Record<Manager, [command: string, ...args: string[]]> = {
  npm: ["npx", "-y", MCP_PACKAGE],
  pnpm: ["pnpm", "dlx", MCP_PACKAGE],
  yarn: ["yarn", "dlx", "-q", MCP_PACKAGE],
  bun: ["bunx", MCP_PACKAGE],
};

const json = (key: string) => (manager: Manager) => {
  const [command, ...args] = START[manager];
  return JSON.stringify({ [key]: { diakokit: { command, args } } }, null, 2);
};

interface Client {
  value: string;
  label: string;
  /** Where the lines below go. */
  where: string;
  file: string;
  code: (manager: Manager) => string;
}

/** The programs people write code with, and what each needs to start the server. */
export const CLIENTS: [Client, ...Client[]] = [
  {
    value: "claude",
    label: "Claude Code",
    where: "Run this in your project's folder.",
    file: "Terminal",
    code: (manager) => `claude mcp add diakokit -- ${START[manager].join(" ")}`,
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
    code: (manager) => {
      const [command, ...args] = START[manager];
      return `[mcp_servers.diakokit]\ncommand = "${command}"\nargs = [${args.map((arg) => `"${arg}"`).join(", ")}]`;
    },
  },
  {
    value: "other",
    label: "Others",
    where: "Claude Desktop, Windsurf and most others take this in their MCP settings.",
    file: "MCP settings",
    code: json("mcpServers"),
  },
];
