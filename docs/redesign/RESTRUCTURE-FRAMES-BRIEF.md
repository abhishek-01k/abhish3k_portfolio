# Frames brief: show the new page structure before any coding

**Do not edit anything in `src/`. Do not commit, push or open a PR.** This step makes a static mockup only, for Abhishek to approve.

## What to make
Make one self-contained file, `docs/redesign/frames-rev-c.html` (static HTML and CSS, Google Fonts allowed, no build step). Base it on the approved look in `docs/redesign/frames-rev-b.html`: the Blueprint palette, 32px grid, Bricolage Grotesque, Instrument Serif italic, JetBrains Mono, and FIG labels.

It must show the **full homepage top to bottom in the new order**, as described in `docs/redesign/RESTRUCTURE-BRIEF.md` (read it; it holds the order, the copy and the timeline data):

1. Sticky nav: `About · Work · Projects · Journey · Wins · Contact`
2. **00 Hero** (as now)
3. **01 About** (new): 2 sentences, 4 quick facts, "What I do" in 3 items, a stack strip
4. **02 Work**: the experience timeline (CourseIt, Triggerfy, Push Chain), then the 3 case-study openers. Each opener has a label, the name, one plain line on what it is, and role · dates. Below each opener, show a muted placeholder box labelled with the animation that will play there (for example "CourseIt playlist → course animation"). Don't rebuild the animations.
5. **03 Projects**: 3 cards (FluxDev, Omni Tutor, Farfield)
6. **04 Building in public**: chart placeholder plus the 4 top-post numbers
7. **05 Wins**
8. **06 Contact** and the footer

Every section uses the same header pattern: a mono index, the name, and an optional italic subtitle.

At the bottom of the file, add a **mobile strip**: About, the Work timeline and one case-study opener at 390px wide, side by side.

## Rules
- Use only numbers from `docs/redesign/FACTS.md`. No em dashes. Keep the text short (`docs/redesign/declutter-rules.md`).
- Make it something to look at, not a wireframe: it should look like the real site.

## When done
Write `docs/redesign/RESTRUCTURE-FRAMES-REPORT.md` (under 20 lines): what's in the frames, any choices you made, and open questions. Write the HTML first and the report last.
