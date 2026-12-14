"use client"

import Image from "next/image"

import { Fig, Fit, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { Reveal, RevealGroup } from "@/src/components/motion/reveal"
import { Needs } from "@/src/components/needs"
import { JOURNEY } from "@/src/config/constants"
import { boxIn, gsap, MOTION, useScene, type Scene } from "@/src/lib/motion"
import { withBasePath } from "@/src/lib/utils"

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
/** Which spike each post card belongs to, in JOURNEY.linkedin.posts order (biggest first). */
const POST_MARK = [3, 2, 1, 0]
const DATE_X = 1200

const LI = JOURNEY.linkedin
const IG = JOURNEY.instagram

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const q = gsap.utils.selector(root)
    const chart = q(".chart")[0]
    const path = q(".chart-line")[0] as unknown as SVGPathElement
    const pen = q(".chart-pen")[0]
    const length = path.getTotalLength()
    const D = 10

    gsap.set(pen, { autoAlpha: 1 })
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: chart,
        start: "top 78%",
        end: "bottom 45%",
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
    q(".post-card").forEach((card, i) => {
      const at = MARKS[POST_MARK[i]].at * D + 0.1
      boxIn(tl, card, at)
      tl.from(card.children, { autoAlpha: 0, duration: 0.2 }, at + 0.4)
    })
    tl.from(q(".chart-date"), { autoAlpha: 0, duration: 0.4 }, 0.88 * D)
  })
}

/** 04. Building in public: engineer, builds in public, audience. LinkedIn and Instagram side by side. */
export const Journey = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      id="journey"
      data-nav="#journey"
      className="relative scroll-mt-16 border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader
          index="04"
          title={JOURNEY.title}
          subtitle={JOURNEY.line}
        />

        <RevealGroup
          as="ol"
          className="mt-9 flex flex-wrap items-center gap-3 font-mono text-[13px] font-medium tracking-[0.06em] uppercase"
        >
          {JOURNEY.arc.map((step, i) => (
            <Reveal as="li" key={step} className="flex items-center gap-3">
              {i ? (
                <span aria-hidden className="text-blue">
                  →
                </span>
              ) : null}
              <span
                className={
                  i === JOURNEY.arc.length - 1
                    ? "border border-blue bg-blue px-3 py-[7px] text-paper"
                    : "border border-ink bg-paper px-3 py-[7px]"
                }
              >
                {step}
              </span>
            </Reveal>
          ))}
        </RevealGroup>

        <div className="mt-8 grid items-start gap-11 lg:mt-11 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* LinkedIn */}
          <div>
            <Reveal
              as="h3"
              blur
              className="flex items-center gap-3 text-2xl font-bold tracking-[-0.025em] lg:text-3xl"
            >
              {LI.name}
              <span className="ml-auto font-mono text-[13px] font-medium tracking-normal text-ink/70">
                {LI.note}
              </span>
            </Reveal>

            <div className="chart relative mt-5">
              <span className="absolute top-0 left-3 font-mono text-[10px] font-medium tracking-[0.1em] text-ink/70 uppercase lg:text-[11px]">
                {LI.axis}
              </span>
              <svg
                viewBox="0 0 1280 440"
                className="block h-auto w-full overflow-visible"
                role="img"
                aria-label="LinkedIn impressions per post. The four biggest posts reached 86.7k, 54k, 9k and 7.6k."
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
                  {LI.marker}
                </span>
              </div>
            </div>

            <ol className="mt-5 grid grid-cols-2 gap-3 lg:gap-4">
              {LI.posts.slice(0, 4).map((post) => (
                <li
                  key={post.impressions}
                  className="post-card card px-4 py-3.5 lg:px-5 lg:py-[18px]"
                >
                  <Fit
                    value={post.impressions}
                    max={56}
                    maxMobile={40}
                    group="posts"
                    numClassName="font-extrabold tracking-[-0.045em] text-blue"
                  />
                  <p className="mt-2.5 text-base leading-tight font-medium lg:text-lg">
                    {post.hook}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Instagram */}
          <div className="ig min-w-0">
            <Reveal
              as="h3"
              blur
              className="flex items-center gap-3 text-2xl font-bold tracking-[-0.025em] lg:text-3xl"
            >
              <BrandIcon name="instagram" colored className="text-[0.93em]" />
              {IG.name}
              <a
                href={IG.href}
                target="_blank"
                rel="noreferrer"
                className="ml-auto inline-flex min-h-11 items-center font-mono text-[13px] font-medium tracking-normal text-ink/70 hover:text-deep"
              >
                {IG.handle}
              </a>
            </Reveal>

            <Reveal as="dl" className="ig-trio card mt-5">
              {IG.stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="ig-stat">
                  <dd>
                    <Fit
                      value={stat.value}
                      max={44}
                      maxMobile={29}
                      group="ig"
                      numClassName="font-extrabold tracking-[-0.045em] text-blue"
                    />
                  </dd>
                  <dt className="mt-2 font-mono text-[9.5px] font-medium tracking-[0.05em] text-ink/70 uppercase lg:text-[11px]">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </Reveal>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {IG.reels.slice(0, 2).map((reel) => (
                <Reveal
                  as="figure"
                  key={reel.src}
                  className="reel card relative p-2"
                >
                  <div className="relative aspect-[9/16] overflow-hidden border border-ink">
                    <Image
                      src={withBasePath(reel.src)}
                      alt={`Frame from the ${reel.title}`}
                      fill
                      sizes="(min-width: 1024px) 20vw, 45vw"
                      className="object-cover"
                    />
                    <span className="reel-views absolute bottom-2.5 left-2.5 border border-ink bg-paper px-2.5 py-1 leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-blue">
                      {reel.views}
                      <small className="ml-1.5 font-mono text-[11px] font-medium tracking-normal text-ink/70">
                        views
                      </small>
                    </span>
                  </div>
                  <figcaption className="mt-2 font-mono text-[10.5px] font-medium tracking-[0.08em] text-ink/70 uppercase">
                    {reel.title}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Fig label="04" />
    </section>
  )
}
