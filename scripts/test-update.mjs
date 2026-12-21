// Run the packaged hook offline. Replace both external boundaries before importing it.
import assert from "node:assert/strict";
import { test } from "node:test";
import childProcess from "node:child_process";
import { syncBuiltinESMExports } from "node:module";
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../plugins/neutron/", import.meta.url));
const read = path => JSON.parse(readFileSync(path, "utf8"));
let session = 0;

test("both clients can discover the same background hook", () => {
  assert.equal(existsSync(join(root, "plugin.json")), false, "a root manifest disables Codex hooks");
  const [start] = read(join(root, "hooks/hooks.json")).hooks.SessionStart;
  assert.equal(start.hooks[0].command, 'node "${CLAUDE_PLUGIN_ROOT}/scripts/check-update.mjs"');
  assert.equal(start.hooks[0].async, true);
});

for (const client of ["codex", "claude"]) {
  test(client + " updates, verifies and backs off without blocking startup", async t => {
    const data = mkdtempSync(join(tmpdir(), "neutron-hook-"));
    const env = process.env;
    const codex = client === "codex";
    process.env = { CLAUDE_PLUGIN_ROOT: root, CLAUDE_PLUGIN_DATA: data, CLAUDE_CONFIG_DIR: data };
    if (codex) process.env.PLUGIN_ROOT = root;
    t.after(() => {
      t.mock.restoreAll();
      syncBuiltinESMExports();
      process.env = env;
      rmSync(data, { recursive: true, force: true });
    });
    mkdirSync(join(data, "plugins"));
    const repo = "neutronsg/neutron-agent-skills";
    writeFileSync(join(data, "plugins/known_marketplaces.json"), JSON.stringify({ neutron: { source: { source: "github", repo } } }));
    const state = join(data, "update.json");
    let version = "1.9.0", latest = "1.10.0", offline = false, apply = true;
    const commands = [], messages = [];
    t.mock.method(console, "log", json => messages.push(JSON.parse(json).systemMessage));
    const request = t.mock.method(global, "fetch", async url => {
      assert.equal(url, "https://raw.githubusercontent.com/" + repo + "/main/plugins/neutron/.claude-plugin/plugin.json");
      if (offline) throw Error("offline");
      return Response.json({ name: "neutron", version: latest });
    });
    t.mock.method(childProcess, "execFileSync", (bin, args, options) => {
      assert.equal(bin, client);
      assert.equal(options.cwd, homedir());
      if (args[1] === "list") {
        const item = { version, enabled: true, scope: "user", id: "neutron@neutron", pluginId: "neutron@neutron",
          marketplaceSource: { source: "https://github.com/" + repo + ".git" } };
        return JSON.stringify(codex ? { installed: [item] } : [item]);
      }
      commands.push(args.join(" "));
      if (apply && (codex || args[1] === "update")) version = latest;
    });
    syncBuiltinESMExports();
    async function start(expire = false) {
      if (expire) writeFileSync(state, JSON.stringify({ ...read(state), next: 0 }));
      await import("../plugins/neutron/scripts/check-update.mjs?session=" + ++session);
    }
    await start();
    assert.deepEqual(commands, codex ? ["plugin marketplace upgrade neutron"] :
      ["plugin marketplace update neutron", "plugin update neutron@neutron --scope user"]);
    assert.match(messages[0], /updated to 1\.10\.0/);
    assert.ok(read(state).next > Date.now() + 23 * 3600000);
    await start();
    assert.equal(request.mock.callCount(), 1);
    await start(true);
    latest = "1.9.0";
    await start(true);
    assert.equal(version, "1.10.0");
    latest = "1.11.0";
    apply = false;
    await start(true);
    assert.equal(read(state).failures, 1, "a successful command alone does not establish an upgrade");
    offline = true;
    await start(true);
    assert.equal(messages.length, 1);
    await start(true);
    assert.match(messages[1], /three times/);
    assert.ok(read(state).next <= Date.now() + 3600000);
    offline = false;
    apply = true;
    await start(true);
    assert.equal(read(state).failures, 0);
    assert.equal(version, latest);
    // Installed 1.6.0 clients must pick up the renamed command across a major release.
    version = "1.6.0";
    latest = read(join(root, ".claude-plugin/plugin.json")).version;
    await start(true);
    assert.equal(version, latest);
    assert.ok(messages.at(-1).includes("updated to " + latest));
  });
}
