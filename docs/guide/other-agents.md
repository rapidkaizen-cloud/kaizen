# Run on other agents

One script installs the eight skills and the working rules on agents that have no `kaizen` plugin: Gemini CLI, OpenCode, Cursor CLI, Amp, Crush, Copilot CLI, Goose and Kiro. For Claude Code, Codex and Antigravity, install the plugin instead: see [Hosts](../concepts/hosts.md).

> [!WARNING]
> Written from each agent's documentation, and checked by a self-check in a throwaway home folder. It has not been run on any of these agents. See [What is proven](../reference/status.md).

## Before you start

| Needs | Why |
|---|---|
| A copy of `kaizen` on the machine | The script copies from it: a clone, or the plugin installed on Claude Code, Codex or Antigravity |
| Node.js | The script runs on it |
| `python3` | `norms-help` calls it |

## Install

1. **Ask a session to run `node <plugin folder>/scripts/setup_agents.js --dry-run`.** It finds the agents on `PATH` and lists every folder and file it would write. To choose agents yourself, add `--agents gemini,opencode`.
2. **Run it again without `--dry-run`.**
3. **Start a new session of each agent.** An agent reads its skills and instruction file when a session starts.

## What it writes

| Agent | Skills | Working rules |
|---|---|---|
| Gemini CLI | `~/.gemini/skills/` | `~/.gemini/GEMINI.md` |
| OpenCode | `~/.config/opencode/skills/` | `~/.config/opencode/AGENTS.md` |
| Cursor CLI | `~/.cursor/skills/` | None: Cursor CLI reads rules only from a repo's `AGENTS.md` |
| Amp | `~/.config/agents/skills/` | `~/.config/amp/AGENTS.md` |
| Crush | `~/.config/agents/skills/` | `~/.config/crush/CRUSH.md` |
| Copilot CLI | `~/.copilot/skills/` | `~/.copilot/copilot-instructions.md` |
| Goose | `~/.agents/skills/` | `~/.config/goose/.goosehints` |
| Kiro | `~/.kiro/skills/` | `~/.kiro/steering/kaizen.md` |

`~/.config` stands for `$XDG_CONFIG_HOME` where that variable is set.

- **`~/.kaizen`** holds one copy of the plugin: its skills, scripts, pages and changelog. Each copied skill ends with a line that points it there, so `norms-help` and `design-settle`'s page check run from that copy.
- **The working rules** go between `<!-- kaizen:rules <version> -->` and `<!-- /kaizen:rules -->`. The rest of the file is kept.
- **A skill folder with the same name that `kaizen` did not write** is left alone, and the script says so.

## Update

Run the script again after every update of the plugin. Nothing else refreshes these copies, so until you do, the agents keep the old skills and rules. The first line of the block shows which version they have.

## Notes per agent

- **OpenCode** reads `~/.claude/CLAUDE.md` only while `~/.config/opencode/AGENTS.md` does not exist. Once the script writes that file, OpenCode stops reading your Claude file.
- **Goose** reads skills from `~/.agents/skills/`. Codex reads that folder too, so with both installed, Codex lists each skill twice: once from its plugin, once from the folder.
- **Gemini CLI** reads `~/.gemini/GEMINI.md`. Whether Antigravity reads it too, and prints the rules a second time, has not been seen.

## What is absent there

- **The output folder.** It is worked out per session, and a file written once cannot do that.
- **`.kaizen-rules-off`.** The rules sit in a user file, so they reach every repo. To stop them, delete the block or run the script with `--remove`.
- **Aider.** It has no skills; the script does not support it.

## Remove

Ask a session to run `node <plugin folder>/scripts/setup_agents.js --remove`, with `--agents` to remove only some agents. It deletes only the skill folders and blocks it wrote. It deletes `~/.kaizen` once no agent uses it.

## Related

- [Hosts](../concepts/hosts.md): the three agents with a plugin.
- [What is proven](../reference/status.md)
