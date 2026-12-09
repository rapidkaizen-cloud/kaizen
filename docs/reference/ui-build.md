# ui-build

The rules a session builds UI by: where a component comes from, its states, and how on-screen text is written.

| | |
|---|---|
| Kind | Skill — no command |
| Loads when | A session creates or edits a component, touches a styling value, or writes on-screen text |
| Reads | `DESIGN.md`, the shared component folder, for a visual change an installed design skill's part and the floor of each installed design skill, `modern-web-guidance` in a web app |
| Source | `skills/ui-build/SKILL.md` |

## What you will see

- **An existing component named for each element** before anything is built. A new one comes only when nothing fits, with what fails said — looking slightly different is not a reason.
- **Three states with every component**: a skeleton while loading, an empty state that says why and what to do next, a failure with its cause and a retry.
- **Short text.** Two words for an action, three for a name, one sentence of eight words for an explanation; one term per concept; a button that starts with a verb.
- **The repo's way, once.** A form, screen state or fetch is written the way the repo already does it; a second way is reported, never added.
- **Typecheck and lint run on the touched files** before the commit.

## Performance

- **Routes and heavy libraries load lazily**, only the parts used are imported, and third-party scripts load after the page is interactive.
- **A bundle size budget that fails the build**, asked once and recorded in the Stack table of `AGENTS.md`.
- **Images at their displayed size**, in WebP or AVIF with width and height set: lazy below the fold, the hero first. A loading skeleton takes the size of its content, so the page does not jump.
- **A long list is paginated or virtualized.**
- **Nothing keeps running after a component leaves**: intervals, listeners, subscriptions and polls stop, polling pauses in a hidden tab, and CPU-heavy work moves to a worker.

Further reading, not required: `react-best-practices` in [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) and [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) (MIT).

## Without a `DESIGN.md`

The session says so once, then builds from the tokens and components the repo already has, and writes no new styling value. A repo with no UI yet takes its values from you.

## Design skills

Where `impeccable`, `frontend-design` or `ui-ux-pro-max` is installed, the session reads only the part for the element it adds or restyles. None is required.

## Floors

A floor is the part of a design skill a built page passes or fails: what it rules out, or a threshold it sets. Where one is installed, the session reads its floor too. None is required.

A design skill's part and a floor are read only when a change adds or restyles something you see — a page, a component, layout, colour, type or motion — and not again while it is still in the session's context. Changing only on-screen text reads just the copy items: `unslop`'s copy list, and `antislop`'s questions on em dashes, generic call-to-action labels and buzzwords. Changing the logic or data inside a component reads none, which saves the tokens.

| Skill | Its floor | For example |
|---|---|---|
| [`unslop`](https://github.com/heydamir/unslop) | Its signs list, without the `Template look` group | Purple gradients, glows, emoji icons, uppercase tracked labels, `transition-all` |
| `impeccable` | The `Verify` and `Refuse` lists of its craft floor, and what its design hook reports after each edit | Text contrast, line length, letter-spacing floor, focus rings and other browser surfaces, gradient text, an eyebrow above a heading |
| `ui-ux-pro-max` | The `CRITICAL` and `HIGH` checks of its priority table; on native or mobile UI also its pre-delivery checklist | Touch targets, labelled icon buttons, no horizontal scroll, zoom left on, safe areas |
| [`antislop`](https://github.com/miqdadbadjuber/anti-slop) | The absolute questions of its delivery gate, four of its quality locks, and six items of its UI checklist | Em dashes in text, invented statistics and testimonials, controls that do nothing, generic call-to-action labels, more than three core colours and an accent |

- **A floor outranks `DESIGN.md`.** Nothing the session builds falls below one, even where `DESIGN.md` asks for it, because a look picked from too little research often does. A floor's suggested values, styles, fonts and directions never outrank `DESIGN.md`; only what it rules out does. `frontend-design` sets no floor.
- **Where two floors disagree, the stricter holds.**
- **Of `antislop`, only those lists are read, and none of its skills is run.** Its mode question, design read, pass/fail report and written reason per decision are not part of kaizen. Its hard gate calls itself absolute, so none of those items can be kept, the ban on em dashes in on-screen text included.
- **With `antislop` installed, invented data says it is a placeholder** on the page: a made-up number, name, row or quote.
- **A `DESIGN.md` line below a floor is corrected** in the same commit as the fix, and named at the close as a line you can cancel.
- **You can keep an item.** Say so after the session names it; it becomes a line under `## Do's and Don'ts` in `DESIGN.md` that marks it as waived, and no later session fixes it. An item its own skill calls a ban, such as impeccable's eyebrow, cannot be kept.
- **An item in code outside the change is reported** as a finding that names its skill, never fixed inside other work.
- **The close of a visual change counts what each floor caught**, in one line: `Floor: unslop 0 · impeccable 2 · ui-ux-pro-max 0 · antislop 0 · waived 1 (gradient hero on login)`.
- **No script, search or file writer of these skills runs.**

## Web guidance

Where `modern-web-guidance` is installed and the app is a web app, the session follows its guide for how a new component, or client-side CSS or JS, uses a browser feature — never to replace a component your repo or its library has, and never against `DESIGN.md`. It is not required: see [Install](../start/install.md#recommended-for-a-web-app).

## What it does not cover

- **Existing copy that breaks a rule.** It is reported as a finding, never rewritten inside other work.
- **The design itself.** `DESIGN.md` wins over every other source of taste but a floor, and [design-settle](design-settle.md) writes it.

The writing rules are adapted from the `better-writing` skill of [jakubkrehel/skills](https://github.com/jakubkrehel/skills) (MIT).

## Related

- [design-settle](design-settle.md)
- [build-flow](build-flow.md)
