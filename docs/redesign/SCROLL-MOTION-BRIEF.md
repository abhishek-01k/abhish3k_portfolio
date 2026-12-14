# Scroll motion with framer-motion (in and out)

Abhishek: text and components should come in when they scroll into view and go away when they scroll out. framer-motion 12 is already installed; GSAP stays only where it already drives scroll-linked things (growth chart, How it works connectors, any pinning).

## Build
1. One shared component, e.g. `src/components/motion/reveal.tsx`: `<Reveal>` and `<RevealGroup>` (stagger children). Uses `whileInView` with `viewport={{ once: false, amount: 0.25 }}` so it plays **every time**: in = fade + rise 24px (+ slight blur 4px→0 for headings); out = fade back down when it leaves the viewport (top or bottom). Durations 0.5–0.7s, ease [0.22, 1, 0.36, 1]. Stagger 0.06–0.08s.
2. Use it on `/` and on every `/projects/*` and `/work/*` page: section headers (number + title + italic line), paragraphs, tiles, cards, stat boxes, win cards, Work rows, images. Headings can split into words for a word-by-word rise.
3. Do not wrap things that already animate with GSAP (growth chart, How it works cards/connectors, hero intro); don't double-animate. Do not animate the nav or footer.
4. `prefers-reduced-motion`: show everything, no motion (use `useReducedMotion`).
5. No layout shift: animate opacity/transform/filter only. Mobile must stay smooth; on <768px drop the blur.

## Rules
No text or number changes. No em dashes. Do not push or open a PR. Do not start servers (Claude runs the checks).

## Done
typecheck, lint, build must pass. Commit on `redesign/blueprint`. Write `docs/redesign/SCROLL-MOTION-REPORT.md` (under 15 lines).
