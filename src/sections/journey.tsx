"use client"

import { Fig, SectionTitle } from "@/src/components/blueprint"
import { Needs } from "@/src/components/needs"
import { CONFIRM, JOURNEY } from "@/src/config/constants"
import { boxIn, gsap, MOTION, useScene, type Scene } from "@/src/lib/motion"

/**
 * Chart space is 1280 x 440 with the baseline at y = 400.
 * Spike heights are to scale with impressions (86.7k = 360 units).
 * The x positions and the baseline between spikes are illustrative.
 */
const LINE =
  "M0,396 L180,394 L220,368 L262,392 L440,390 L480,363 L524,388 L730,384 L780,176 L836,372 L1000,366 L1060,40 L1130,340 L1280,330"
const MARKS = [
  { x: 220, y: 368, at: 0.107 },
  { x: 480, y: 363, at: 0.236 },
  { x: 780, y: 176, at: 0.457 },
  { x: 1060, y: 40, at: 0.691 },
]
/** Card slots for the posts in JOURNEY.posts order (biggest first). */
const SLOTS = [
  { left: 822, top: 4, mark: 3 },
  { left: 540, top: 60, mark: 2 },
  { left: 372, top: 226, mark: 1 },
]
const DATE_X = 1200

const followers = CONFIRM.linkedinFollowers
const extras = [
  {
    needs: "Instagram followers",
    value: CONFIRM.instagramFollowers,
    label: "Instagram followers",
  },
  {
    needs: "reel views",
    value: CONFIRM.instagramReelViews,
    label: "views, launch reel",
  },
  {
    needs: "Threads",
    value: CONFIRM.threadsFollowers,
    label: "Threads followers",
  },
]

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const q = gsap.utils.selector(root)
    const chart = q(".chart")[0]
    const path = q(".chart-line")[0] as unknown as SVGPathElement
    const pen = q(".chart-pen")[0]
    const count = q(".fol-count")[0]
    const length = path.getTotalLength()
    const D = 10

    gsap.set(pen, { autoAlpha: 1 })
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: chart,
        start: "top 78%",
        end: "bottom 62%",
        scrub: 0.6,
      },
    })

    // the pen plots the line point by point
    const p = { v: 0 }
    tl.fromTo(
      path,
      { strokeDashoffset: 100 },
      { strokeDashoffset: 0, ease: "steps(52)", duration: D },
      0
    )
    tl.to(
      p,
      {
        v: 1,
        ease: "steps(52)",
        duration: D,
        onUpdate: () => {
          const pt = path.getPointAtLength(p.v * length)
          pen.setAttribute("transform", `translate(${pt.x} ${pt.y})`)
        },
      },
      0
    )

    q(".chart-mark").forEach((mark, i) => {
      tl.from(
        mark,
        {
          autoAlpha: 0,
          scale: 0.4,
          transformOrigin: "50% 50%",
          ease: "steps(3)",
          duration: 0.3,
        },
        MARKS[i].at * D
      )
    })
    q(".chart-card").forEach((card, i) => {
      const at = MARKS[SLOTS[i].mark].at * D + 0.1
      boxIn(tl, card, at)
      tl.from(card.children, { autoAlpha: 0, duration: 0.2 }, at + 0.4)
    })
    tl.from(q(".chart-date"), { autoAlpha: 0, duration: 0.4 }, 0.88 * D)

    if (count) {
      const n = { v: 0 }
      tl.from(q(".fol"), { autoAlpha: 0, duration: 0.3 }, 0.9 * D)
      tl.to(
        n,
        {
          v: followers.value,
          duration: 0.09 * D,
          ease: "none",
          onUpdate: () => {
            count.textContent = String(Math.round(n.v))
          },
        },
        0.9 * D
      )
    }

    return () => {
      if (count) count.textContent = String(followers.value)
    }
  })
}

/** F6. Building in public: the growth line plots itself, post cards land on their spikes. */
export const Journey = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      id="journey"
      data-nav="#journey"
      className="relative scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-16 lg:py-32">
        <div className="flex items-start justify-between gap-6">
          <SectionTitle stacked title={JOURNEY.title}>
            {JOURNEY.line}
          </SectionTitle>
          <Needs className="mt-3 hidden shrink-0 sm:flex">content story</Needs>
        </div>

        <div className="chart relative mt-10 lg:mt-16">
          <span className="absolute top-0 left-3 font-mono text-[10px] font-medium tracking-[0.1em] text-ink/70 uppercase lg:text-[11px]">
            {JOURNEY.axis}
          </span>
          <svg
            viewBox="0 0 1280 440"
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label="LinkedIn impressions per post. The three biggest posts reached 86.7k, 54k and 9k."
          >
            <g stroke="var(--color-ink)" strokeWidth="1" fill="none">
              <line x1="0" y1="400" x2="1280" y2="400" />
              <line x1="0" y1="24" x2="0" y2="400" />
              <path d="M220,400v8M480,400v8M780,400v8M1060,400v8M-8,40h8M-8,176h8M-8,363h8" />
            </g>
            <line
              className="chart-date"
              x1={DATE_X}
              y1="120"
              x2={DATE_X}
              y2="408"
              stroke="var(--color-blue)"
              strokeDasharray="6 6"
            />
            <path className="chart-line" pathLength={100} d={LINE} />
            {MARKS.map((m) => (
              <g key={m.x} transform={`translate(${m.x} ${m.y})`}>
                <g className="chart-mark">
                  <path d="M-15,0H15M0,-15V15" stroke="var(--color-ink)" />
                  <circle
                    r="6"
                    fill="var(--color-paper)"
                    stroke="var(--color-blue)"
                    strokeWidth="1.5"
                  />
                </g>
              </g>
            ))}
            <g className="chart-pen">
              <path d="M-44,0H44M0,-44V44" stroke="var(--color-ink)" />
              <rect
                x="-4"
                y="-4"
                width="8"
                height="8"
                fill="var(--color-blue)"
              />
            </g>
          </svg>

          <div className="mt-2 flex items-start justify-between gap-4">
            <Needs>post dates (order illustrative)</Needs>
            <span className="chart-date ml-auto font-mono text-[11px] font-medium text-blue lg:text-xs">
              {JOURNEY.marker}
            </span>
          </div>

          <ol className="chart-cards mt-6 grid gap-3 sm:grid-cols-3">
            {JOURNEY.posts.slice(0, 3).map((post, i) => (
              <li
                key={post.impressions}
                className="chart-card card"
                style={
                  {
                    "--x": `${(SLOTS[i].left / 1280) * 100}%`,
                    "--y": `${(SLOTS[i].top / 1280) * 100}cqw`,
                  } as React.CSSProperties
                }
              >
                <b>{post.impressions}</b>
                <p>{post.hook}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap items-stretch gap-3.5">
          {followers.show ? (
            <div className="fol card mr-auto flex items-center gap-4 px-5 py-3">
              <b className="fol-count text-[44px] leading-none font-extrabold tracking-[-0.04em] text-blue tabular-nums">
                {followers.value}
              </b>
              <span className="font-mono text-xs text-ink/70">
                {followers.label}
              </span>
            </div>
          ) : (
            <Needs className="mr-auto">LinkedIn followers</Needs>
          )}
          {extras
            .filter((e) => e.value)
            .slice(0, followers.show ? 2 : 3)
            .map((e) => (
              <div
                key={e.label}
                className="card flex items-center gap-4 px-5 py-3"
              >
                <b className="text-[44px] leading-none font-extrabold tracking-[-0.04em]">
                  {e.value}
                </b>
                <span className="font-mono text-xs text-ink/70">{e.label}</span>
              </div>
            ))}
          {extras
            .filter((e) => !e.value)
            .map((e) => (
              <Needs key={e.needs}>{e.needs}</Needs>
            ))}
        </div>
      </div>
      <Fig n={6} />
    </section>
  )
}
