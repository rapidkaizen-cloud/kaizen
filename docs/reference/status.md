# What is proven

What has been seen working, and what has only been written — so you know which parts of `kaizen` 1.0.0 you are the first to run.

Version 1.0.0 rewrote every skill. What earlier versions proved was proved on text that no longer exists, so it is not carried here.

## Proven on Claude Code

| What | How it was seen |
|---|---|
| `verify_pages.js` | Its self-check passes, and it was run in headless Chrome against two scratch pages. Its `spacing` check was run on an on-scale and an off-scale scratch page, with and without a `DESIGN.md`, and not yet in a real app |
| `norms-help` | Its self-check passes: the card is built from the files of this version |
| Rules hook | Its self-check passes: it prints in every project, and stays silent with `.kaizen-rules-off` and without Node, from folders whose paths hold a space. An installed 1.7.0 session on Windows received the rules at its start |
| `Quota` | `claude -p "/usage"` was read on a Max plan |
| `@AGENTS.md` (2.5.0) | A headless Sonnet session on Claude Code 2.1.332, with no tool to read files, quoted a word found only in `AGENTS.md` of a folder whose `CLAUDE.md` held `@AGENTS.md` alone. Where `CLAUDE.md` held a line of its own and no import, it named no word from `AGENTS.md` |
| Hook file (2.4.0) | `claude plugin validate` lists the three hooks from `hooks/claude-code.json`, and a headless session on Claude Code 2.1.332 received the rules from a copy loaded with `--plugin-dir` |
| `Workers` (2.8.1) | A session testing the rule handed a Haiku subagent one read-only search and a Sonnet subagent a version bump in three files with two tests. Both followed the checklist and reported evidence for each step, and the session's own check matched it. With this machine's plugins and MCP servers they used 90,208 and 90,600 tokens, almost all of it the context each loaded before its first step, so a small task costs less done by the session itself. That figure depends on the setup, so the rule names none |
| Output folder (2.2.0) | Its self-check passes on Windows. Sessions on Claude Code 2.1.332 on Windows used the right folder in a repo, a worktree (a plain file, a script and a subagent), an Orca folder workspace and a plain folder outside Orca, on Haiku, and in a repo on Opus 5.5 with a user `CLAUDE.md` still holding the old `Output` line. `Write` from a worktree into the repo's folder drew the hook's note. Unset, files stayed in the project. An earlier draft with one folder for all was kept by Haiku, Sonnet 5.5 and Opus 5.5, by file, script and subagent, and by an icon-extraction task like the one that left files at a drive root |

## Proven on Codex

| What | How it was seen |
|---|---|
| Install (2.6.0) | On `codex-cli` 0.172.0 on Windows, `codex plugin marketplace add` of a local folder read `.claude-plugin/marketplace.json`, and `codex plugin add kaizen@kaizen` installed the version of `.codex-plugin/plugin.json`. Adding it again after a version bump replaced the old copy |
| Skills (2.6.0) | `codex debug prompt-input` listed the eight skills as `kaizen:<name>` |
| Working rules (2.6.0) | A `codex exec` session, run with `--dangerously-bypass-hook-trust`, held the rules as a developer message equal to `hooks/rules.md` character for character. The hook ran in Windows PowerShell 5.1, with the session's folder as its working folder |
| Hook trust (2.6.0) | The `SessionStart` hook of `kaizen@kaizen` was trusted alone in the interactive `/hooks` screen; a `codex exec` session without the bypass flag then quoted the rules' heading and the `Workers` line. Before the trust, the same question got `NONE` |
| Install from GitHub (2.7.0) | With the local-folder marketplace removed, `codex plugin marketplace add rapidkaizen-cloud/kaizen` and `codex plugin add kaizen@kaizen` installed 2.7.0 and removed the 2.6.0 copy |
| Trust after an update (2.7.0) | After the update from 2.6.0 to 2.7.0, with `hooks/codex.json` and `hooks/rules.js` unchanged, a Codex worker started by Orca listed the skills but held no rules, while the hook's script run by hand printed them. Once the hook was trusted again in `/hooks`, a `codex exec` session without the bypass flag quoted the rules' heading and the `Workers` line |

## Proven on Antigravity

| What | How it was seen |
|---|---|
| Working rules | 2.1.0 installed from a folder on `agy` 1.3.3: a headless conversation received them once, before its first model call, and not again on its second turn |
| Output folder | An earlier draft with one folder for all, on `agy` 1.5.13 with Gemini 3.8 Flash Low: a plain file landed there; of two runs through a script, one left a copy outside after its three-minute limit |
| Marketplace check (2.4.0) | `agy plugin validate --strict` passes with no finding on `agy` 1.5.16 |
| Repo instructions (2.5.0) | On `agy` 1.5.16 a headless conversation, given a different word in each file, quoted the words of `AGENTS.md` and `GEMINI.md` and never the one of `CLAUDE.md` |

## Not yet verified

- **Every rebuilt skill.** `app-settle`, `design-settle`, `build-flow`, `docs-format`, `ui-build`, `db-ops` and `logic-build` at 1.0.0 have run in no session, on no model.
- **The 1.3.0 additions.** The `Corrections` and `Comments` working rules, the features table, the walk through one driver and the queue line for old copies were written on the maintainer's word from published practice of teams whose code is mostly written by agents, not from a miss seen in an app here, and have run in no session.
- **The 1.4.0 additions.** The one-sentence `Corrections` and `Comments` lines, the checks section of `logic-build`, the property-based test for money, stock and pay, the status-transitions row, and the run in [Check features on a schedule](../guide/scheduled-walk.md) have run in no session.
- **The 1.5.0 addition.** `ui-build` following `modern-web-guidance` in a web app has run in no session, on Claude Code or Antigravity.
- **The 1.6.0 router line.** No session has been seen loading `build-flow` from the rules' last line.
- **The 1.6.1 `Comments` clause.** No session has yet queued a shortcut's limit in place of a `shortcut:` comment another plugin asked for.
- **The 1.7.0 additions.** Typecheck and tests on the files a unit touched, the size limit, one way per task, the lint floor with its baseline, and the run in [Clean up on a schedule](../guide/scheduled-cleanup.md) have run in no session.
- **The 2.0.0 waiver in a repo's own rules.** No session has yet been seen giving way to a line of a repo's `AGENTS.md` or `CLAUDE.md` that changes a printed rule.
- **The 2.5.0 move to `AGENTS.md`.** `app-settle` writing `AGENTS.md` and a `CLAUDE.md` that imports it, and moving a `CLAUDE.md`'s own lines across, has run in no session; no session has yet been seen writing a new repo rule into `AGENTS.md` from the working rules' first line.
- **Loading by itself.** Whether a session loads a rule skill without being asked depends on the host listing its description; where it lists the name only, the working rules' last line names it.
- **The working rules as text.** How well a session keeps a rule nothing enforces has not been measured.
- **What a run costs.** Every figure in [Run on a Pro plan](../guide/pro-plan.md) was measured on the flow before 1.0.0.
- **`verify_pages.js` against a desktop build**: not yet attached to a WebView2 or Electron app.
- **`Quota` on a Pro plan.**
- **The 2.3.0 performance rules.** The index, key and RLS lines of `db-ops`, the performance sections of `logic-build` and `ui-build`, and the three checks they add — the index test, the query guard and the bundle budget — were written on the maintainer's word from published catalogs, not from a miss seen in an app here, and have run in no session.
- **An index for a query added later.** The index line of `db-ops` fires in the migration that adds a column, and its catalog test checks foreign keys only, so a filter, join or sort added later through `logic-build` on an existing column, with no migration, reaches neither. No app here has yet been seen missing such an index.
- **The 2.4.0 listing fields on Antigravity.** The logo, display name and suggested prompts were read by the validator only; the plugin is not submitted to Antigravity's marketplace.
- **The `Workers` rule in real work.** Outside the test above, no session has yet been seen handing a worker a checklist, picking Haiku or Sonnet, rerunning a check whose evidence was missing or contradicted the report, or, since 2.8.2, keeping a small task to itself.
- **The 2.10.0 design-skill floors.** `ui-build` and `design-settle` reading the floors of `unslop`, `impeccable` and `ui-ux-pro-max` over `DESIGN.md`, holding the stricter of two, correcting a line below one, recording an item the user keeps as waived, and printing the `Floor:` line have run in no session.
- **The 2.11.0 rules.** `ui-build` skipping the floors on a logic or data edit and reading only their copy items on a text edit, `build-flow` following `diagnosing-bugs` and `logic-build` holding a test to the anti-patterns of `tdd` have run in no session.
- **The 2.12.0 rules.** The `antislop` floor in `ui-build` and `design-settle`, its placeholder marking, the wider `tdd` bullet of `logic-build` and the failing-test-first order of `build-flow` have run in no session. That a denied `antislop` skill still shows in the skill list was checked on Claude Code only.
- **The 2.15.0 reference file.** `design-settle` offering references from the two lists, reading one published `DESIGN.md`, and drawing by `inspiration` or `1:1` have run in no session. On 2026-12-22 all 133 files the catalog lists answered, and so did the eleven official ones.
- **Codex beyond the first run.** Which change drops the hook's trust — the version, the install path or the move from a local folder to GitHub, all three in the one update seen; the hook's `command` on Linux and macOS (only run under Git Bash); an interactive session reading the rules; the output folder on Codex.
- **The 2.2.0 output folder** on Linux and macOS (only the hook command under `dash` and the path logic under Node's POSIX rules were run), in the Claude desktop app, in a workspace Orca created itself, and split per repo in a real Antigravity session. The `Write` note was seen on Haiku only.

## Related

- [How it works](../concepts/how-it-works.md)
- [Codex](../guide/codex.md)
- [Antigravity](../guide/antigravity.md)
