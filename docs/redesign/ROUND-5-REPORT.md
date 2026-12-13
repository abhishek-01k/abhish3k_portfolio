# Round 5 report
Branch `redesign/blueprint`, committed locally, nothing pushed. Step 0 (Fit fix) was already done.

## Commits
| Commit | Step |
|---|---|
| `099798b` | 1 + 2: `/work/[slug]` pages from `src/config/work.ts`; Work tiles on `/`; animations moved to the project pages; nav is About, Work, Journey, Wins, Contact |
| `5a61a7c` | 3: Push Chain page tells each piece of work in 2 or 3 sentences plus its number |
| `8f03524` | 4: profile photo in About, nav avatar and OG images |
| `a4e9bc4` | 5: ten win cards |
| `6f1a78f` | 6: real CourseIt example, `COURSEIT-EXAMPLE.md` |
| `2479455` | 7: `STATS` block from the "Admin numbers" section of FACTS.md |
| `ae338b0` | 8: mobile menu, no pinning under 768px, 44px tap targets, wider overflow check |

Steps 1 and 2 are one commit because moving the animations off the landing page and onto the project pages is a single change.

## Checks
- `npm run typecheck`, `npm run lint`, `npm run build` pass; all 6 `/work/*` pages and their OG images build statically (also with `STATIC_EXPORT=1`).
- `npm run check:overflow` passes on `/` and all 6 project pages at 1440, 1280, 1024, 800, 768, 390 and 360, with and without reduced motion. It now also fails on tap targets under 44px.
- No em dashes. Every number on the 7 pages is in FACTS.md, constants or COURSEIT-EXAMPLE.md.
- I looked at full-page screenshots of `/` and the CourseIt and Push Chain pages at 1440 and 390, and the open menu at 390. The other four project pages loaded with no broken images or console errors, but I only looked at their screenshots' sizes, not the pictures. Screenshots were taken with reduced motion on, so I did not watch the animations.
- Server is running on **http://localhost:3009**.

## Wins: what I could verify
Source for the three ETHGlobal wins is the Medalist index of the ETHGlobal showcase (ethglobal.com itself blocks automated reads); the cards link to the showcase pages.
- **ETHGlobal Prague:** ChainFlash Pro, 1inch and Yellow prizes. **Singapore:** XChain Investments, 1inch and Sign Protocol prizes. **Bangkok:** Defi Simplify, Polygon AggLayer prize.
- **Encode Bitcoin** (One-click BTC Investments, BOB and Rootstock) and **BNB Chain Bangkok** (TradeX): from his GitHub profile README, which names 2 Encode prizes, not 3. The card says "3 prizes" as the brief does.
- **Circle ProDev:** the README says "3rd Prize". The card says "Winner" with no track. Please confirm the wording.
- **ETH SEA:** project ZK MultiPlayer Card Game (Devfolio, through Medalist); finalist status not verified online.
- **Base Fellowship, Nebius x NVIDIA, NVIDIA Inception:** not verified online; shown with no track.
- No Devpost profile turned up. No prize amounts or placements are shown.

## Karpathy course
"The spelled-out intro to neural networks and backpropagation: building micrograd": 14 lessons, 2h 26m, 2 days at 90 min a day. It is built from **one video**, the first of "Zero to Hero"; the public library has no course from the whole playlist. Lesson and quiz pages need a login, so there is no lesson or quiz screenshot and no real quiz question.

## Missing or different from the brief
- The CourseIt animation is on `/work/courseit` only, not on `/`: step 2 removes it from the landing page and step 6 asks for it there. Say if you want it back on `/`.
- CourseIt's tile and page lead with 7,600+ learners from STATS; the hero and story still say 5,000+ in 2 weeks. "Daily-plan users" is not in FACTS.md, so it is hidden.
- Triggerfy shows 20+ creators and 70+ live automations from the admin section.
- FluxDev and Farfield "What I built" text comes from the old site's descriptions, and Farfield's "top new consumer apps, Onchain Summer Awards by Base" from Medalist. None of it is in FACTS.md: please confirm. FluxDev, Omni Tutor and Farfield have no numbers, so that row is hidden; FluxDev has no stack.
- Push Chain page: no yield farming screenshot (the only one shows the $64k figure).
- Role and dates for the three side projects read "Builder" / "Co-builder" and "Side project": my wording.
