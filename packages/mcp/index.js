#!/usr/bin/env node
/**
 * The diakokit MCP server: an AI assistant starts it with `npx -y diakokit-mcp` and asks it about the kit.
 * It only reads data.json (built by scripts/build-mcp-data.ts): no network, no access to the user's files.
 */
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

const { version, setup, rules, tokens, components } = JSON.parse(
  readFileSync(new URL("data.json", import.meta.url), "utf8"),
);

const INSTRUCTIONS = `diakokit (Diako UI) ${version} is a React 19 + Tailwind CSS v4 component kit for admin panels.
Before you write UI with it:
1. list_components to find what exists. Use a diakokit component before you build your own.
2. get_components for the import, props and an example of each one you use. Do not guess props.
3. get_design_rules once per project, and get_tokens before you write class names of your own.
Colours, radii and shadows come from tokens: the default Tailwind palette (text-white, bg-gray-100) is not there.
Use logical classes (ms-, pe-, start-, text-start), never left/right ones, so right-to-left works.
For a project that does not have diakokit yet, call get_setup.`;

const text = (value) => ({ content: [{ type: "text", text: value }] });
const error = (value) => ({ ...text(value), isError: true });
const line = (c) => `- ${c.name}: ${c.summary}`;

const plain = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
/** "DatePicker", "date-picker" and "date picker" are one name; "TabPanel" leads to Tabs, which exports it. */
const find = (name) =>
  components.find((c) => plain(c.name) === plain(name)) ??
  components.find((c) => c.exports.some((e) => plain(e) === plain(name)));

const COMMON = new Set(
  "a an and are as at by component for from in is it of on or that the to ui with".split(" "),
);
/** 2 for the word itself (or its plural), 1 for a longer word that starts with it, such as "sign" in "signature". */
function match(text, word) {
  if (new RegExp(`\\b${word}(e?s)?\\b`, "i").test(text)) return 2;
  return new RegExp(`\\b${word}`, "i").test(text) ? 1 : 0;
}
/** Best match first: a word in the name counts most, then in the summary, then in "When to use" and the props. */
function search(query) {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !COMMON.has(word))
    .map((word) => (word.length > 3 ? word.replace(/s$/, "") : word));
  const score = (c) => {
    const names = [c.name, ...c.exports].join(" ").replace(/([a-z])([A-Z])/g, "$1 $2");
    return words.reduce(
      (sum, word) =>
        sum +
        (plain(c.name) === word ? 12 : 0) +
        match(names, word) * 3 +
        match(c.summary, word) * 2 +
        match(c.when, word) * 1.5 +
        match(c.doc, word) * 0.5,
      0,
    );
  };
  return components
    .map((component) => ({ component, score: score(component) }))
    .filter((hit) => hit.score > 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((hit) => hit.component);
}

const example = ({ title, description, code }) =>
  `### ${title}\n${description ? `${description}\n` : ""}\`\`\`tsx\n${code}\n\`\`\``;

function unknown(name) {
  const near = search(name.replace(/([a-z])([A-Z])/g, "$1 $2")).slice(0, 5);
  return `diakokit has no "${name}".${near.length ? ` Closest:\n${near.map(line).join("\n")}` : " Call list_components to see them all."}`;
}

const readOnly = { readOnlyHint: true, openWorldHint: false };

function createServer() {
  const server = new McpServer({ name: "diakokit", version }, { instructions: INSTRUCTIONS });

  server.registerTool(
    "list_components",
    {
      title: "List diakokit components",
      description:
        'Lists diakokit\'s components with one line about each, by group. Pass `query` to search by name or need, such as "date range" or "show progress". Call this first, to see what exists.',
      inputSchema: z.object({
        query: z.string().optional().describe("English words to search for. Leave out to list everything."),
      }),
      annotations: readOnly,
    },
    ({ query }) => {
      if (query?.trim()) {
        const hits = search(query);
        return text(
          hits.length
            ? `Best matches first:\n${hits.map(line).join("\n")}`
            : `Nothing matches "${query}". Leave out \`query\` to list every component.`,
        );
      }
      const groups = [...new Set(components.map((c) => c.group))];
      return text(
        groups
          .map(
            (g) =>
              `## ${g}\n${components
                .filter((c) => c.group === g)
                .map(line)
                .join("\n")}`,
          )
          .join("\n\n"),
      );
    },
  );

  server.registerTool(
    "get_components",
    {
      title: "Get component docs",
      description:
        "Returns the docs of one or more diakokit components: import, when to use it, what to avoid, accessibility, every prop with its type, and one example. Call it before you write code with a component.",
      inputSchema: z.object({
        names: z.array(z.string()).min(1).max(6).describe('Component names, such as ["Button", "DataTable"]'),
      }),
      annotations: readOnly,
    },
    ({ names }) => {
      const found = names.map(find);
      const docs = [...new Set(found)].flatMap((c) => {
        if (!c) return [];
        const [first, ...rest] = c.examples;
        return [
          [
            c.doc,
            ...(first ? [`## Example\n\n${example(first)}`] : []),
            ...(rest.length ? [`More with get_examples: ${rest.map(({ title }) => title).join(" · ")}`] : []),
          ].join("\n\n"),
        ];
      });
      const missing = names.filter((_, i) => !found[i]).map(unknown);
      const answer = [...missing, ...docs].join("\n\n---\n\n");
      return docs.length ? text(answer) : error(answer);
    },
  );

  server.registerTool(
    "get_examples",
    {
      title: "Get component examples",
      description:
        "Returns complete, working TSX examples of one diakokit component. Pass `titles` (listed by get_components) to get only those.",
      inputSchema: z.object({
        name: z.string().describe('Component name, such as "Button"'),
        titles: z.array(z.string()).optional().describe("Example titles. Leave out to get all of them."),
      }),
      annotations: readOnly,
    },
    ({ name, titles }) => {
      const c = find(name);
      if (!c) return error(unknown(name));
      const wanted = titles?.map(plain);
      const picked = wanted?.length ? c.examples.filter((e) => wanted.includes(plain(e.title))) : c.examples;
      return picked.length
        ? text(`# ${c.name}\n\n${picked.map(example).join("\n\n")}`)
        : error(`${c.name} has no such example. It has: ${c.examples.map((e) => e.title).join(" · ")}`);
    },
  );

  server.registerTool(
    "get_design_rules",
    {
      title: "Get design rules",
      description:
        "Returns the rules that make a panel look like Diako UI: page recipes, colour roles, type, spacing, corners, states, motion and which component to choose. Read it once before you design a page.",
      inputSchema: z.object({
        topics: z
          .array(z.enum(Object.keys(rules)))
          .optional()
          .describe("Leave out to get all rules."),
      }),
      annotations: readOnly,
    },
    ({ topics }) =>
      text((topics?.length ? topics : Object.keys(rules)).map((t) => `## ${t}\n\n${rules[t]}`).join("\n\n")),
  );

  server.registerTool(
    "get_tokens",
    {
      title: "Get design tokens",
      description:
        "Returns diakokit's design tokens as the Tailwind classes to write, each with what it is for. Call it before you style anything yourself.",
      inputSchema: z.object({
        kinds: z
          .array(z.enum(Object.keys(tokens)))
          .min(1)
          .describe("Which tokens to return."),
      }),
      annotations: readOnly,
    },
    ({ kinds }) => text(kinds.map((kind) => `## ${kind}\n\n${tokens[kind]}`).join("\n\n")),
  );

  server.registerTool(
    "get_setup",
    {
      title: "Get setup guide",
      description:
        "Returns how to start a new panel with diakokit or add it to an existing React project: install, styles, fonts, Next.js, theme, language and direction.",
      inputSchema: z.object({}),
      annotations: readOnly,
    },
    () => text(setup),
  );

  return server;
}

// stdout carries the protocol, so problems go to stderr.
serveStdio(createServer, { onerror: (problem) => console.error(`diakokit-mcp: ${problem.message}`) });
