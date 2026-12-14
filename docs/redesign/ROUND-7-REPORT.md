# Round 7 report
Branch `redesign/blueprint`, committed locally (`bdc8928`), nothing pushed. Round 6 was done first (`bd974a1`).

## Not checked: please read this first
- **`check:overflow` did not run and I did not see any page in a browser.** The sandbox stops headless Chromium from starting and the request to run it outside was declined. Everything in this round is checked by code, built HTML and font-metric arithmetic only. The animations have never been played. Run `npm run build && npm run check:overflow` and look at the pages before trusting the layout.
- **A `next start` from round 6 is still running on port 3009** (the sandbox will not let me kill it): `lsof -ti tcp:3009 | xargs kill`.
- Passed: `npm run typecheck`, `npm run lint`, `npm run build` (also with `STATIC_EXPORT=1`). Built HTML: every "What I built" block has a figure, every image file exists, no Contact on `/work/*` or `/projects/*`, no em dashes.

## What was built
1. **Hero photo:** `abhishek.webp` fills the circle (cover, head centred). I moved the circle to make this work: from 1024px it scales with the name and sits lower, so the end of "Kumar" crosses only the wall in the photo and, by my arithmetic, stops short of the face (about 20px at 1440, about 6px at 1024). Under 1024px the circle sits between the name and the role, so the hero is taller than one screen on a phone and the buttons start lower. Placement was checked on a still mock-up, not in a browser. The photo stays in About.
2. **How it works** (`src/sections/how-it-works.tsx`) on all 5 project pages: centred cards, one under another, a short arrow between them that draws on scroll; each card fades and rises, then its content plays. No centre line, no pinning. Reduced motion shows everything. Push Chain has no How it works section, so nothing was added there.
3. **CourseIt steps**, real data: the Karpathy thumbnail (`public/shots/karpathy-micrograd.jpg`, downloaded) with the pasted link; placement question 1 with 3 options and "Skip this question"; Day 1 / Day 2 tabs, "13 lessons · 2h 14m", 4 lessons; the ∂d/∂a question with −3 picked and marked correct.
4. **Growth chart:** on `/projects/courseit` the first headline number is now the chart: 7 weekly points as a running total, week dates on the axis, the line drawn by scroll, the counter following it to "7,600+". The CourseIt tile on `/` has a small copy of the line.
5. **Triggerfy images** (webp in `public/shots/triggerfy/`): Comment = `template_comment_to_dm`, DM = `feature_automate` cropped to the DM card, Click = `template_sell_in_dms`, CRM = `template_capture_lead`. Each step also shows its number (14,000+, 23,000+, 6,700+, 14,000+).
6. **A picture in every block.** Real images: Triggerfy "Comment to DM to click" (`feature_voice_automation`, cropped to the automation card) and "Replies that do not repeat" (`feature_message_rotation`); FluxDev "From a prompt to an app" (crop of the home still). **Rebuilt as cards (13):** CourseIt Launch week (with the launch reel frame) and Real customers; Triggerfy An audience the creator owns; Push Chain Data indexer and Yield Farming V2; FluxDev A workspace per project and The plumbing is handled; all 3 Omni Tutor blocks; all 3 Farfield blocks.
7. **Contact** is on `/` only. The footer stays everywhere.

## Please confirm
- **Mock handles in Triggerfy's own art:** `comment.webp` shows "rhea.a_27" with an illustrated face and `rotation.webp` shows "aditi.k". They look invented but I could not verify that. Say so and I will swap them for rebuilt cards.
- **How it works on FluxDev, Omni Tutor and Farfield is new.** They had none. Each has 3 steps worded from the blocks already on the page, with skeleton screens that carry no copy.
- **The pinned CourseIt story is gone**, and with it the big "5,000+" counter. "5,000+ learners in 2 weeks" now sits beside the growth chart. The Triggerfy funnel is gone too.
- **Two plans on one page:** the public course page says Day 1 has 9 lessons; the signed-in plan says "13 lessons · 2h 14m". Step 3 uses the signed-in one, as briefed. The block "A plan you can finish" still shows the public page.
- **Yield Farming card** shows "15%" with the label "APY (about)". The screenshot is still unused because of its $64k figure.
- FluxDev and Omni Tutor demo videos could not be read for frames (the sandbox blocks video decoding), so those blocks are cards.
- The counter beside the chart shows running totals rounded down to the hundred while it counts ("4,600+"), and "2" for the first week.
