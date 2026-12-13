# Build brief: turn the approved REV D frames into the site

Abhishek approved `docs/redesign/frames-rev-d.html`. Build it into the Next.js site on branch `redesign/blueprint`. Commit locally after each step with clear messages. **Do not push, do not open a PR, do not touch main.**

Follow `docs/redesign/RESTRUCTURE-BRIEF.md` for the order, nav and section headers (ignore its "Wait" line: the frames are approved now), and follow REV D for logos, screenshots, icons and the Instagram block. Keep the existing animations: CourseIt story, pipeline, Push Chain gallery, Triggerfy funnel, journey line and wins. They now sit below the context openers, as the frames show.

## Assets
Move `docs/redesign/assets/*` to `public/brand/` (logos) and `public/shots/` (screenshots and stills), and use `next/image`. Inline the simple-icons SVGs as small React components in `src/components/icons/`.

Decisions on your open questions:
1. Triggerfy logo: use the mark that is live on triggerfy.xyz now (the round one). Use the repo PNG only if you can't get the live one.
2. Reel thumbnails: use each reel's `upload/cover.png`.
3. Push Chain gallery: replace the yield farming shot with `public/projects/Push_Rewards.png`, so the gallery is explorer, rewards and wallet. Don't show the $64k screenshot.
4. FluxDev: no logo, so use a clean text wordmark (no "NEEDS" tag).
5. Triggerfy role: keep `CONFIRM.triggerfyRole = "Builder"` in constants, and don't show the dashed CONFIRM tag on the site.

## Must fix: numbers spill out of their boxes
Abhishek saw big numbers overflow their cards (for example "6,900+" and "8,000+" in the Instagram block, the LinkedIn post stats, and the NVIDIA win card at the right edge). Fix it everywhere, not only those:
- Big stat numbers use a `clamp()` size tied to their container (container query units such as `cqi`, or a fit-text approach). Cards get `min-width: 0`, and the text never wraps mid-number (`white-space: nowrap`).
- The Instagram trio stacks to one column when the cards get too narrow.
- The wins wall must stay inside the viewport at every width.
- **Test:** add `scripts/check-overflow.mjs` (Playwright, already installable) that opens the built page at widths 1440, 1280, 1024, 800, 390 and fails if any element inside a card or stat box has `scrollWidth > clientWidth + 1`, or if any element sticks out past the viewport. Run it and make it pass.

## Done when
1. `npm run typecheck`, `npm run lint` and `npm run build` pass, and `node scripts/check-overflow.mjs` passes.
2. No em dashes in `src`, and no number that is not in FACTS.md or constants.
3. You looked at the page yourself at 1440 and 390 (`npx next start -p 3008`), top to bottom, and it matches REV D.
4. `prefers-reduced-motion` still shows every section's final state.
5. Write `docs/redesign/BUILD-REV-D-REPORT.md` (under 40 lines): commits, files changed, the overflow check output, anything that differs from REV D, and what's still open. Commit it last.
