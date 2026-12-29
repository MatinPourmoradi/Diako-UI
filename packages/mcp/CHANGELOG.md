# diakokit-mcp

## 0.7.1

No changes in this release.

## 0.7.0

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.2

No changes in this release.

## 0.5.1

### Patch Changes

- f5a3a21: Works with pnpm, yarn and bun as well as npm: `create-diakokit` notices which one started it and prints the next steps for it, and the docs and the MCP server's setup guide give the commands for all four. Fixes `yarn create diakokit`, which failed with Yarn 2 and newer.

## 0.5.0

### Minor Changes

- 7a05b8b: New package: an MCP server that lets AI assistants (Claude, Cursor, VS Code, Codex and others) look up diakokit's components, props, examples, tokens and design rules. Connect it with `npx -y diakokit-mcp`.
