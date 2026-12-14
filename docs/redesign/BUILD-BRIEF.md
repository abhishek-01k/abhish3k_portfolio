# Build brief: Blueprint redesign of abhish3k.xyz

Build the approved design into this Next.js repo. You are on branch `redesign/blueprint`. Commit to this branch after each milestone. **Never push, never merge, never touch `main`.** Claude reviews, pushes and opens the PR.

## Inputs (read all first)
- `docs/redesign/frames-rev-b.html`: the approved frames (REV B). Match them.
- `docs/redesign/declutter-rules.md`: text limits. They are hard rules.
- `docs/redesign/FACTS.md`: the only numbers allowed. CONFIRM items live as constants so the owner can update them in one place.

## Stack (already in the repo, keep it)
Next.js 16 App Router, React 19, Tailwind v4, framer-motion, lenis. Add `gsap` (with ScrollTrigger) for the pinned scenes. Fonts via `next/font/google`: Bricolage Grotesque, Instrument Serif (italic), JetBrains Mono. Remove code and deps the new site no longer uses (matter-js, the ASCII hero, the preloader, the reel frame) only once nothing imports them.

## Design system
Tokens in `globals.css`: paper `#F5F4EF`, ink `#0E1530`, blue `#1F3FD1`, grid `#D9DDF0`, tint `#E1E6FA`, dark blue `#162C9A`. No other colours, no dark mode, no glow. 32px grid background with a heavier line every 4 cells. Light theme only.

## Milestones (commit after each)
1. **Foundation**: tokens, fonts, grid background, fixed top bar (site name, Work, Journey, Wins, Contact), Lenis smooth scroll, reduced-motion handling. Rewrite `src/config/constants.ts` to the facts in FACTS.md and delete the unverified content listed there.
2. **Hero (F1)**: name letters snap onto the grid, construction circle draws, grid cells tint under the cursor, role, proof line, two buttons, roles pill.
3. **CourseIt (F2 + F3)**: pinned 4-state scroll story ending on the counter, then the pipeline diagram with Detail A.
4. **Push Chain (F4)**: horizontal pinned gallery, one marquee.
5. **Triggerfy (F5)** and **Building in public (F6)**: funnel animation; growth line plotting with 3 post cards. Placeholders for CONFIRM items render as small dashed boxes only in development; in production hide them.
6. **Projects (F7), Wins (F8), Contact (F9)**: bento tiles, draggable index cards (framer-motion drag is enough), Let's talk, email, links, Bangalore time.
7. **Mobile + polish**: match M1/M2, check 390px, update metadata, OG and Twitter images to the new look and facts, sitemap stays.

## Must pass before you finish
- `npm run build`, `npm run typecheck` and `npm run lint` all pass.
- Every page works with JavaScript animations off (prefers-reduced-motion): content visible, nothing stuck hidden.
- No number on the site that is not in FACTS.md.
- No em dashes in any copy.

## When done
Write `docs/redesign/BUILD-REPORT.md`: what you built per milestone, commits, anything not done, deviations from the frames and why, and how to run it. Then stop.
