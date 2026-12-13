# Build report: Blueprint redesign

Branch `redesign/blueprint`, 7 milestone commits plus this report. Nothing pushed, `main` untouched.

## Read this first
**Nobody has looked at the built page yet, including me.** Screenshots were not available in this session, so I verified by measuring the rendered DOM at 1440×900, 1280×680, 1024×768 and 390×844, and by stepping the scroll scenes. The one thing I saw with my own eyes is the Open Graph image, which renders correctly. Spacing, visual balance and how the motion feels still need a human pass before the PR.

## Must-pass checks
| Check | Result |
|---|---|
| `npm run build` | passes (also with `STATIC_EXPORT=1`) |
| `npm run typecheck` | passes |
| `npm run lint` | passes |
| Content visible without animations | The production HTML with all scripts removed lays out fully at 1440 and 390: no section hidden, no horizontal overflow. All GSAP scenes sit inside `matchMedia("(prefers-reduced-motion: no-preference)")` and hero motion is CSS behind the same media query. I did not test with the OS reduced-motion setting itself. |
| No number outside FACTS.md | Extracted every number from the production HTML; all are in FACTS.md. The only others are drawing annotations (FIG. 01 to 09, callouts 1 to 6) and the live clock. |
| No em dashes | none in `src`, README or the rendered HTML |
| Placeholders hidden in production | 0 `NEEDS` boxes in the production build, 15 in development |

## Commits
| Commit | Milestone |
|---|---|
| `6694eb3` | 1. Foundation: tokens, fonts, grid, top bar, Lenis + GSAP, facts in `constants.ts`, old sections and deps removed |
| `4096bbd` | 2. Hero (F1) |
| `4e7f5a5` | 3. CourseIt story (F2) and pipeline (F3) |
| `af99bbc` | 4. Push Chain gallery (F4) |
| `38158bd` | 5. Triggerfy (F5) and Building in public (F6) |
| `be31bd7` | 6. Projects (F7), Wins (F8), Contact (F9) |
| `1ed727d` | 7. Mobile and polish: OG images, README, pnpm lockfile |

## What was built
1. **Foundation.** Six colour tokens in `globals.css` (`@theme`), light only. Body carries the 32px grid with a 2px line every 4 cells. Fonts through `next/font/google`. Fixed top bar with the site name and four links; the active link follows the scroll. Lenis runs on the GSAP ticker and is off under reduced motion. `src/config/constants.ts` rewritten to FACTS.md, with a `CONFIRM` block.
2. **Hero.** Letters drop in three 32px steps as blue outlines, then fill. Construction circle plots itself. Grid cells and a crosshair follow the mouse and rest on the circle centre. Role, proof line, two magnetic buttons, roles pill.
3. **CourseIt.** Pinned below the top bar, scrubbed over about 3 screens: link types, input docks, lesson rows outline then fill, quiz / daily plan / placement test, then the product steps back to dashed outlines and the counter runs to 5,000+ with its dimension line and 3 stats. Then the six-box pipeline with numbered callouts, one dimension line, Detail A and the 99% stat.
4. **Push Chain.** Pinned; vertical scroll moves five cards sideways, progress bar underneath, and the page's only marquee, which skews with scroll velocity.
5. **Triggerfy and journey.** Funnel steps appear in order with a packet crossing each connector. The growth line plots in steps with a crosshair pen while the chart scrolls through; the 86.7k, 54k and 9k cards land on their spikes; the follower count runs up.
6. **Projects, wins, contact.** Three bento tiles that link out. Six-slot wall of index cards, draggable and throwable with a mouse. "Let's talk", email, three links, live Bangalore time, roles pill.
7. **Mobile and polish.** Layouts follow M1 / M2 at 390px. OG and Twitter cards redrawn. Metadata and JSON-LD use the new facts.

## CONFIRM items (all in `CONFIRM` in `src/config/constants.ts`)
| Item | Current behaviour |
|---|---|
| CourseIt learners today (7,200+) | Hidden. Set `show: true` and it replaces the "1,219 learners, biggest day" stat. |
| Triggerfy usage numbers | Hidden. Set `show: true` and three stats appear under the funnel (23,000+ DMs sent, 14,000+ contacts captured, 6,700+ link clicks). |
| LinkedIn followers | Shown as 960, the 27 Nov value. Update the number. |
| Instagram reel views, Instagram followers, Threads | `null`. Set a string and a card appears next to the follower count (the row never exceeds 3 stats). |

## Deviations from the frames, and why
- **Sub-pages removed.** `/projects`, `/projects/[name]` and `/experience` are deleted. They were built from the old content, which is full of numbers and claims not in FACTS.md. The sitemap file stays but now lists only the home page. Old URLs will 404; say if you want redirects.
- **No screenshots.** The frames have `NEEDS: screenshot` boxes. The repo has old screenshots, but they are dark-themed and show numbers that are not in FACTS.md (the yield farming one shows a TVL of about $64k against the "$16M+ at peak" claim). I left them out, so in production the Push Chain cards and project tiles are text only.
- **783 is gone.** The frames show "783 → 960" followers, but 783 is not in FACTS.md. The site shows 960 only.
- **Triggerfy has no numbers** until the owner confirms they can be public.
- **Top bar.** Opaque paper with an ink rule, because content scrolls under it. On mobile it shows the four links instead of a menu icon; they fit at 390px.
- **Roles pill** sits inside the hero and contact sections, not in the fixed bar.
- **No loader state.** F1 state 1 was a loader; the brief removes the preloader, so the name animation starts on load.
- **No custom cursor.** The native cursor stays. The hero has the crosshair and tinted cells; the "Visit" and "drag" cursors from the frames are replaced by hover and grab states.
- **CourseIt lesson rows, quiz and funnel screens are skeleton bars**, as in the frames, since there is no confirmed course example.
- **Mobile CourseIt** drops the placement test pane.
- **Wins.** Cards drag with a mouse only; on touch, dragging would block page scrolling. 4 confirmed cards show in production; the 2 placeholder cards are development only.
- **Journey chart.** Spike heights are to scale, but the left-to-right order and the baseline are still illustrative, and in production there is no note saying so. This is the item I would least like to ship unreviewed. On mobile the three cards sit under the chart instead of on it.
- **Section order** follows the frames, so the top bar highlights Work again at the projects section, after Journey.
- **Secondary text** is ink at 70% opacity, as in the approved frames. It is the same hue but not one of the six token values.
- **Links not in FACTS.md:** GitHub, LinkedIn and X URLs, and the Omni Tutor and Farfield links, are carried over from the old constants. Please confirm them.
- **Open Graph fonts** are fetched from Google Fonts at build time; if that fails the image still builds with a fallback font.

## Removed
- Code: all old modules (home, work, wins wall, changelog, manifesto, skill game, testimonials, footer), the preloader, ASCII hero, reel frame, custom cursor, scroll progress, shadcn button, `components.json`.
- Dependencies: `matter-js`, `@types/matter-js`, `radix-ui`, `shadcn`, `lucide-react`, `class-variance-authority`, `tw-animate-css`. Added `gsap` 3.15.1.
- Content: present-tense Push Chain role, TreeHacks / ETHGlobal / Tavastra achievements, picsum images and its `next.config` entry, the Gmail address, all testimonials, the resume link.

## Not done / open
- No visual review, no Safari or Firefox, no real phone, no OS-level reduced-motion run.
- Pinned scenes are tight on viewports shorter than about 640px.
- `public/` still holds the old media (about 85 MB: project videos, skill icons, recommender photos). Nothing references it; I did not delete it.
- `pnpm-lock.yaml` was regenerated with `pnpm install --lockfile-only` so it matches `package.json`. The diff is large; worth a glance if the deploy uses pnpm.
- `.github/workflows/preview-pages.yml` is unchanged and still triggers on the old branch name.
- `reel/` is untouched.

## How to run
```bash
npm install
npm run dev          # http://localhost:3000, NEEDS boxes visible
npm run build && npm run start   # production, NEEDS boxes hidden
npm run typecheck && npm run lint
```
If styles look stale in `npm run dev` after editing `globals.css`, stop the server, delete `.next` and start again; hot reload of that file was unreliable in this environment.
