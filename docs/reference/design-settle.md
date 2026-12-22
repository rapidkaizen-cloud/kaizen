# design-settle

One session that settles an app's visual direction: two frames to pick from, then `DESIGN.md` and one proving page.

| | |
|---|---|
| Kind | Skill — runs only when you ask |
| Run | `/kaizen:design-settle` |
| Reads | `AGENTS.md`, `docs/`, `DESIGN.md`, the styling files, the component folder, the routes, and the published `DESIGN.md` of the reference you pick |
| Writes | `DESIGN.md`, the styling files, the proving page and the shared components it needs, lines in `docs/queue.md` |
| Works in | `src/design-canvas/` — the frames and the check's screenshots, deleted at the close |
| Commits | Once, at the close. Never pushes, merges or opens a pull request |
| Source | `skills/design-settle/SKILL.md`, `scripts/verify_pages.js`, `scripts/audit_measure.js` |
| Self-check | `node scripts/verify_pages.js --selftest`, `python3 scripts/test_verify_pages.py`, `python3 scripts/test_audit_measure.py` |

## The block

Printed first, before anything is asked:

| Row | Holds |
|---|---|
| `Skill build` | The plugin version this session runs |
| `Model` | The model the session runs on |
| `Quota` | The `used` lines of `claude -p "/usage"`, on Claude Code; `not read` elsewhere. Read again at the close |
| `Documents`, `DESIGN.md`, `UI components` | What the repo holds. An absent file is a row that says so, never a stop |
| `Kind of app`, `Platform`, `Primary role` | The session's reading |
| `Design material` | The design skills installed, or `none` |

## Where it stops

1. **After its reading**, one sentence, for your correction.
2. **At the one round of questions**, two at most. What the documents already answer is not asked.
3. **At the two frames**: `A`, `B`, a mix, or neither. A mix is applied and shown again until you ratify it; `neither` gets one new pair. A pick or a mix that asks for an item below a floor is named with its fix before it is drawn, and the frames come with one line counting what each floor caught.

It does not stop while it writes `DESIGN.md`: each value the picked frame does not show is printed as one line with its basis, and a line you cancel is corrected in one edit.

## The reference

A reference is optional. The session offers two or three products that fit your app, or takes the one you name, and reads that product's published `DESIGN.md` instead of working from memory.

| Your app | Where the file comes from |
|---|---|
| One people work in: an ERP, a portal, a CRM | [`official-design-md`](https://github.com/VoltAgent/official-design-md), an index of files the companies publish themselves, Ant Design and Atlassian among them |
| A landing page, or a brand that index lacks | [`awesome-design-md`](https://github.com/VoltAgent/awesome-design-md), the free part of [getdesign.md](https://getdesign.md/): over 130 analyses of public websites, not official design systems |

You choose how close the result comes:

| | `inspiration` (recommended) | `1:1` |
|---|---|---|
| Taken from the file | Mood, colour direction, type character, density | The exact colours, type scale, spacing, radii and component shapes |
| Frames | A holds the reference, B another direction | Both hold it and differ in layout |

- **`1:1` copies a style, not a page.** Layout, navigation and content come from your app, because most of these files describe marketing pages.
- **What you said stays wins over the reference**, and so does a floor.
- **No logo, brand name or image is taken**, and a proprietary font is replaced by the closest free one.
- **In `1:1`, each value the file lacks or the session changed is printed** as one line you can cancel.
- **Nothing is installed.** The file is fetched to the system's temp folder with no account, and the site's command-line tool and MCP server are not used.
- **You can hand over a file of your own**, for example one from a paid getdesign.md plan.
- **A brand in neither list is said so**, with the closest entry offered. A file that cannot be fetched is reported as `reference not read`, and the session carries on.

## The frames

Two files, `frame-a.html` and `frame-b.html`, each opened in a browser by its path. They draw the proving page — the page the primary role uses most, unless you name another — with the app's real labels and rows, at both widths, as the platform's own apps look. They differ in structure: layout, navigation, density.

## Floors

A floor is the part of a design skill a drawn page passes or fails: what it rules out, or a threshold it sets. Where one is installed, the session reads its floor too. None is required.

| Skill | Its floor |
|---|---|
| [`unslop`](https://github.com/heydamir/unslop) | Its signs list, without the `Template look` group |
| `impeccable` | The `Verify` and `Refuse` lists of its craft floor, and what its design hook reports after each edit |
| `ui-ux-pro-max` | The `CRITICAL` and `HIGH` checks of its priority table; on native or mobile UI also its pre-delivery checklist |
| [`antislop`](https://github.com/miqdadbadjuber/anti-slop) | The absolute questions of its delivery gate, four of its quality locks, and six items of its UI checklist |

- **No frame falls below a floor you have not waived by name**, even where your answers or an existing `DESIGN.md` ask for it, because a look picked from too little research often does. A floor's suggested values, styles, fonts and directions never set your direction; only what it rules out does. `frontend-design` sets no floor.
- **Where two floors disagree, the stricter holds.**
- **Of `antislop`, only those lists are read, and none of its skills is run.** Its mode question, design read, pass/fail report and written reason per decision are not part of kaizen. Its hard gate calls itself absolute, so none of those items can be kept, the ban on em dashes in on-screen text included.
- **With `antislop` installed, invented data says it is a placeholder** on the page: a made-up number, name, row or quote.
- **A floor item about behaviour is checked on the proving page**, not on the two frames, which are static.
- **A line of an existing `DESIGN.md` below a floor is named with its fix** at the round of questions.
- **You can keep an item.** Say so after the session names it; `DESIGN.md` records it under `## Do's and Don'ts` as waived, and no later session fixes it. An item its own skill calls a ban, such as impeccable's eyebrow, cannot be kept.
- **The frames come with one line** counting what each floor caught: `Floor: unslop 0 · impeccable 2 · ui-ux-pro-max 0 · antislop 0 · waived 1 (gradient hero on login)`.

## The check

One run of `verify_pages.js` on the proving page, at the desktop breakpoint and the lowest supported width:

| Check | Fails on |
|---|---|
| `errors` | A console error or a page error |
| `fonts` | A font that failed to load |
| `axe` | A serious or critical accessibility violation |
| `contrast` | A text or non-text pair under its contrast floor |
| `motion` | An animation or a transition that still runs with reduced motion on |
| `overflow` | Horizontal overflow |
| `spacing` | An element whose margin, padding or gap is off the spacing tokens of `DESIGN.md` |

`spacing` reads the `spacing` tokens in the frontmatter of the `DESIGN.md` in the folder it runs from, and lists up to three offending elements under the summary line. Without that file or those tokens it reports `not verified`.

The script runs your installed Chrome headless on a temporary profile, and takes Playwright from the app repo's own `node_modules`. Where the repo has none, every check is reported `not verified` and nothing is installed. A desktop build is checked through its own `.exe`.

## What you can rely on

- **`DESIGN.md` holds only what you chose or let stand.** A value decided by nobody is `[needs verification]`.
- **It is never written from the existing code.**
- **Keeping everything as it is is a valid ending.**
- **One design file.** No second document, no staging folder.
- **No process the session did not start is stopped.**

## What it does not cover

- **The other pages.** Their layout is untouched; they are listed in `docs/queue.md` — in the report where the repo keeps no `docs/` — and restyled one per session.
- **An audit of the app as it is.**
- **A design skill.** `impeccable`, `frontend-design` and `ui-ux-pro-max` are read where installed; none is required, and none may write a file. Of `unslop`, only its signs list is read; of `antislop`, only its floor.

> [!WARNING]
> In an app that already has pages, the tokens reach every page the moment the styling files are written. The session says so at the frames.

## Related

- [Redesign the look](../guide/redesign.md)
- [Run on a Pro plan](../guide/pro-plan.md)
- [ui-build](ui-build.md)
