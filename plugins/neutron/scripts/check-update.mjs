// Both clients supply CLAUDE_PLUGIN_* for bundled hooks. Only Codex also supplies PLUGIN_*.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const env = process.env;
const codex = !!env.PLUGIN_ROOT && env.PLUGIN_ROOT === env.CLAUDE_PLUGIN_ROOT;
const data = env.CLAUDE_PLUGIN_DATA;
const id = "neutron@neutron";
const repo = "neutronsg/neutron-agent-skills";
const url = `https://raw.githubusercontent.com/${repo}/main/plugins/neutron/.claude-plugin/plugin.json`;
const hour = 3600000;
const read = path => JSON.parse(readFileSync(path, "utf8"));
const notify = systemMessage => console.log(JSON.stringify({ systemMessage }));

function run(...args) {
  // Run outside the project and never use project settings or pass session input to the CLI.
  return execFileSync(codex ? "codex" : "claude", ["plugin", ...args], {
    cwd: homedir(), encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 25000,
    env: { ...env, CLAUDE_CODE_PLUGIN_PREFER_HTTPS: "1", GIT_TERMINAL_PROMPT: "0", NEUTRON_DISABLE_AUTO_UPDATE: "1" }
  });
}

function installed() {
  const official = [`https://github.com/${repo}.git`, `https://github.com/${repo}`, `git@github.com:${repo}.git`];
  if (codex) {
    const item = JSON.parse(run("list", "-m", "neutron", "--json")).installed.find(p => p.pluginId === id);
    if (item?.enabled && official.includes(item.marketplaceSource?.source)) return item.version;
  } else {
    const config = env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude");
    const market = read(join(config, "plugins", "known_marketplaces.json")).neutron;
    const source = market?.source;
    if (!source || market.autoUpdate === false || (source.ref && source.ref !== "main")) return;
    if (source.source === "github" ? source.repo !== repo : !official.includes(source.url)) return;
    const item = JSON.parse(run("list", "--json")).find(p => p.id === id && p.scope === "user");
    if (item?.enabled) return item.version;
  }
}

function compare(left, right) {
  for (const value of [left, right]) {
    if (!/^\d+\.\d+\.\d+$/.test(value)) throw Error("Invalid plugin version");
  }
  return left.localeCompare(right, "en", { numeric: true });
}

async function check() {
  const current = installed();
  if (!current) return;
  const response = await fetch(url, { signal: AbortSignal.timeout(7000), redirect: "error" });
  if (!response.ok) throw Error("Cannot read release");
  const manifest = await response.json();
  if (manifest.name !== "neutron") throw Error("Unexpected plugin");
  if (compare(manifest.version, current) <= 0) return;

  if (codex) run("marketplace", "upgrade", "neutron");
  else {
    run("marketplace", "update", "neutron");
    run("update", id, "--scope", "user");
  }
  const updated = installed();
  if (!updated || compare(updated, manifest.version) < 0) throw Error("Update pending");
  notify(`Neutron skills updated to ${updated}. ${codex ? "Start a new session" : "Run /reload-plugins or restart Claude Code"} to use them.`);
}

async function start() {
  if (!data || !env.CLAUDE_PLUGIN_ROOT || env.NEUTRON_DISABLE_AUTO_UPDATE === "1") return;
  if (!codex && (env.DISABLE_AUTOUPDATER === "1" || env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC === "1")) return;
  mkdirSync(data, { recursive: true });
  const state = join(data, "update.json"), lock = join(data, "update.lock");
  // A killed hook must not lock all future sessions out of updates.
  if (statSync(lock, { throwIfNoEntry: false })?.mtimeMs < Date.now() - 5 * 60000) rmSync(lock);
  writeFileSync(lock, "", { flag: "wx" });
  try {
    let previous;
    try { previous = read(state); } catch { /* first check or incomplete write */ }
    if (previous?.next > Date.now()) return;
    let failures = 0;
    try { await check(); }
    catch {
      failures = (previous?.failures || 0) + 1;
      if (failures === 3) notify("Neutron skills could not check for or install updates three times. See the plugin README for manual update commands.");
    }
    writeFileSync(state, JSON.stringify({ failures, next: Date.now() + (failures ? 1 : 24) * hour }));
  } finally {
    rmSync(lock, { force: true });
  }
}

// A busy lock or unavailable plugin storage must never block a session.
await start().catch(() => {});
