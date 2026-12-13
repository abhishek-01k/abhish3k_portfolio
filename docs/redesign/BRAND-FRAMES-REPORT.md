# Brand frames report (REV D)
**Made:** `docs/redesign/frames-rev-d.html` plus 17 files in `docs/redesign/assets/` (relative paths, about 660 KB). Nothing in `src/` touched, nothing committed.
**Checked:** viewed in the browser at about 1400px and in the 390px strip; all images load. The timeline was measured at 790 to 1400px with no overlap (it now stacks below 1260px). The last three tweaks (fact icons moved to the bottom corner, Omni Tutor logo size, yield farming crop) were checked by measurement only, not by eye.
**Assets and sources**
- CourseIt logo: `courseIt/public/brand/logo.svg`. Triggerfy logo: `triggerfy-web/public/triggerfy_logo.png`. Omni Tutor and Farfield logos: this repo, `public/projects/`.
- Push Chain logo: official SVG from push.org (`/assets/website/favicons/favicon.svg`), not redrawn.
- CourseIt and Triggerfy screenshots: taken fresh at 1440×900, no login: courseit.xyz home and a public course page, triggerfy.xyz home and `/features`.
- Push Chain gallery: `Push_scan.png`, `Push_Yield_farming.png`, `push_wallet.png`, converted to webp.
- Stills: FluxDev, Omni Tutor and Ramenfi from the videos in `public/projects/`; both reel thumbnails from the reel videos under `~/Desktop/content/reels/3-posted/`.
- Icons: simple-icons 16.41.0, inline SVG, 16 brands in their brand colour. The four fact-card icons (cap, clock, trophy, pin) are plain line icons I drew, since simple-icons has no such glyphs.
**Missing or left out**
- LinkedIn is not in simple-icons, so LinkedIn shows as text in the nav, the journey block, contact and footer.
- FluxDev has no logo file; its card shows a dashed "NEEDS: logo". Farfield has no screenshot; its card uses the logo poster as the thumbnail.
- `Push_Rewards.png` is not used (the brief asks for 3 gallery shots), and the Ramenfi still is in `assets/` but not placed anywhere.
**Open questions**
1. Screenshots carry numbers that are not in FACTS.md. The yield farming one shows a TVL of about $64k next to our "$16M+ held at peak", so I cropped it to the lower half; that hides its title. Want a better screenshot?
2. Reel thumbnails are video frames at 2.5s; each reel folder also has an `upload/cover.png`. Use the covers instead?
3. The journey block now has 9 numbers (4 LinkedIn posts, 3 Instagram totals, 2 reels), over the declutter limit. Keep all?
4. The Triggerfy logo on triggerfy.xyz is a round mark; the file in the repo is a yellow square. Which one is current?
