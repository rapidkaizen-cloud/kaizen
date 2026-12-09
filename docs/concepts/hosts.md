# Hosts

The same eight skills install on Claude Code, Codex and Antigravity; the working rules reach all three, through a hook on each.

| | Claude Code | Codex | Antigravity |
|---|---|---|---|
| Manifest | `.claude-plugin/plugin.json` | `.codex-plugin/plugin.json`, with the same version | `plugin.json` at the repo root, with the same version and the logo |
| Hook file | `hooks/claude-code.json` | `hooks/codex.json` | `hooks.json` at the repo root |
| Install | `/plugin marketplace add`, then `/plugin install` | `codex plugin marketplace add`, then `codex plugin add`, then trust the hook in `/hooks` | `agy plugin install <URL>`; not in Antigravity's marketplace |
| Update | By itself with `autoUpdate` on | `codex plugin marketplace upgrade`, then `codex plugin add` again | Uninstall, then install again: the install is a copy |
| Skills | All eight | All eight, as `kaizen:<name>` | All eight |
| Working rules | Printed by the plugin's hook into every session and every subagent but the built-in [read-only and setup ones](../reference/rules-hook.md#when-it-prints) | Printed into every session, never a subagent, by a `SessionStart` hook — once you trust it | Printed once per conversation, before its first model call, by a `PreInvocation` hook in `hooks.json` at the repo root — on the `agy` CLI |
| Repo instructions | `CLAUDE.md`; `AGENTS.md` through its `@AGENTS.md` line, or where the repo has no `CLAUDE.md` | `AGENTS.md`; never `CLAUDE.md` | `AGENTS.md`; never `CLAUDE.md` |
| `Quota` row of `design-settle` | Read from `claude -p "/usage"` | Printed as `not read` | Printed as `not read` |

> [!NOTE]
> Of 2.1.0, only the working rules were seen on Antigravity: on `agy` 1.3.3, installed from a folder. Which repo file it reads was seen on `agy` 1.5.16. Every other row of that column describes what the plugin ships, never what was seen. On Codex, the install, the skill list and the rules at a session's start were seen on `codex-cli` 0.172.0; the `Repo instructions` row is Codex's own documentation. See [What is proven](../reference/status.md).

Every other agent — Cursor, Gemini CLI, Copilot CLI, OpenCode and the rest — reads what your app repo holds: its `AGENTS.md`, `docs/` and `DESIGN.md`. It gets no `kaizen` skills and no working rules. A model reached through a router or another provider, such as 9router, DeepSeek or NVIDIA, runs inside one of the three hosts and gets everything that host loads.

## Switching hosts mid-work

Nothing a skill writes belongs to one host: `AGENTS.md`, `docs/`, `DESIGN.md` and the commits are the whole hand-over. A session on either host reads them, as long as a repo's own rules sit in `AGENTS.md`: a line written only in `CLAUDE.md` never reaches Codex or Antigravity, and in a repo with a `CLAUDE.md`, Claude Code reads `AGENTS.md` only through its `@AGENTS.md` line. A symlink from `CLAUDE.md` to `AGENTS.md` does not work on Windows, where Git checks it out as a text holding the path.

## Related

- [Install](../start/install.md) — Claude Code.
- [Run on Codex](../guide/codex.md)
- [Run on Antigravity](../guide/antigravity.md)
- [Update the plugin](../guide/update.md)
