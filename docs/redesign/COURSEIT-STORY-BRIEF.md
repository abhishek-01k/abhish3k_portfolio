# CourseIt "How it works": bring back the one-frame story, with real data

Abhishek liked the earlier version: ONE app frame that plays the whole process as you scroll (paste a link, the course builds, lessons appear...). Round 7 replaced it with static step cards. Bring that style back, filled with the real data.

## Build
- Start from the old component: `git show bdc8928^:src/sections/courseit-story.tsx` (and whatever it imported). Replace the CourseIt step cards (`src/sections/how-courseit.tsx`) with it on `/projects/courseit`. Keep the section title "How it works".
- One browser-style frame, pinned on desktop (ScrollTrigger scrub), with a short caption/step label beside it that changes per scene. Scenes, all inside the same frame:
  1. A YouTube link is typed/pasted into the input (`youtube.com/watch?v=VMj-3S1tku0`) and "Build course" is pressed.
  2. The real thumbnail `public/shots/karpathy-micrograd.jpg` appears with title "The spelled-out intro to neural networks and backpropagation: building micrograd" · Andrej Karpathy · 14 lessons · 2h 26m.
  3. The lesson rows build in one by one (real titles + durations, at least the first 6, from COURSEIT-EXAMPLE.md / the lesson list in the round 7 data).
  4. Placement test: the real question 1 and its 3 options; one is chosen, then "Skip this question"-style skip of known lessons (a few lesson rows tick off).
  5. Daily plan: Day 1 / Day 2 tabs, "13 lessons · 2h 14m".
  6. Lesson quiz: the ∂d/∂a question, −3 picked, marked correct.
- Under 768px: no pinning; the scenes play one after another as the frame scrolls into view (or stack as small frames), same data.
- `prefers-reduced-motion`: show the final state of each scene, stacked.
- Keep the growth chart and everything else on the page as is. Other projects keep their centred step cards.

## Rules
Real data only (COURSEIT-EXAMPLE.md). No em dashes. Don't push or open a PR. Don't start servers.

## Done
typecheck, lint, build pass. Commit on `redesign/blueprint`. Write `docs/redesign/COURSEIT-STORY-REPORT.md` (under 12 lines).
