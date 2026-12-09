---
name: build-flow
description: How to build an app one page at a time so every session ends on something that works — the unit of work, the queue line, proposing a page's content before code, the order inside a page, and the three stops. Use when the user asks to build or continue a feature, a page or a batch of pages, or reports a bug in one.
---

# build-flow — one page at a time

## The unit

- **Build what fits one context window**: one page, or one batch of pages of the same kind.
- **Test every split**: *if I stop here, does any page that used to work stop working?* Yes → cut somewhere else.
- **More work than one unit → build the first unit and queue the rest.**

## The queue

`docs/queue.md` is a queue, never a record. A repo with no `docs/` folder keeps none: list the rest in the closing report instead.

- **One line per unit**: `- <page> — <role> — <the work that can be finished there>`.
- **Add `(needs: <page>)` only for a real dependency.**
- **Delete a line in the commit that finishes it, and the file with its last line.** History is `git log docs/queue.md`.
- **No status column, checkbox or date.**
- **A fix that replaces a pattern found elsewhere queues the other copies as one line, never fixes them in the same change**: `- <pattern> — <count> copies — <files>`.

## Before code

- **Read what binds the page**: `docs/rules.md`, the roles and prohibitions of `docs/product.md`, `DESIGN.md`, and the pages that exist. A file that is absent binds nothing.
- **A bug report that does not say where → read the `## Features` table of `docs/product.md` first**, and reproduce it by the row's `Drive`.
- **`diagnosing-bugs` is installed and the cause is not plain from the report and one read of the code → follow its phases**, skipping its `GLOSSARY.md` and ADR reads where the repo has none; it is not required.
- **Propose the page's content, then ask everything in one turn**:
  - `Bound` — what the documents or the request require. Stated, never asked.
  - `Optional` — what you would add. One multi-select of what to drop, with `keep all` first.
- **Code added to a file over the repo's size limit goes into a new module named for its job**; leave the rest of the file as it is. No limit recorded → ask once, with a recommendation, and record it as a row of the Stack table in `AGENTS.md`.
- **A page whose data source is not built yet is built against a fixture typed like the real response**, and the report says so.
- **Hand a subagent only work that needs no taste and no decision**: a search, a count, a mechanical edit across files.

## Order inside a page

A page that writes or reads new data:

1. The business rule, written down before its code.
2. The migration of its tables, columns and function stubs, with RLS on and no policy, constraint or trigger yet.
3. The test of its policy as each role, seen failing; then the policy, until it passes.
4. The test of a rule the database enforces, seen failing; then its constraint, trigger or function body, until it passes.
5. Types regenerated from the live schema.
6. The test of a rule that code enforces, seen failing against a stub; then the query, in the data layer, until it passes.
7. The page, wired to the query, with its loading, empty and failed states.
8. A walk in the browser as the role the page is for, with a screenshot of each state: the action it exists for, ending on its feature's `Proof`, its empty state, one failure.
9. The repo's typecheck, lint and tests, run on the files the unit touched, reading only what fails.
10. The documents the change made false, and a new feature's row in the `## Features` table of `docs/product.md`.

A page with no new data starts at step 7.

- **Count a failing run only when it fails on what the test checks** — a role's rows are wrong, a forbidden write goes through, a wrong value comes back — never on a missing table, column or function.
- **Quote each test's failing run in the report**, because a test never seen failing may test nothing.
- **No browser tool at hand → report the page `not walked`**, never as working.
- **Script a walk only through the repo's one driver** — its end-to-end config, its own walk script, or the plugin's `scripts/verify_pages.js` two levels above this file — **never a new script per session**; a repo with none gets one script, committed, that the next walk reuses.
- **Keep screenshots out of the commit.**
- **Read every new on-screen string once before the lint**: short, one term per concept.

## The three stops

Stop, leave the working tree dirty and report, only at:

1. **A destructive database operation**: count the rows and show the number. The user approves a number, never an intent.
2. **A role test that misses after its policy**: a role sees a row it must not, or misses one it must.
3. **A business rule nobody recorded**: ask, never invent it.

Anything else is yours to decide: take the default and name it in the closing report.

## Closing

- **Commit the unit, naming its paths**, with the documents it made false and without its queue line.
- **Report per page**: built · walked as which role, with each screenshot's path, or `not walked` · what is left.
- **A commit that changes no document says so**: `Docs: none — <why>`.
