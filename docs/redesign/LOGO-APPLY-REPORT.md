# Logo apply report
Branch `redesign/blueprint`, committed locally, nothing pushed, no PR. `typecheck`, `lint` and `build` pass.
**Not checked: the top bar has not been seen in a browser** (Chromium cannot start in this sandbox). Checked instead: the built HTML has the 28px mark in the bar with the blue and paper tokens, `/icon.svg` and `/apple-icon.png` are served, and I looked at the apple icon and two built OG images. The `STATIC_EXPORT` build with a base path was not run.
1. Top bar: the round photo is replaced by `<Mark />` (`src/components/icons/mark.tsx`, 28px, `fill-blue` / `stroke-paper`). The mobile menu has no photo of its own; it shares this bar. Hero and About still use the portrait.
2. Icons: `src/app/icon.svg` (a copy of `logos/three.svg`) and `src/app/apple-icon.png` (180px, rendered from it). Removed `src/app/icon.png`, `public/Abhishek_logo.png` and the `icons` entry in `layout.tsx`.
3. OG images: the 64px round photo beside the domain is now the mark, on the site card and every work and project card. There was no big portrait in them.
Left for you: `public/brand/abhishek-avatar.jpg` is now unused (I removed `SITE.avatar`, not the file). No 32px PNG or `favicon.ico` was added; a browser that cannot use an SVG favicon gets none.
