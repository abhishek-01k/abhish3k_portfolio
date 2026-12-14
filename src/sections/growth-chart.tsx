"use client"

import { useId } from "react"

import { Fit } from "@/src/components/blueprint"
import { COURSEIT } from "@/src/config/constants"
import {
  BASELINE,
  countLabel,
  H,
  LINE,
  POINTS,
  totalAt,
  W,
  X0,
  XN,
} from "@/src/lib/growth"
import { gsap, MOTION, useScene, type Scene } from "@/src/lib/motion"
import { cn } from "@/src/lib/utils"

const G = COURSEIT.growth
const PROOF = `${COURSEIT.counter.value.toLocaleString("en-US")}${COURSEIT.counter.suffix}`

/** An id that is safe inside url(#...). */
const useSvgId = () => `growth-${useId().replace(/[^a-zA-Z0-9]/g, "")}`

/** The line is revealed from the left by widening its clip box. */
const reveal = (clip: Element, p: number) =>
  clip.setAttribute("width", String(p ? X0 + p * (XN - X0) + 10 : 0))

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const q = gsap.utils.selector(root)
    const chart = q(".growth-chart")[0]
    const clip = q(".growth-clip")[0]
    const count = q(".growth-count [data-w]")[0]
    const end = q(".growth-end")[0]
    if (!chart || !clip) return

    // the line draws as you scroll and the counter follows its tip
    const state = { p: 0 }
    const render = () => {
      reveal(clip, state.p)
      if (count)
        count.textContent =
          state.p >= 1
            ? G.end.value
            : countLabel(totalAt(X0 + state.p * (XN - X0)))
      if (end) end.style.opacity = state.p > 0.96 ? "1" : "0"
    }
    render()
    gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: chart,
        start: "top 80%",
        end: "bottom 55%",
        scrub: 0.5,
      },
    })

    return () => {
      clip.setAttribute("width", String(W))
      if (count) count.textContent = G.end.value
      if (end) end.style.opacity = ""
    }
  })
}

const sparkScene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const clip = root.querySelector(".growth-clip")
    if (!clip) return
    const state = { p: 0 }
    reveal(clip, 0)
    gsap.to(state, {
      p: 1,
      ease: "none",
      onUpdate: () => reveal(clip, state.p),
      scrollTrigger: {
        trigger: root,
        start: "top 92%",
        end: "top 55%",
        scrub: 0.5,
      },
    })
    return () => clip.setAttribute("width", String(W))
  })
}

const Line = ({ id, points = true }: { id: string; points?: boolean }) => (
  <>
    <clipPath id={id}>
      <rect className="growth-clip" x="0" y="0" width={W} height={H} />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <path className="growth-line" d={LINE} />
      {points
        ? POINTS.map((p) => (
            <rect
              key={p.week}
              x={p.x - 5}
              y={p.y - 5}
              width="10"
              height="10"
              fill="var(--color-blue)"
            />
          ))
        : null}
    </g>
  </>
)

/**
 * CourseIt learners over time: the running total of the weekly numbers in
 * FACTS.md. The line draws as you scroll and the counter counts up with it.
 */
export const GrowthChart = () => {
  const ref = useScene<HTMLDivElement>(scene)
  const id = useSvgId()
  const last = POINTS[POINTS.length - 1]

  return (
    <div
      ref={ref}
      className="card grid grid-cols-[minmax(0,1fr)] items-center gap-6 p-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-12 lg:p-8"
    >
      <div className="min-w-0">
        <Fit
          value={G.end.value}
          max={120}
          maxMobile={64}
          numClassName="growth-count font-extrabold tracking-[-0.05em] text-blue tabular-nums"
        />
        <span className="mt-2.5 block font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
          {G.end.label}
        </span>
        <p className="mt-5 text-lg leading-snug lg:mt-7 lg:text-[22px]">
          <b className="font-bold">{PROOF}</b> {COURSEIT.counter.label}
        </p>
        <p className="mt-1.5 font-mono text-[11px] font-medium text-ink/70 lg:text-xs">
          {G.launch}
        </p>
      </div>

      <figure className="min-w-0">
        <figcaption className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
          {G.title}
        </figcaption>
        <div className="growth-chart relative mt-3">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full"
            role="img"
            aria-label={`${G.title}: ${POINTS.map(
              (p) => `${p.week}, ${p.total.toLocaleString("en-US")}`
            ).join("; ")}.`}
          >
            <g stroke="var(--color-grid)" strokeWidth="1">
              {POINTS.map((p) => (
                <line key={p.week} x1={p.x} y1="12" x2={p.x} y2={BASELINE} />
              ))}
            </g>
            <line
              x1="0"
              y1={BASELINE}
              x2={W}
              y2={BASELINE}
              stroke="var(--color-ink)"
              strokeWidth="1"
            />
            <Line id={id} />
          </svg>
          <span
            className="growth-end absolute border border-blue bg-paper px-2 py-1 font-mono text-[11px] leading-none font-medium whitespace-nowrap text-blue"
            style={{
              right: `${((W - last.x) / W) * 100}%`,
              top: `calc(${(last.y / H) * 100}% + 32px)`,
            }}
          >
            {G.end.value} {G.end.label}
          </span>
        </div>
        <ol className="mt-2 grid grid-cols-7 text-center font-mono text-[9px] font-medium text-ink/70 sm:text-[11px]">
          {POINTS.map((p) => (
            <li key={p.week} className="whitespace-nowrap">
              {p.week}
            </li>
          ))}
        </ol>
      </figure>
    </div>
  )
}

/** The same line, small, for the CourseIt tile. */
export const GrowthSpark = ({ className }: { className?: string }) => {
  const ref = useScene<HTMLSpanElement>(sparkScene)
  const id = useSvgId()

  return (
    <span ref={ref} aria-hidden className={cn("block", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="block h-10 w-full lg:h-12"
      >
        <line
          x1="0"
          y1={BASELINE}
          x2={W}
          y2={BASELINE}
          stroke="var(--color-grid)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <Line id={id} points={false} />
      </svg>
    </span>
  )
}
