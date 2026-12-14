import { COURSEIT } from "@/src/config/constants"

/**
 * Geometry of the CourseIt learner growth line. One point per week from
 * COURSEIT.growth.weeks, plotted as the running total. Nothing is smoothed
 * and no point is added.
 */
const G = COURSEIT.growth

export const W = 700
export const H = 300
const TOP = 24
const BASE = 268
/** The y scale tops out just above the last total. */
const MAX = 8000

/** Running total after each week. */
export const TOTALS = G.weeks.reduce<number[]>(
  (out, week) => [...out, (out.at(-1) ?? 0) + week.learners],
  []
)

const xOf = (i: number) => (W * (i + 0.5)) / G.weeks.length
const yOf = (total: number) => BASE - (total / MAX) * (BASE - TOP)

export const POINTS = TOTALS.map((total, i) => ({
  x: xOf(i),
  y: yOf(total),
  total,
  week: G.weeks[i].week,
}))

export const BASELINE = BASE
export const X0 = POINTS[0].x
export const XN = POINTS[POINTS.length - 1].x
export const LINE = POINTS.map(
  (p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`
).join(" ")

/** The running total where the line crosses x. */
export const totalAt = (x: number) => {
  if (x <= X0) return POINTS[0].total
  for (let i = 1; i < POINTS.length; i++) {
    const a = POINTS[i - 1]
    const b = POINTS[i]
    if (x <= b.x)
      return a.total + ((x - a.x) / (b.x - a.x)) * (b.total - a.total)
  }
  return POINTS[POINTS.length - 1].total
}

/** A total as the site shows numbers: rounded down to the hundred, with a plus. */
export const countLabel = (total: number) =>
  total < 100
    ? String(Math.floor(total))
    : `${(Math.floor(total / 100) * 100).toLocaleString("en-US")}+`
