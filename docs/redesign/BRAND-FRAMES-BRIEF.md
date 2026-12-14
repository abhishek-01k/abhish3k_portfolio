# Frames brief REV D: real logos, real thumbnails, icons, Instagram numbers

**Do not edit `src/`. Do not commit, push or open a PR.** This is a static mockup for Abhishek to approve.

## Why
REV C (`docs/redesign/frames-rev-c.html`) has the right structure, but it is all navy ink and one blue: text, boxes and dashed placeholders. Abhishek wants it to feel real. Use the actual product logos, real screenshots as thumbnails, proper icons, and his Instagram numbers, so the content-creator arc is visible.

## Make
`docs/redesign/frames-rev-d.html`, a copy of REV C with the changes below. Put every image it uses in `docs/redesign/assets/` (copy them in, and use relative paths) so the folder works on its own and can later move to `public/`.

Keep the Blueprint base (paper, grid, ink, blue, fonts). Logos and screenshots **keep their own brand colours**: they are the colour on the page. Put each screenshot in a thin blueprint frame with corner ticks and a small FIG caption, so it still looks like one system.

## Assets (already on this Mac: copy them, don't redraw)
| What | Where |
|---|---|
| CourseIt logo | `~/Desktop/hackathons/courseIt/public/brand/logo.svg` (also `logo-512.png`) |
| Triggerfy logo | `~/Desktop/projects/triggerfy/triggerfy-web/public/triggerfy_logo.png` |
| Push Chain screenshots | `public/projects/Push_scan.png`, `Push_Yield_farming.png`, `push_wallet.png`, `Push_Rewards.png` in this repo |
| Omni Tutor, Farfield logos | `public/projects/omnitutor_logo.webp`, `Farfield_logo.png` |
| FluxDev, Ramenfi, Omni Tutor | `public/projects/fluxdev_product.mov`, `Ramenfi_demo.mp4`, `omnitutor_demo_2.mp4`: grab one clean still frame from each with ffmpeg |
| CourseIt and Triggerfy screenshots | Take fresh screenshots of the public pages of https://courseit.xyz and https://triggerfy.xyz (home, plus one product view if it's public without login). Use a 1440px viewport and save them as webp. Don't log in anywhere. |
| Push Chain logo | Use the official logo from push.org if you can get an SVG or PNG from their site. If not, use a clean "Push Chain" wordmark and say so in the report. |
| Tech stack and hackathon icons | Use the `simple-icons` set (CC0), inline SVG: Next.js, TypeScript, Node.js, Fastify, PostgreSQL, Python, Google Cloud, Solidity, Instagram, LinkedIn, GitHub, X, BNB Chain, Circle, NVIDIA, Ethereum. Use the brand colour on hover or in the badge. Leave out any icon the set doesn't have. |

## Where they go
1. **Nav:** a small monogram or wordmark on the left, plus Instagram, LinkedIn and GitHub icons on the right.
2. **Hero:** in the proof line, put a small CourseIt logo before "5,000+ learners", and a row of tiny logos: CourseIt · Triggerfy · Push Chain.
3. **About:** the stack strip becomes an icon row (icon plus label). The fact cards can use icons (DTU cap, trophy, pin).
4. **Work timeline:** each row starts with the company logo.
5. **Case-study openers:** the logo sits next to the name, and a **real screenshot** replaces the dashed placeholder box. Keep a small "animation plays here" tag in its corner so we know the animation still goes there. Push Chain shows 3 screenshots as a small gallery (explorer, yield farming, wallet).
6. **Projects:** each card gets its logo plus a still thumbnail.
7. **Building in public:** add an **Instagram block** next to the LinkedIn posts, with the Instagram icon and the handle @why_singh_why. Show 3 big numbers: **1M+ reel views**, **8,000+ follows from reels**, **6,900+ followers**. Below them, 2 reel cards in 9:16 with the view count on each: the CourseIt launch reel at **138k** and the Krish Naik course reel at **162k**. For the reel thumbnails, use a frame from the reel's video if you can find it under `~/Desktop/content/reels/3-posted/` (look for the matching slug, `2026-10-31-courseit-intro` and `2026-11-09-courseit-krish-naik`). Grab a still with ffmpeg, and if there's no video use a neutral placeholder. The section's story is: engineer → builds in public → audience. LinkedIn posts and Instagram sit side by side with their platform icons.
8. **Wins:** each card shows the org's icon (BNB Chain, Circle, Ethereum for ETH SEA, NVIDIA).
9. **Contact:** the social links get icons.

## Also fix
In REV C, the Work timeline row crowds at about 800px wide: the name runs into the description. Stack them below 900px.

## Rules
- Numbers only from `docs/redesign/FACTS.md` (the Instagram section was just added). No em dashes. Keep the text short.
- Don't let logos turn into clutter: one logo per item, small, aligned to the grid.

## When done
Write `docs/redesign/BRAND-FRAMES-REPORT.md` (under 20 lines): the assets used and where each came from, anything missing, and open questions. Write the HTML first and the report last.
