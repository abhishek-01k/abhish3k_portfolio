# Fix: numbers fit now, but some got too small

Branch `redesign/blueprint`. Commit locally. **Do not push or open a PR.**

The overflow fix works: nothing spills out. But `Fit` shrinks some text far below REV D (`docs/redesign/frames-rev-d.html`):
- **About fact cards:** "B.Tech", "4 years", "10x" and "Bangalore" are now small labels. In REV D they're big bold blue numbers that fill the card. Make them that size again.
- **Wins cards:** "BNB Chain", "Circle ProDev", "ETH SEA" and "NVIDIA Inception" are tiny. In REV D they're big bold and fill the card. Make them that size again.
- Check every other `Fit` use (pipeline words, Work timeline stats, Instagram trio, LinkedIn stats) against REV D the same way.

How: size each text to **fill its box** instead of using a conservative guess. Measure the text width and scale it down only when it would overflow (for example a small `useFitText` hook with a ResizeObserver, or `cqi` sizing calibrated against the real font width). Floor at the REV D size at 1440px. A short word like "10x" must be big, not the same size as "Bangalore".

Done when `npm run typecheck`, `npm run lint`, `npm run build` and `npm run check:overflow` all pass, and screenshots at 1440 and 390 of About, Work, Journey and Wins match REV D sizes. Write 5 lines in `docs/redesign/FIT-FIX-REPORT.md` and commit it last.
