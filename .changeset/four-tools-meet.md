---
"diakokit": patch
"create-diakokit": patch
"diakokit-mcp": patch
---

Works with pnpm, yarn and bun as well as npm: `create-diakokit` notices which one started it and prints the next steps for it, and the docs and the MCP server's setup guide give the commands for all four. Fixes `yarn create diakokit`, which failed with Yarn 2 and newer.
