# Run on Codex

Two commands in a terminal and one review inside Codex, once per machine, and the eight skills and the working rules are there in every folder `codex` opens. For Claude Code, see [Install](../start/install.md).

> [!NOTE]
> Seen on `codex-cli` 0.172.0 on Windows, installed from a local folder and from GitHub. [What is proven](../reference/status.md) says what has not been seen.

## Before you start

| Needs | Why |
|---|---|
| The Codex CLI, `codex`, logged in | The host the commands below are typed into |
| Node.js on `PATH` | The hook that prints the working rules runs on it. Without Node it prints nothing |
| `python3` | `norms-help` calls it |

## Install the plugin

```
codex plugin marketplace add rapidkaizen-cloud/kaizen
codex plugin add kaizen@kaizen
```

The copy lands in `~/.codex/plugins/cache/kaizen/kaizen/<version>`. Codex reads the plugin's `.codex-plugin/plugin.json`; the marketplace is the repo's `.claude-plugin/marketplace.json`, which Codex also reads.

## Trust the hook

Codex skips a plugin's hook until you review it, so the working rules stay out of every session until you do.

1. **Start `codex`** in any folder. It shows `Hooks need review`; choose `Review hooks`, or type `/hooks` later.
2. **Open `SessionStart`**, select the hook whose `Source` is `Plugin - kaizen@kaizen`, and press `t`. Its `Trust` line reads `Trusted`. Other hooks on the list are yours, from `~/.codex/hooks.json`; trust them only if you mean to.
3. **Start a new session.** The rules reach a session when it starts.

## Check that it loaded

- `codex plugin list` names `kaizen@kaizen` as `installed, enabled`.
- Ask a new session to list its skills: it names the eight as `kaizen:<name>`.
- Ask it which working rules it was given: it quotes `## kaizen working rules`.

## What is absent there

- **The `Quota` row** of `design-settle`: it reads `not read`.
- **The rules in a subagent.** The hook runs when a session starts; a subagent Codex spawns gets no copy of its own.
- **The output folder's note after a write.** With `KAIZEN_OUTPUT_DIR` set, the rule for the folder is printed at the start as on Claude Code, but nothing names a file written outside it.

## Optional design skills

None is required: the same five as on Claude Code, read where installed.

| Skill | Install |
|---|---|
| `impeccable` | Copy `.agents/skills/impeccable` from its repo, with its `reference/`, to `~/.agents/skills/impeccable/` |
| `frontend-design` | Copy `skills/frontend-design` from `anthropics/skills` to `~/.agents/skills/frontend-design/` |
| `ui-ux-pro-max` | Copy `.claude/skills/ui-ux-pro-max` from its repo, with its `references/`, to `~/.agents/skills/ui-ux-pro-max/`. `uipro init` writes no `references/` |
| `unslop` | `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop` inside Codex, or copy `skills/unslop` from its repo, with its `references/`, to `~/.agents/skills/unslop/` |
| `antislop` | Copy `skills/antislop` and `skills/antislop-ui` from `miqdadbadjuber/anti-slop` to `~/.agents/skills/`, side by side. A copied skill can be run by a session, which the [deny list](../start/install.md#optional-design-skills) prevents on Claude Code only |

For one project only, copy to `.agents/skills/<name>/` in that project instead.

Two [engineering skills](../start/install.md#optional-engineering-skills) are optional too: copy `skills/engineering/diagnosing-bugs` and `skills/engineering/tdd` from `mattpocock/skills` to `~/.agents/skills/`.

> [!NOTE]
> A floor is read by a path relative to the skill's `SKILL.md`. Copy the whole folder: a `SKILL.md` without its `reference/` or `references/` beside it leaves the floor unread.

## Update

```
codex plugin marketplace upgrade kaizen
codex plugin add kaizen@kaizen
```

`codex plugin list` does not say that a newer version exists. Adding the plugin again installs the newest one and removes the old copy.

After every update, trust the hook again as in [Trust the hook](#trust-the-hook), and start a new session. Codex skips the hook of a new version, even when the hook itself did not change: the skills are there, the working rules are not.

## Related

- [Hosts](../concepts/hosts.md) — what differs from Claude Code and Antigravity, and switching hosts mid-work.
- [What is proven](../reference/status.md) — what has run for real on Codex.
