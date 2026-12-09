# Install

Two commands in Claude Code and a restart. For Codex, see [Run on Codex](../guide/codex.md); for Antigravity, [Run on Antigravity](../guide/antigravity.md).

## Before you start

| Needs | Why |
|---|---|
| Claude Code | The host the commands below are typed into |
| `python3` | `norms-help` calls it |
| Node.js | The script `design-settle` checks a page with runs on it |

## Install the plugin

```
/plugin marketplace add rapidkaizen-cloud/kaizen
/plugin install kaizen@kaizen
```

1. **Install at user scope only.** A project-scope entry updates separately and falls behind.
2. **Turn on `autoUpdate`.** In `~/.claude/settings.json`, set `"autoUpdate": true` on `kaizen` under `extraKnownMarketplaces`, so a new version reaches the machine at its next start.
3. **Restart Claude Code.**

The plugin asks nothing. When a session starts, its hook prints the eleven [working rules](../concepts/working-rules.md) in every repo.

## Optional design skills

None is required, and a session never asks for one. Where one is installed, `design-settle` and `ui-build` read the part of it the work at hand needs, and its floor — what it rules out or a threshold it sets — outranks `DESIGN.md`.

| Skill | Install |
|---|---|
| `impeccable` | `/plugin marketplace add pbakaus/impeccable`, then `/plugin install impeccable@impeccable` |
| `frontend-design` | `/plugin` |
| `ui-ux-pro-max` | `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`, then `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill` |
| `unslop` | `/plugin marketplace add heydamir/unslop`, then `/plugin install unslop@heydamir`. Only its list of slop signs is read |
| `antislop` | `/plugin marketplace add miqdadbadjuber/anti-slop`, then `/plugin install antislop@anti-slop`. Then deny its skills, below |

Deny the seven `antislop` skills, so that only kaizen reads its gate and no session runs its process. Add to `permissions.deny` in `~/.claude/settings.json`:

```json
"Skill(antislop:antislop)",
"Skill(antislop:antislop-code)",
"Skill(antislop:antislop-copywriting)",
"Skill(antislop:antislop-human)",
"Skill(antislop:antislop-layoutmobile)",
"Skill(antislop:antislop-pixel)",
"Skill(antislop:antislop-ui)"
```

## Optional engineering skills

Not required, and a session never asks for them. They come in one plugin from the marketplace Claude Code already has. Where it is installed, `build-flow` follows `diagnosing-bugs` for a bug whose cause is not plain, and `logic-build` holds each test to the anti-patterns of `tdd`.

| Skill | Install |
|---|---|
| `mattpocock-skills` | `/plugin install mattpocock-skills@claude-plugins-official` |

## Recommended for a web app

Not required. `modern-web-guidance` holds guides to web platform features, kept by the Chrome, Edge, Firefox and MDN teams; it loads by itself for HTML, CSS and client-side JS work and runs through `npx`. Where it is installed, `ui-build` follows it for how new UI uses a browser feature, while your repo's components and `DESIGN.md` still win.

| Skill | Install |
|---|---|
| `modern-web-guidance` | `/plugin marketplace add GoogleChrome/modern-web-guidance`, then `/plugin install modern-web-guidance@googlechrome`, and turn on `autoUpdate` for its marketplace |

> [!WARNING]
> Install it from Google's marketplace above, never the copy in `claude-plugins-official`, which lags behind it.

## A browser

- **For `design-settle`'s check**: Chrome installed on the machine, and Playwright in the app repo's own `node_modules`. Nothing is installed for you: where the repo has no Playwright, the check is reported `not verified`.
- **For walking a page a session built**: any browser tool the session has, an MCP server for example. Without one the page is reported `not walked`.

## Check that it loaded

- `/plugin` lists `kaizen`.
- `/kaizen:norms-help` prints the running version, the commands and the last change, in any session.
- `design-settle` prints the running build as `Skill build` in the block it opens with.

## Next

- [Quickstart](quickstart.md) — the first run.
- [Update the plugin](../guide/update.md) — on a machine without `autoUpdate`, and moving to 1.0.0.
- [Run on a Pro plan](../guide/pro-plan.md) — what to turn off before a redesign on a Pro plan.
