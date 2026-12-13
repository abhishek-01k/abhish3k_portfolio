# Build report: REV D

Branch `redesign/blueprint`. Nothing pushed, no PR, `main` untouched.

## Commits
| Commit | What |
|---|---|
| `88f4653` | Logos in `public/brand`, screenshots and stills in `public/shots` |
| `7eb2da8` | New page order, About, Work timeline, case-study openers, Instagram block, icons, footer, overflow fixes, wins click fix |
| `faac18d` | `scripts/check-overflow.mjs`, `npm run check:overflow`, Playwright as a dev dependency |
| `f6dc418` | Frames REV C and REV D, briefs, updated FACTS.md |

The `src` work is one commit, not one per step: it was already one uncommitted working tree when I picked this up.

## Files
New: `src/sections/{about,work-intro,footer}.tsx`, `src/components/media.tsx` (Logo, Shot, CaseHeader), `src/components/icons/` (brand, line). Changed: every other section, `blueprint.tsx` (SectionHeader, Fit), `top-bar.tsx`, `constants.ts`, `motion.ts`, `globals.css`, `page.tsx`.

## Checks
- `npm run typecheck`, `npm run lint`, `npm run build`: pass.
- `npm run check:overflow`: pass, output below. It also passes at 1920, 1100, 900, 700, 600, 480, 360 and 320.
```
ok   1440px motion            ok   1440px reduced motion
ok   1280px motion            ok   1280px reduced motion
ok   1024px motion            ok   1024px reduced motion
ok   800px motion             ok   800px reduced motion
ok   390px motion             ok   390px reduced motion
No overflow at any width.
```
- No em dashes in `src`. Every number in the production HTML is in FACTS.md, apart from section indices, FIG labels, callouts 1 to 6, the © year and the live clock.
- I looked at full-page screenshots at 1440 and 390, top to bottom. They were taken with reduced motion on, so they show every section's final state; nothing was hidden. I did not watch the animations play in this pass.

## How the overflow fix works
Big numbers go through one `Fit` component: the box is a size container (`min-width: 0`), the text is sized in `cqi` from its character count inside a `clamp()`, and it never wraps. The Instagram trio stacks to one column when its column is under 400px. Win cards are on a fixed leash, so they stay inside the viewport.

## Differences from REV D
- Fit sizes are conservative, so some numbers are smaller than in the frames: the About fact cards and the pipeline box words most of all.
- Triggerfy logo: the live site uses the same PNG as the repo, shown in a circle and zoomed. The site now does the same.
- Reel thumbnails are the reels' covers; the Push Chain gallery is explorer, rewards, wallet; FluxDev shows its name with no logo; no CONFIRM tag is shown.
- The "animation plays here" tags are gone, since the animations themselves sit under the screenshots.
- The CourseIt and Triggerfy openers link to their sites; those URLs are not in FACTS.md.
- Contact keeps the Bangalore time and adds an Instagram link. LinkedIn has no icon (not in simple-icons).
- The Work timeline rows go to one line at 1280px and wider, and stack below that.

## Still open
- The overflow script needs Playwright's Chromium (`npx playwright install chromium --only-shell`). That command hung here, so I unpacked the browser by hand into `node_modules/.cache/ms-playwright`; the script uses that folder when it exists.
- The journey chart's spike order and baseline are still illustrative, with no note in production.
- `public/projects`, `public/skill_balls` and `public/recommenders` still hold about 85 MB of old media that nothing uses.
- Not checked: Safari, Firefox, a real phone.
- The site is running at http://localhost:3008 (production build).
