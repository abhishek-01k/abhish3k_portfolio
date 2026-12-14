# Restructure frames report (REV C)
**Made:** `docs/redesign/frames-rev-c.html`, one static file (HTML + CSS, no scripts). Nothing in `src/` touched, nothing committed.
**In the frames:** sticky nav, then 00 Hero, 01 About (2 sentences, 4 facts, "What I do" in 3 items, stack strip), 02 Work (3-row timeline, then openers 02.1 CourseIt, 02.2 Triggerfy, 02.3 Push Chain, each followed by a dashed box naming the animation that plays there), 03 Projects, 04 Building in public (chart placeholder + 4 post numbers), 05 Wins, 06 Contact, footer. Mobile strip at the bottom: About, Work timeline and the CourseIt opener at 390px.
**Checked:** viewed in the browser at a narrow width and at about 1400px (zoomed out), top to bottom. No em dashes. Every number is in FACTS.md, apart from section indices, FIG labels and the © year.

**Choices I made**
- One header everywhere: blue mono index, name, italic subtitle. The subtitles "who is behind this", "where I have built" and "one email away" are mine.
- "What I do" lines are mine: "Web apps, from database to interface", "LLM pipelines and multi-agent tutors", "DeFi apps, wallets and explorers".
- FIG labels follow the section index (FIG. 00 to 06) instead of 01 to 09.
- Timeline rows link to their case study. Triggerfy shows stack chips in place of a stat, and "Builder" carries a dashed CONFIRM ROLE tag.
- Opener lines are capped at 12 words, so CourseIt reads "Turns any YouTube playlist into a structured course in about a minute."
- Journey shows 4 post numbers as this brief asks (the declutter rule says at most 3); the 960 followers stat is left out.
- Wins shows the 4 confirmed cards. Contact has no Bangalore time and no "Email me" button.
- The nav shows no active link, since the file has no scripts.
**Open questions**
1. Triggerfy role: is "Builder" right?
2. No CourseIt or Triggerfy URL is in constants, so the openers show no live link. Which URLs?
3. Push Chain opener says "I built its exchange, indexer, explorer and wallet". Is "its" fair for Ramenfi?
4. Journey: 4 post numbers, or 3 plus the followers count as on the current build? Should the Bangalore time stay in Contact?
