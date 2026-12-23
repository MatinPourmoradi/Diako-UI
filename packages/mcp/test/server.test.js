/** Starts the server as an AI client does and talks to it over stdio. Needs data.json (`npm run build`). */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

let child;
let nextId = 1;
const waiting = new Map();

const send = (message) => child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
const request = (method, params = {}) =>
  new Promise((done) => {
    waiting.set(nextId, done);
    send({ id: nextId++, method, params });
  });
async function call(name, args = {}) {
  const { result } = await request("tools/call", { name, arguments: args });
  return { text: result.content[0].text, isError: result.isError ?? false };
}

before(async () => {
  child = spawn(process.execPath, [fileURLToPath(new URL("../index.js", import.meta.url))], {
    stdio: ["pipe", "pipe", "inherit"],
  });
  createInterface({ input: child.stdout }).on("line", (line) => {
    const message = JSON.parse(line);
    waiting.get(message.id)?.(message);
  });
  const { result } = await request("initialize", {
    protocolVersion: "2025-06-18",
    capabilities: {},
    clientInfo: { name: "test", version: "1" },
  });
  assert.equal(result.serverInfo.name, "diakokit");
  assert.match(result.instructions, /list_components/);
  send({ method: "notifications/initialized" });
});

after(async () => {
  child.stdin.end();
  const [code] = await once(child, "exit");
  assert.equal(code, 0);
});

test("offers its tools, all read-only", async () => {
  const { result } = await request("tools/list");
  assert.deepEqual(
    result.tools.map((tool) => tool.name),
    ["list_components", "get_components", "get_examples", "get_design_rules", "get_tokens", "get_setup"],
  );
  assert.ok(result.tools.every((tool) => tool.annotations.readOnlyHint));
});

test("finds components by need", async () => {
  const first = async (query) => /^- (\w+)/m.exec((await call("list_components", { query })).text)?.[1];
  assert.equal(await first("date range"), "DateRangePicker");
  assert.equal(await first("button"), "Button");
  assert.equal(await first("sign in"), "AuthCard");
  assert.equal(await first("table"), "Table");
  assert.match((await call("list_components", { query: "zzzz" })).text, /Nothing matches/);
});

test("documents every listed component, with an example", async () => {
  const { text } = await call("list_components");
  const names = [...text.matchAll(/^- (\w+):/gm)].map(([, name]) => name);
  assert.ok(names.length > 100);
  for (const name of names) {
    const docs = await call("get_components", { names: [name] });
    assert.ok(!docs.isError, name);
    assert.match(docs.text, /^import \{ .+ \} from "diakokit/m, name);
    assert.match(docs.text, /## Example/, name);
    assert.doesNotMatch(docs.text, /hl-(?!dir)/, name);
  }
});

test("takes any spelling, and says what is close when a name is unknown", async () => {
  for (const name of ["DatePicker", "date-picker", "date picker"])
    assert.match((await call("get_components", { names: [name] })).text, /^# DatePicker/);
  const wrong = await call("get_components", { names: ["DropdownList"] });
  assert.ok(wrong.isError);
  assert.match(wrong.text, /DropdownMenu/);
  const mixed = await call("get_components", { names: ["Nope", "Button"] });
  assert.ok(!mixed.isError);
  assert.match(mixed.text, /no "Nope"[\s\S]*# Button/);
});

test("returns the examples asked for", async () => {
  const { text } = await call("get_examples", { name: "Button", titles: ["Sizes"] });
  assert.match(text, /### Sizes/);
  assert.doesNotMatch(text, /### Variants/);
  assert.ok((await call("get_examples", { name: "Button", titles: ["Nope"] })).isError);
});

test("returns rules, tokens and setup", async () => {
  assert.match((await call("get_design_rules")).text, /Concentric corners/);
  assert.match((await call("get_tokens", { kinds: ["color"] })).text, /`text-muted`/);
  assert.match((await call("get_setup")).text, /npm create diakokit@latest/);
});
