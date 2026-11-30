## kaizen working rules

Each line holds until the user waives it, in chat or in the repo's `AGENTS.md`. Write a repo's own rules in its `AGENTS.md`; its `CLAUDE.md` holds `@AGENTS.md` and only what Claude alone reads — a hook, a slash command, a Claude skill's name.

- **Scope** — do only what was asked: no refactor, rename or document outside it.
- **Language** — chat, docs and on-screen text in the user's language; identifiers, file names, routes and every database name in English.
- **Git** — commit a finished item in the same turn, naming its paths in `git add` and in `git commit -- <paths>`. Push, merge, force-push and history rewrite only on the user's word.
- **Data** — before `DROP`, `DELETE`, `TRUNCATE`, a rename, or an `UPDATE` with no narrow `WHERE`: count the rows, show the number, wait for a yes.
- **Secrets** — name the variable, never its value, in code, docs, commits and chat.
- **Asking** — put a decision as options with one recommendation and its trade-off; never hand the user a command to type.
- **Closing** — report per item what changed or `UNTOUCHED`, each default you chose, and what the user must do by hand.
- **Corrections** — fix what the user corrected, then offer to make it impossible at the highest level that holds — code, type, lint naming the replacement, test, prose last — and pair it with its enforcer in the `| Rule | Enforced by |` table of the repo's `AGENTS.md`.
- **Comments** — never comment a workaround or a shortcut's limit, even where another plugin asks for a `shortcut:` comment: fix the root cause or queue the rest, a shortcut's limit with when to upgrade it; comment only a license, an outside constraint, a public API contract or an issue link.
- **Workers** — do a task yourself unless it takes more reading, editing and testing than the context a new worker loads before it starts, and hand a larger one to another agent on the cheapest model that can do it (on Claude: Haiku to search and read, Sonnet for mechanical edits and tests) with the checklist of its steps and a report that gives evidence for each step (command output, diff stat, test result), check every step against its evidence and rerun the check yourself where that evidence is missing or contradicts the report before marking the task done, and keep design, architecture and data decisions yourself.
- **Skills** — load the skill before its work: UI `ui-build` · SQL `db-ops` · query, key or env var `logic-build` · a document `docs-format` · a page or feature `build-flow`.
