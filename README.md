# abhish3k.xyz

Portfolio of Abhishek Kumar, Software Engineer (Full-Stack & AI). One page in
the Blueprint look: paper, ink, one blue and a 32px drawing grid.

## Editing content

All copy and every number lives in `src/config/constants.ts`. The only numbers
allowed on the site are the ones in `docs/redesign/FACTS.md`.

- `SITE`: name, role, proof line, email and socials
- `CONFIRM`: values that still need the owner's confirmation. Change one here
  and the site follows. Unconfirmed items render a dashed `NEEDS` box in
  development and nothing in production.
- `COURSEIT`, `PUSH_CHAIN`, `TRIGGERFY`, `JOURNEY`, `WINS`, `CONTACT`: one
  block per section

Jobs and projects are entries in `src/config/work.ts`. `kind: "work"` is a job:
it shows in the Work section and has a page at `/work/[slug]`.
`kind: "project"` is something he built: it is a tile in the Projects section
and has a page at `/projects/[slug]`.

Sections are in `src/sections`, shared pieces in `src/components`, and the GSAP
helpers in `src/lib/motion.ts`. The approved frames and the text limits are in
`docs/redesign`.

## Motion

Text, cards and images fade and rise in when they scroll into view and fade out
when they leave, every time. Wrap them in `<Reveal>`, `<RevealGroup>` or
`<RevealWords>` from `src/components/motion/reveal.tsx` (framer-motion). Do not
put a Reveal on something GSAP already moves.

Scroll-linked and pinned scenes (the growth charts, How it works, the Push Chain
gallery) use GSAP ScrollTrigger with Lenis smooth scroll. Every scene runs
inside `prefers-reduced-motion: no-preference`; without it the page is plain,
fully visible markup.

## Development

```bash
npm install
npm run dev
npm run typecheck && npm run lint && npm run build
```
