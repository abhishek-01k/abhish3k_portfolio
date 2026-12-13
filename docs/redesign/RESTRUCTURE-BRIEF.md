# Restructure brief: give the page a clear order

> **Wait:** do this only after Abhishek approves `frames-rev-c.html`.

Branch: `redesign/blueprint` (already checked out). Commit locally after each step. **Do not push, do not open a PR, do not touch main.**

## The problem
The page goes from the hero straight into an animated CourseIt story. A visitor has no idea what CourseIt is or who Abhishek is. The page needs the structure a portfolio normally has, like the original abhish3k.xyz: Hero, About, Work, Projects, then the rest.

Keep the Blueprint look (palette, grid, fonts, FIG labels, animations). This is about **order and context**, not a new design. Keep the text short: one idea per screen (`docs/redesign/declutter-rules.md`). Every number must come from `docs/redesign/FACTS.md` or `src/config/constants.ts`, and use no em dashes.

## New page order (`src/app/page.tsx`)
| # | Section | What it does |
|---|---|---|
| 00 | **Hero** | keep as is |
| 01 | **About** (new, `id="about"`) | Who he is in 2 short sentences: a software engineer who builds full-stack and AI products, 4 years at Push Chain, now building CourseIt and Triggerfy. Then a row of 4 quick facts: B.Tech DTU · 4 years at Push Chain · 10x hackathon winner · Bangalore. Then a "What I do" row of 3 items (Full-stack, AI products, On-chain), each with a 4 to 6 word line. Then a small stack strip in plain mono text (Next.js, TypeScript, Node/Fastify, PostgreSQL, Python, LangGraph, GCP, Solidity). No photo unless one already exists in `public/`. |
| 02 | **Work** (`id="work"`) | Starts with an **experience timeline overview**: 3 rows (CourseIt, Triggerfy, Push Chain). Each row shows the name, role, dates, a plain one-line description of what the company does, and one stat. Clicking a row scrolls to its case study. Then the case studies follow in this order: CourseIt (`CourseItStory` + `Pipeline`), Triggerfy, Push Chain (`PushGallery`). |
| 03 | **Projects** (`id="projects"`) | the current `Projects` section ("More builds") |
| 04 | **Building in public** (`id="journey"`) | the current `Journey` section |
| 05 | **Wins** (`id="wins"`) | the current `Wins` section |
| 06 | **Contact** (`id="contact"`) + a small footer | footer: name, copyright year, links, "Back to top" |

Timeline data (from FACTS.md):
- CourseIt: Co-founder & Lead Engineer, Oct 2026 to now. Turns any YouTube playlist into a structured course with quizzes. Stat: 5,000+ learners in 2 weeks.
- Triggerfy: role is not in FACTS.md, so add `CONFIRM.triggerfyRole` to constants (default "Builder"). Sep 2026 to now. Turns Instagram comments into DMs, contacts and sales. Stat: none unless `CONFIRM` shows the usage numbers; show the stack instead.
- Push Chain: Software Engineer, Jul 2022 to Jul 2026. Web3 communication protocol. Stat: $16M+ held at peak.

## Every case study opens with context first
Before any animation, each case study (CourseIt, Triggerfy, Push Chain) gets the same header block:
- a small label: `02.1 / Work`, `02.2 / Work`, `02.3 / Work`
- the name, big
- **one plain line saying what it is** (for example "CourseIt turns any YouTube playlist into a structured course in about a minute.")
- role · dates · a link to the live site if one is in constants

The pinned CourseIt animation starts only after this block.

## Consistent section headers
Every top-level section starts with the same header pattern: a mono index (`01`, `02`...), the section name, and an optional one-line italic subtitle. Reuse one `SectionHeader` component everywhere.

## Nav
`About · Work · Projects · Journey · Wins · Contact`. Highlight the active section on scroll (this already exists; extend it).

## Done when
1. `npm run typecheck`, `npm run lint` and `npm run build` all pass.
2. No em dashes in `src`, and no number that is not in FACTS.md or constants.
3. You opened the page yourself (`npx next start -p 3008`) and checked it at 1440px and 390px wide. Read the page top to bottom: a stranger should know who he is and what CourseIt is **before** the CourseIt animation starts.
4. Write `docs/redesign/RESTRUCTURE-REPORT.md`: the new order, files changed, anything you could not do, and the new CONFIRM keys. Keep it under 40 lines. Commit it last.
