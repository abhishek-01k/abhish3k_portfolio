/**
 * Overflow check for the built page.
 *
 *   npm run build && node scripts/check-overflow.mjs
 *   node scripts/check-overflow.mjs --url http://localhost:3008   (use a running server)
 *   node scripts/check-overflow.mjs --widths 600,900,1700          (other widths)
 *
 * Needs Playwright's Chromium once: npx playwright install chromium --only-shell
 *
 * At each width it loads the page twice (motion on, then prefers-reduced-motion)
 * and fails if:
 *   1. the document scrolls sideways,
 *   2. anything inside a card or stat box is wider than its box
 *      (scrollWidth > clientWidth + 1),
 *   3. a card or stat box sticks out past the viewport, even where a parent clips it,
 *   4. any other visible element sticks out past the viewport without being clipped.
 *
 * Elements under [data-overflow-ok] are skipped: the hero construction drawing,
 * the Push Chain card track and marquee (they move sideways on purpose) and the
 * truncated URL in the CourseIt input.
 */
import { spawn } from "node:child_process"
import { existsSync } from "node:fs"

// Use a project-local browser download when there is one.
const LOCAL_BROWSERS = "node_modules/.cache/ms-playwright"
if (!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync(LOCAL_BROWSERS))
  process.env.PLAYWRIGHT_BROWSERS_PATH = LOCAL_BROWSERS
const { chromium } = await import("playwright")

const HEIGHTS = { 1440: 900, 1280: 800, 1024: 768, 800: 1000, 390: 844 }
const argWidths = process.argv.indexOf("--widths")
const VIEWPORTS = (
  argWidths > -1
    ? process.argv[argWidths + 1].split(",").map(Number)
    : [1440, 1280, 1024, 800, 390]
).map((width) => ({ width, height: HEIGHTS[width] ?? 900 }))
const PORT = 3010
const argUrl = process.argv.indexOf("--url")
const url = argUrl > -1 ? process.argv[argUrl + 1] : `http://localhost:${PORT}`

const reachable = async () => {
  try {
    return (await fetch(url)).ok
  } catch {
    return false
  }
}

let server = null
if (argUrl === -1) {
  server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "ignore",
  })
  for (let i = 0; i < 60 && !(await reachable()); i++)
    await new Promise((r) => setTimeout(r, 500))
}
if (!(await reachable())) {
  console.error(`Cannot reach ${url}. Run "npm run build" first.`)
  server?.kill()
  process.exit(2)
}

/** Runs in the page. Returns a list of problems at the current scroll position. */
const inspect = () => {
  const BOXES = ".card, .fit-box, .win-card, .needs, .ig-stat"
  const OK = "[data-overflow-ok]"
  const vw = document.documentElement.clientWidth
  const out = []

  const name = (el) => {
    const cls = (el.getAttribute("class") || "")
      .split(/\s+/)
      .slice(0, 3)
      .join(".")
    const text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28)
    return `<${el.tagName.toLowerCase()}${cls ? "." + cls : ""}> "${text}"`
  }
  const shown = (el) => {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n)
      if (
        cs.display === "none" ||
        cs.visibility === "hidden" ||
        cs.opacity === "0"
      )
        return false
    }
    return true
  }
  const clipped = (el) => {
    for (
      let n = el.parentElement;
      n && n !== document.body;
      n = n.parentElement
    ) {
      const cs = getComputedStyle(n)
      if (cs.overflowX !== "visible") return true
    }
    return false
  }
  const outside = (el) => {
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) return 0
    return Math.max(r.right - vw, -r.left)
  }

  // 1. the page itself must not scroll sideways
  if (document.documentElement.scrollWidth > vw + 1)
    out.push(
      `page scrolls sideways: ${document.documentElement.scrollWidth}px wide in a ${vw}px viewport`
    )

  // 2 + 3. cards and stat boxes
  document.querySelectorAll(BOXES).forEach((box) => {
    if (box.closest(OK) || !shown(box)) return
    const over = outside(box)
    if (over > 1)
      out.push(`box past the viewport by ${Math.round(over)}px: ${name(box)}`)
    ;[box, ...box.querySelectorAll("*")].forEach((el) => {
      if (el.closest("svg") || el.closest(OK) || !el.clientWidth) return
      if (el.scrollWidth > el.clientWidth + 1)
        out.push(
          `content wider than its box by ${el.scrollWidth - el.clientWidth}px: ${name(el)}`
        )
    })
  })

  // 4. anything else sticking out, unless a parent clips it
  document.querySelectorAll("body *").forEach((el) => {
    if (el.closest(OK) || (el.closest("svg") !== null && el.tagName !== "svg"))
      return
    if (outside(el) <= 1 || !shown(el) || clipped(el)) return
    if (el.parentElement && outside(el.parentElement) > 1) return // report the outermost only
    out.push(
      `element past the viewport by ${Math.round(outside(el))}px: ${name(el)}`
    )
  })
  return out
}

const browser = await chromium.launch()
let failures = 0

for (const viewport of VIEWPORTS) {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const context = await browser.newContext({ viewport, reducedMotion })
    const page = await context.newPage()
    await page.goto(url, { waitUntil: "networkidle" })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(600)

    const problems = new Set()
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight
    )
    // walk the whole page so every scroll-driven state gets checked
    for (let y = 0; y <= height; y += Math.round(viewport.height * 0.8)) {
      await page.evaluate((top) => window.scrollTo(0, top), y)
      await page.waitForTimeout(reducedMotion === "reduce" ? 30 : 160)
      for (const problem of await page.evaluate(inspect)) problems.add(problem)
    }
    await page.waitForTimeout(400)
    for (const problem of await page.evaluate(inspect)) problems.add(problem)

    const label = `${viewport.width}px ${reducedMotion === "reduce" ? "reduced motion" : "motion"}`
    if (problems.size) {
      failures += problems.size
      console.log(`FAIL ${label}`)
      for (const problem of problems) console.log(`  - ${problem}`)
    } else {
      console.log(`ok   ${label}`)
    }
    await context.close()
  }
}

await browser.close()
server?.kill()

if (failures) {
  console.log(`\n${failures} overflow problem(s).`)
  process.exit(1)
}
console.log("\nNo overflow at any width.")
