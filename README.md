# Neutron agent skills

Skills for Claude Code and Codex that run Neutron's engineering workflows, from starting on a project to reviewing a PR.

| Skill | Use it to |
|---|---|
| `project-discovery` | Explore an unfamiliar flow and resolve branch questions when needed |
| `pr-review` | Review a PR against its Jira ticket and recommend whether to merge it |
| `release-check` | Check a release holds exactly its Fix Version's tickets, and draft its release record |
| `release-closeout` | After a release, align the repo's docs with the code in a docs-only PR |
| `security-review` | Review data flows, permissions and deployed controls before go-live, after major changes or periodically |

## Upgrading to 2.0

The security command is now `/security-review` in Claude Code and `$neutron:security-review` in Codex. Update saved prompts that called `ssat-review`. The old command was removed. Start with the system or feature. No spreadsheet is needed. Include client requirements when they apply.

For example, ask “Review how private attachments and their previews are stored and shared. Identify material risks and what remains unverified.” The skill is read-only.

## Install

Install once for yourself; the skills then work in any repository you open, including client repositories you can't add files to.

Paste this into Claude Code or Codex:

```text
Install Neutron's agent skills from the public GitHub repository neutronsg/neutron-agent-skills, for my user only.
- If you are Claude Code, run: claude plugin marketplace add neutronsg/neutron-agent-skills, then: claude plugin install neutron@neutron
- If you are Codex, run: codex plugin marketplace add neutronsg/neutron-agent-skills, then: codex plugin add neutron@neutron
If Claude Code's marketplace step fails because there is no GitHub SSH key, set CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1 for that command and retry.
List the installed version of neutron@neutron. Explain how to load it and where to review the automatic update hook. Leave hook approval to me.
Don't change any other settings.
```

Or run the commands yourself.

**Claude Code**

```bash
claude plugin marketplace add neutronsg/neutron-agent-skills
claude plugin install neutron@neutron
```

Without a GitHub SSH key, run `export CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` first.

**Codex**

```bash
codex plugin marketplace add neutronsg/neutron-agent-skills
codex plugin add neutron@neutron
```

## Use

Type the skill's name before your request. Codex names plugin skills after the plugin, so the name starts with `neutron:`.

- Claude Code: `/pr-review Review [PR URL] against its linked Jira ticket.` If another command already uses that name, type `/neutron:pr-review`.
- Codex: `$neutron:pr-review Review [PR URL] against its linked Jira ticket.`

Skills also start on their own when a request matches their description, except `release-closeout`, which opens a PR and runs only when you call it by name.

## Update

All five skills ship together. Compare `neutron@neutron` with [the published version](https://github.com/neutronsg/neutron-agent-skills/blob/main/plugins/neutron/.claude-plugin/plugin.json). If you have a version older than 1.6.0, use the commands below once to get the updater.

### Automatic updates

The [SessionStart hook](plugins/neutron/hooks/hooks.json) runs a [background check](plugins/neutron/scripts/check-update.mjs) for the user installation from this marketplace. It needs Node.js 18+ and the corresponding CLI on your PATH.

- **Codex** — Review the hook in `/hooks` or Settings → Hooks. Codex skips untrusted hooks and may ask again after a plugin update. Codex also refreshes Git marketplaces independently.
- **Claude Code** — Allow plugin hooks. The check respects an explicitly disabled marketplace auto-update setting. You can also enable Claude Code’s own updates in `/plugin` → Marketplaces → `neutron`.
- After a successful check the hook waits 24 hours. It reads the public version from GitHub, runs the client’s update commands only for a newer version and checks the installed version again. It sends no project files or prompts. Each client keeps its own check time and failure count in the plugin data directory.
- A failed check leaves the session running. The next session after an hour retries. The hook reports an update or a third consecutive failure. To disable this hook’s checks, set `NEUTRON_DISABLE_AUTO_UPDATE=1` before launching the client. Native client updates have separate settings.

### Manual update

**Claude Code**

```bash
claude plugin marketplace update neutron
claude plugin update neutron@neutron
claude plugin list
```

Run `/reload-plugins` in your session or restart Claude Code.

**Codex**

To update immediately and verify the installed version, run these commands.

```bash
codex plugin marketplace upgrade neutron
codex plugin list -m neutron --json
```

Check the `installed` entry for `neutron@neutron` and start a new session. If an older CLI still shows the previous version, run `codex plugin add neutron@neutron` again and recheck.

## Contributing

See [AGENTS.md](AGENTS.md) for the writing rules. Use the [synthetic scenarios](evaluations.md) to compare behaviour when changing a skill or a model.
