# Round 6: Work and Projects are two different sections

Abhishek: "These are projects and Work are different." Round 5 merged them. Undo that.

- **Work** = jobs. Push Chain (and any other employer in the old `work-intro.tsx` timeline, see `git show 099798b^:src/sections/work-intro.tsx`).
- **Projects** = things he built: CourseIt, Triggerfy, FluxDev, Omni Tutor, Farfield.

## Steps
1. **Landing page order:** Hero → About → Work → Projects → Journey → Wins → Contact. Nav: About · Work · Projects · Journey · Wins · Contact (mobile menu too).
2. **Work section on `/`** (new `src/sections/work.tsx`): bring back the timeline from the old `work-intro.tsx`. Under it, show Push Chain **inline, not as a tile**: role and dates, then the Push Chain stories already in `src/config/work.ts` (Ramenfi, indexer, explorer, Yield Farming V2, Push Wallet), each 2–3 lines plus its number, with the gallery shots. Space them out, one item per row, no cramped grid. A "More on Push Chain" link to its detail page is fine.
3. **Projects section on `/`**: the tiles from `work-tiles.tsx`, minus Push Chain. Title "Projects".
4. **URLs:** project pages move to `/projects/[slug]`. Push Chain's detail page stays at `/work/push-chain`. Add redirects from the old `/work/<project>` URLs to `/projects/<project>`. Update the sitemap, OG images and prev/next links (prev/next only within the same group).
5. **Data:** split the config into `WORK` (jobs) and `PROJECTS`, or add a `kind: "work" | "project"` field. No text or number changes.
6. Keep all round 5 content (photo, 10 wins, admin numbers, mobile). No new numbers; everything still from FACTS.md. No em dashes.

## Checks
typecheck, lint, build, `check:overflow` on `/`, `/work/push-chain` and every `/projects/*` page at 1440, 1024, 768, 390, 360. Server on port 3009 only.

## Done
Commit on `redesign/blueprint` (do not push). Write `docs/redesign/ROUND-6-REPORT.md`, under 30 lines.
