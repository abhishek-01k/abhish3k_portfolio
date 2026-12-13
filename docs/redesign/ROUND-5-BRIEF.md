# Round 5 brief: project pages, work tiles, real CourseIt example, more wins, mobile

Branch `redesign/blueprint`. Commit locally after each numbered step. **Do not push, do not open a PR, do not touch main.** Same Blueprint look and the same rules: numbers only from `docs/redesign/FACTS.md` or `src/config/constants.ts`, no em dashes, short text (one idea per screen).

If `docs/redesign/FIT-FIX-BRIEF.md` isn't done yet (there's no `FIT-FIX-REPORT.md`), do it first as step 0.

## 1. A page for each project (`/work/[slug]`)
Make a static route `src/app/work/[slug]/page.tsx` with `generateStaticParams`, metadata and an OG image, driven by one data file, `src/config/work.ts`. Slugs: `courseit`, `triggerfy`, `push-chain`, `fluxdev`, `omni-tutor`, `farfield`.

Every page follows one template:
- a hero with logo, name, one line on what it is, role · dates, a live link, and a big screenshot
- 3 or 4 headline numbers in `Fit` boxes
- "What I built": 3 to 6 short blocks, each a title plus 2 or 3 plain sentences, with a screenshot or still where you have one
- the stack as icons
- prev/next project links and a back link to `/#work`

Move the big animations (the CourseIt playlist story and pipeline, the Triggerfy funnel, the Push Chain gallery) **onto their project pages**.

## 2. Landing page: Work becomes tiles
On `/`, the **Work** section shows a grid of tiles: CourseIt, Triggerfy and Push Chain big on the first row, then FluxDev, Omni Tutor and Farfield smaller. Each tile has the logo, the name, one line, one stat (if there is one), a thumbnail and a hover lift, and it links to its `/work/[slug]` page. Remove the long case-study blocks and the separate Projects section from the landing page, and change the nav to `About · Work · Journey · Wins · Contact`. The landing page order is Hero → About → Work tiles → Building in public → Wins → Contact.

## 3. Push Chain: tell the story, not just numbers
On `/work/push-chain`, each piece of work gets a block with a title, **2 or 3 plain sentences** on what it is and what he did, then its one number. Use only these facts (from `~/Desktop/linkedin-abhish3k/LINKEDIN-PROFILE-FINAL.md` section 2 and FACTS.md):
- **Ramenfi:** a cross-chain exchange; 1,000+ monthly active users.
- **Data indexer:** cut load times from 2.4s to under 300ms, with 70% fewer API calls.
- **Block explorer:** handles 10,000+ transactions a day.
- **Yield Farming V2:** held $16M+ at peak; 9M PUSH plus 12k Uni-V2 staked, about 15% APY.
- **Push Wallet.**

Don't add any claim that isn't in those files. Use the screenshots in `public/projects/` and `public/shots/`, and the Ramenfi still. Give each block air: one block per row on mobile.

## 4. Profile photo
Use `~/Desktop/Personal/profile.png` (his LinkedIn photo). Copy it to `public/brand/abhishek.webp` (crop to a 4:5 portrait centred on the face, about 800px wide). Put it in **About**, beside the intro text, inside a blueprint frame with corner ticks and a FIG caption. Also use it as the round avatar in the nav monogram spot and in the OG image.

## 5. More wins
Replace the 4 win cards with the full list from his resume, plus the programs. One card each, with the org icon where simple-icons has one:
- ETHGlobal Prague: winner
- ETHGlobal Singapore: winner
- ETHGlobal Bangkok: winner
- Encode Bitcoin hackathon: 3 prizes
- BNB Chain hackathon, Bangkok: winner
- Circle ProDev: winner
- ETH SEA: finalist
- Nebius x NVIDIA hackathon: built CourseIt
- NVIDIA Inception: accepted, Nov 2026
- Base Fellowship: alumnus

Look up each one on his public Devpost or ETHGlobal showcase profile (search for "abhishek-01k" or "Abhishek Kumar"). If you find the project name and the prize or track, add them to the card and put the link in `constants.ts`. If you can't verify one, keep the card but show no track. Don't invent prizes. Keep the "10x hackathon winner" headline. On mobile the wall becomes a 2-column grid; on desktop it stays the pinned board, laid out so 10 cards don't overlap or clutter.

## 6. CourseIt: a real example (Andrej Karpathy)
On https://courseit.xyz, find a public course built from an Andrej Karpathy YouTube playlist (for example "Neural Networks: Zero to Hero"). Don't log in. Use the real course: title, the source playlist link on YouTube, the number of lessons, one real lesson title and one real quiz question if they're publicly visible. Take screenshots at 1440px of the course page, a lesson, a quiz and the daily plan (only the public views). The CourseIt playlist animation on `/` and on `/work/courseit` uses this real playlist URL and these real lesson titles instead of placeholders. Save the facts you used to `docs/redesign/COURSEIT-EXAMPLE.md` with the URLs.

## 7. Admin numbers
`src/config/constants.ts` gets a `STATS` block for CourseIt (learners, courses, hours of video, quiz questions, daily-plan users, creators covered, biggest day) and for Triggerfy (DMs sent, contacts captured, link clicks, comments replied, creators). Claude will fill in the latest admin numbers in `docs/redesign/FACTS.md` (section "Admin numbers") while you work. Read them from there, and if a value is missing, hide that stat rather than guessing. Show CourseIt's on `/work/courseit` and in its Work tile; show Triggerfy's on `/work/triggerfy` and in its Work tile (this replaces the stack chips).

## 8. Mobile
Make every page work at 390px and 360px. Nav: a hamburger menu that opens a full-screen sheet. No horizontal scroll anywhere. Pinned and horizontal scroll sections fall back to a vertical stack under 768px. Tap targets are at least 44px. Images use `sizes`. Extend `scripts/check-overflow.mjs` to cover every `/work/*` page and widths 360 and 768, and make it pass.

## Done when
1. `npm run typecheck`, `npm run lint`, `npm run build` and `npm run check:overflow` all pass, and every `/work/*` page builds statically.
2. No em dashes, and no number outside FACTS.md or constants.
3. You looked at `/` and all 6 project pages at 1440 and 390. Leave the server running on **port 3009** (stop any older one on 3009 first: `lsof -ti tcp:3009 | xargs kill`).
4. Write `docs/redesign/ROUND-5-REPORT.md` (under 40 lines): commits, which wins you verified and from where, the Karpathy course you used, anything missing. Commit it last.
