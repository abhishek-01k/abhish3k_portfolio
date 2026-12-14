/**
 * Overflow check for the built page.
 *
 *   npm run build && node scripts/check-overflow.mjs
 *   node scripts/check-overflow.mjs --url http://localhost:3009   (use a running server)
 *   node scripts/check-overflow.mjs --widths 600,900,1700          (other widths)
 *
 * Needs Playwright's Chromium once: npx playwright install chromium --only-shell
 *
 * It checks the landing page and every /work/* and /projects/* page. At each width it loads the
 * page twice (motion on, then prefers-reduced-motion) and fails if:
 *   1. the document scrolls sideways,
 *   2. anything inside a card or stat box is wider than its box
 *      (scrollWidth > clientWidth + 1),
 *   3. a card or stat box sticks out past the viewport, even where a parent clips it,
 *   4. any other visible element sticks out past the viewport without being clipped,
 *   5. at 768px and below, a link or button is smaller than 44px in both directions
 *      (links inside a sentence are exempt).
 *
 * Elements under [data-overflow-ok] are skipped: the hero construction drawing,
 * the Push Chain card track and marquee (they move sideways on purpose) and the
 * truncated URL and lesson titles in the CourseIt story frame.
 */
import { spawn } from "node:child_process"
import { existsSync } from "node:fs"

// Use a project-local browser download when there is one.
const LOCAL_BROWSERS = "node_modules/.cache/ms-playwright"
if (!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync(LOCAL_BROWSERS))
  process.env.PLAYWRIGHT_BROWSERS_PATH = LOCAL_BROWSERS
const { chromium } = await import("playwright")

const HEIGHTS = {
  1440: 900,
  1280: 800,
  1024: 768,
  800: 1000,
  768: 1024,
  390: 844,
  360: 740,
}
const PAGES = [
  "/",
  "/work/push-chain",
  "/projects/courseit",
  "/projects/triggerfy",
  "/projects/fluxdev",
  "/projects/omni-tutor",
  "/projects/farfield",
]
const argWidths = process.argv.indexOf("--widths")
const VIEWPORTS = (
  argWidths > -1
    ? process.argv[argWidths + 1].split(",").map(Number)
    : [1440, 1280, 1024, 800, 768, 390, 360]
).map((width) => ({ width, height: HEIGHTS[width] ?? 900 }))
const PORT = 3009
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

  // 5. tap targets on small screens
  if (vw <= 768)
    document.querySelectorAll("a[href], button").forEach((el) => {
      if (el.closest(OK) || !shown(el)) return
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) return
      if (r.height < 43.5 && r.width < 43.5)
        out.push(
          `tap target ${Math.round(r.width)}x${Math.round(r.height)}px: ${name(el)}`
        )
      else if (r.height < 43.5)
        out.push(`tap target only ${Math.round(r.height)}px tall: ${name(el)}`)
    })
  return out
}

// if the browser cannot start, do not leave the server running
const browser = await chromium.launch().catch((error) => {
  server?.kill()
  throw error
})
let failures = 0

for (const path of PAGES) {
  console.log(`\n${path}`)
  for (const viewport of VIEWPORTS) {
    const failed = []
    for (const reducedMotion of ["no-preference", "reduce"]) {
      const context = await browser.newContext({ viewport, reducedMotion })
      const page = await context.newPage()
      await page.goto(url + path, { waitUntil: "networkidle" })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(500)

      const problems = new Set()
      const height = await page.evaluate(
        () => document.documentElement.scrollHeight
      )
      // walk the whole page so every scroll-driven state gets checked
      for (let y = 0; y <= height; y += Math.round(viewport.height * 0.8)) {
        await page.evaluate((top) => window.scrollTo(0, top), y)
        await page.waitForTimeout(reducedMotion === "reduce" ? 30 : 140)
        for (const problem of await page.evaluate(inspect))
          problems.add(problem)
      }
      await page.waitForTimeout(300)
      for (const problem of await page.evaluate(inspect)) problems.add(problem)

      const mode = reducedMotion === "reduce" ? "reduced motion" : "motion"
      if (problems.size) {
        failures += problems.size
        failed.push(mode)
        console.log(`  FAIL ${viewport.width}px ${mode}`)
        for (const problem of problems) console.log(`    - ${problem}`)
      }
      await context.close()
    }
    if (!failed.length) console.log(`  ok   ${viewport.width}px`)
  }
}

await browser.close()
server?.kill()

if (failures) {
  console.log(`\n${failures} overflow problem(s).`)
  process.exit(1)
}
console.log("\nNo overflow on any page at any width.")
