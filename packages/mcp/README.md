# diakokit-mcp

An [MCP](https://modelcontextprotocol.io) server for [diakokit](https://www.npmjs.com/package/diakokit), the React 19
and Tailwind CSS v4 kit for admin panels. It lets an AI assistant look up the real components, props, examples, tokens
and design rules while it writes your panel, instead of guessing them.

It runs on your computer, only reads the docs that ship inside it, and needs no key or account.

## Connect it

**Claude Code**

```bash
claude mcp add diakokit -- npx -y diakokit-mcp
```

**Cursor** (`.cursor/mcp.json`), **Claude Desktop** (`claude_desktop_config.json`), **Windsurf** (`mcp_config.json`) and
most other clients:

```json
{
  "mcpServers": {
    "diakokit": {
      "command": "npx",
      "args": ["-y", "diakokit-mcp"]
    }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "diakokit": {
      "command": "npx",
      "args": ["-y", "diakokit-mcp"]
    }
  }
}
```

**Codex** (`~/.codex/config.toml`)

```toml
[mcp_servers.diakokit]
command = "npx"
args = ["-y", "diakokit-mcp"]
```

Without npm, start it with `pnpm dlx diakokit-mcp`, `yarn dlx -q diakokit-mcp` (Yarn 2 or newer) or `bunx diakokit-mcp`
instead of `npx -y diakokit-mcp`.

If a client on Windows cannot start `npx`, use `"command": "cmd"` and `"args": ["/c", "npx", "-y", "diakokit-mcp"]`.

Then ask for what you want, for example: _"Build an orders page with diakokit: three figures on top, then a table with
search and status badges."_

## Tools

| Tool               | What the assistant gets                                                       |
| ------------------ | ----------------------------------------------------------------------------- |
| `list_components`  | Every component with one line about it, or the best matches for a need        |
| `get_components`   | Import, when to use it, what to avoid, accessibility, all props, one example  |
| `get_examples`     | Complete TSX examples of one component                                        |
| `get_design_rules` | Page recipes, colour roles, spacing, corners, motion, which component to pick |
| `get_tokens`       | Colours, type, radii, shadows, spacing, sizes and motion as Tailwind classes  |
| `get_setup`        | How to start a panel, or add diakokit to an existing project                  |

## Versions

`diakokit-mcp` has the same version number as the `diakokit` it describes. If your project stays on an older diakokit,
ask for that version: `diakokit-mcp@<version>`.

Requires Node.js 20 or newer.

## Licence

MIT
