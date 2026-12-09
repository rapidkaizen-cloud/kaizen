---
name: ui-build
description: Rules for building or changing any UI — where a component comes from, the loading, empty and failed states, inputs that write, and how on-screen text is written. Use before creating or editing a component, touching a styling value, or writing any user-facing text.
---

# ui-build — components, states, copy

## Read first

- **Read `DESIGN.md` before any component.** It wins over every other source of taste, and only a floor of an installed design skill outranks it.
- **No `DESIGN.md` → say so once, then build from the tokens and components the repo already has**, and write no new styling value. A repo with no UI yet takes its values from the user.
- **A line of it marked `[needs verification]` → take the value from an existing component**, and name it at the close.
- **A design skill is installed (`impeccable`, `frontend-design`, `ui-ux-pro-max`) and the change adds or restyles a visible element → read only its part for that element.** None is required.
- **`modern-web-guidance` is installed and the app is a web app → follow its guide for how a new component, or client-side CSS or JS, uses a browser feature**; it never replaces a component the repo or its library has, and never overrules `DESIGN.md`. It is not required.
- **Read the shared component folder itself**, never a search for it.

## Floors of installed design skills

A floor is what a design skill rules out, or the threshold it sets, that a built page passes or fails; everything else in the skill is taste, which `DESIGN.md` outranks.

| Skill installed | Its floor, by path from its `SKILL.md` |
|---|---|
| `unslop` | `references/signs.md`, its `Template look` group excepted |
| `impeccable` | the `Verify` and `Refuse` sections of `reference/craft-floor.md`, and what its design hook reports after an edit where it runs, never its deferred end-of-session pass |
| `ui-ux-pro-max` | the `CRITICAL` and `HIGH` rows of the priority table in its `SKILL.md`; on native or mobile UI also the `Pre-Delivery Checklist` of `references/pro-rules.md`, its items that run a search or read another file excepted |
| `antislop` | under `## Delivery Gate (Mandatory)`: `Block 1: Hard Gate (absolute)`, its R-35 and R-37 questions excepted, each of the rest a ban; the R-11, R-15, R-16 and R-29 questions of `Block 4: Craftsmanship & Quality Locks`. In `../antislop-ui/SKILL.md`, the `UI Skill Checklist` items on decorative emoji, a pill above the H1, a coloured dot, invented numbers and rows, filler in fields and cells, and what empty, loading and error states say |

- **Read a floor, or a design skill's part, only when the change adds or restyles a visible element** — a page, a component, layout, colour, type or motion; an edit to logic or data inside an existing component reads none, and one still in context is not read again.
- **An edit to on-screen text alone reads only the copy items of the floors**: the `## Copy` group of `unslop`'s `references/signs.md`, and the R-02, R-15 and R-16 questions of `antislop`'s gate.
- **Build no element below a floor, even where `DESIGN.md` asks for it**; only what a floor rules out and the threshold it sets bind, never a value, style, font or direction it proposes.
- **Run none of their scripts, searches or file writers.**
- **Two floors disagree → hold the stricter.**
- **Read `antislop` only by the paths and headings its row names, in the host's plugin or skills folder, and never invoke its skills**, because its core stops the turn on a mode question and loads about 55 KB; its Design Read, PASS/FAIL report, audit files and written reason per decision are not taken.
- **`antislop` installed → mark every invented number, name, row or quote as a placeholder where the viewer sees it**, even where another floor asks it to look plausible.
- **A `DESIGN.md` line below a floor → build the fix, correct that line in the same commit, and name it at the close as a line the user can cancel.**
- **Keep an item below a floor only on the user's explicit word given after you named it, and record it under `## Do's and Don'ts` in `DESIGN.md` as one line that names it as waived**; an item its skill marks as a ban is never waived, and a waived item falls outside every rule of this section.
- **An item below a floor in code outside the change → a finding at the close that names its skill**, never fixed inside other work.
- **Close a change that adds or restyles a visible element with one line: the items each installed floor caught, then the waived items the change holds**, as `Floor: unslop 0 · impeccable 2 · ui-ux-pro-max 0 · antislop 0 · waived 1 (gradient hero on login)`.

## Where a component comes from

Before building, name the existing component that covers each element. Take the first source that fits:

1. **A component already in the repo.**
2. **The installed component library**: list its component directory before deciding it lacks something.
3. **A new component, only when nothing fits**: say what fails — looking slightly different is not a reason — follow the library's idiom, and say in its header which rule it holds.

- **Before writing a form, screen state or a fetch on a page, find how the repo already does it and do it that way**; a second way is a finding in the closing report, never new code.
- **Extract a visual pattern the second time it appears**, and add it to the design-system route where the repo has one.
- **Put every on-screen string in the one dictionary file** where the repo has one.

## States

Write these with the component, never after it.

- **Loading**: a skeleton of the result's shape and size; a spinner only for work with no shape.
- **Empty**: why it is empty and what to do next, ending on the one action. A filtered list names the query and offers the exit: `No results for "quarterly". Clear filters`.
- **Failed**: the message beside its cause, with a retry. It never disappears on its own.
- **Never park lasting information in an empty state.**

## Inputs that write

- **A date field writes only a complete, valid date.**
- **A paid or slow call fires on an explicit action**, never on blur or a keystroke.

## Performance

- **Lazy-load a route and a heavy library, import only the parts used, and load a third-party script after the page is interactive.**
- **Keep a bundle size budget that fails the build**, asked once and recorded in the Stack table of `AGENTS.md`.
- **Serve an image at its displayed size in WebP or AVIF, always with width and height**: lazy below the fold, the hero eager at high priority.
- **Paginate or virtualize a long list.**
- **Stop every interval, listener, subscription and poll on unmount**, pause polling while the tab is hidden, and move CPU-heavy work to a worker.

## Writing

Count words in the app's language.

| Kind | Where | Cap |
|---|---|---|
| Action | button, link, menu, tab | 2 words |
| Name | label, column header, badge, heading | 3 words |
| Explanation | helper, empty and error state, tooltip, toast, subtitle | 1 sentence, 8 words |

The body of a destructive confirmation may run two sentences.

- **One term per concept**, in the voice `DESIGN.md` records — neutral where it records none.
- **Address the reader as "you".**
- **Never assemble a sentence from fragments around a variable.**
- **A button label starts with a verb**, and a confirmation button repeats the consequence: `Delete project` / `Cancel`.
- **Link text names its destination.**
- **Sentence case everywhere.**
- **Label a toggle for its ON state.**
- **A placeholder is an example, never the label.**
- **Never write a state the screen already shows.**
- **An error is an instruction beside its field, phrased positively**: `Choose a password with at least 8 characters`, `Unable to save. Check your connection and try again.` No blame, no `Oops`, no exclamation mark.
- **Existing copy that breaks a rule is a finding**, never rewritten inside other work.

The writing rules are adapted from the `better-writing` skill of [jakubkrehel/skills](https://github.com/jakubkrehel/skills) (MIT).

## Before committing

- **Run the repo's typecheck and lint on the files you touched** and fix what they report, reading only the failures.
