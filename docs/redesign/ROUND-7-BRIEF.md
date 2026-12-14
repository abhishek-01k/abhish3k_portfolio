# Round 7: How it works, real images, growth chart, hero photo

Do this **after round 6** (Work and Projects split). If round 6 is not done yet, do round 6 first. Same rules: facts only from FACTS.md and COURSEIT-EXAMPLE.md, no em dashes, port 3009, commit on `redesign/blueprint`, do not push.

## 1. Hero photo
Put `public/brand/abhishek.webp` inside the circle on the right of the hero. It should fill the circle (object-fit: cover, face centred), at the circle's full size, at every width. Keep the photo in About as well.

## 2. "How it works" on every project page
The centre line looks bad. Redo it on all project pages (CourseIt, Triggerfy and the others; Push Chain's work page too if it has one):
- Steps sit **in the centre** of the page, one under another, each in a centred card.
- Drop the long centre line. Use a short connector (arrow or dot) between cards that draws in on scroll.
- Each card animates in as you scroll (fade and rise, then its content plays). Respect `prefers-reduced-motion`.

## 3. CourseIt How it works, with real data (COURSEIT-EXAMPLE.md, "Logged-in data")
Steps, each showing real UI rebuilt in the Blueprint style:
1. **Paste a YouTube link:** the real Karpathy video thumbnail (download it to `public/shots/karpathy-micrograd.jpg`).
2. **Placement test:** the real question 1 with its 3 options and "Skip this question".
3. **Daily plan:** Day 1 / Day 2 tabs, "13 lessons · 2h 14m", the first 4 real lessons.
4. **Lesson quiz:** the real ∂d/∂a question, with −3 picked and marked correct.

## 4. Learner growth chart (CourseIt)
Wherever "7,600+ learners" is the main number on `/projects/courseit` (and the CourseIt tile if there is room), add a line chart of **total learners over time**, using the weekly numbers in FACTS.md "CourseIt learner growth" (running total). The line **draws as you scroll** (ScrollTrigger scrub), and the counter beside it counts up with it, ending at "7,600+". Axis labels are the week dates. No made-up points.

## 5. Triggerfy real images
Use Triggerfy's own product images from `~/Desktop/projects/triggerfy/triggerfy-web/public/`:
- Comment → DM: `templates/template_comment_to_dm.png`
- Other steps: pick from `templates/` (capture_lead, follow_up, sell_in_dms, story_to_lead, grow_followers) and `features/` (automate, smart_automation, message_rotation, brand_report, community).
Map them onto the Triggerfy How it works steps **Comment → DM → Click → CRM**, one image per step. Convert to webp in `public/shots/triggerfy/`. If no image fits "Click" or "CRM", rebuild that one as a small UI card with the real FACTS numbers (6,700+ clicks, 14,000+ contacts). Never show real people's handles or names.

## 6. Images in every "What I built" block
On every project page, **every** "What I built" block gets an image: a screenshot, product image or rebuilt UI card. No block is left as text only. Use what already exists in `public/shots/`, `docs/redesign/assets/` and the project folders; list any block you had to rebuild as a card.

## 7. Contact only on the landing page
Remove the Contact section from all `/projects/*` and `/work/*` pages. Keep the footer. Contact stays on `/`.

## Checks
typecheck, lint, build, `check:overflow` on `/`, `/work/push-chain` and every `/projects/*` page at 1440, 1024, 768, 390, 360. Write `docs/redesign/ROUND-7-REPORT.md` (under 30 lines).
