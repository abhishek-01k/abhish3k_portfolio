"use client"

import { Fragment } from "react"

import {
  Dimension,
  Fig,
  Fit,
  SectionTitle,
  StatBlock,
} from "@/src/components/blueprint"
import { Needs } from "@/src/components/needs"
import { COURSEIT } from "@/src/config/constants"
import { boxIn, MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

const P = COURSEIT.pipeline
const WORD_CHARS = Math.max(...P.steps.map((s) => s.word.length))

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const pipe = root.querySelector(".pipe")
    const detail = root.querySelector(".pipe-detail")
    if (!pipe || !detail) return

    const tl = onEnter(pipe)
    tl.from(
      ".pipe-dim",
      { clipPath: "inset(0 100% 0 0)", ease: "none", duration: 0.6 },
      0
    )
    boxIn(tl, ".pipe-node", 0.2, 0.14)
    tl.from(".pipe-arrow", { autoAlpha: 0, duration: 0.2, stagger: 0.14 }, 0.5)
    tl.from(
      ".bn",
      {
        scale: 0.4,
        autoAlpha: 0,
        ease: "steps(3)",
        duration: 0.25,
        stagger: 0.14,
      },
      0.6
    )

    const tl2 = onEnter(detail, "top 80%")
    boxIn(tl2, ".pipe-box", 0, 0.15)
    tl2.from(
      ".tl > *",
      { autoAlpha: 0, x: -16, duration: 0.3, stagger: 0.2 },
      0.5
    )
  })
}

/** F3. The CourseIt pipeline as a technical diagram, plus Detail A. */
export const Pipeline = () => {
  const ref = useScene(scene)

  return (
    <section ref={ref} data-nav="#work" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-16 lg:py-32">
        <SectionTitle title={P.title}>
          {P.line[0]} <span className="text-blue">{P.line[1]}</span>
        </SectionTitle>

        <Dimension label={P.dimension} className="pipe-dim mt-12 lg:mt-16" />
        <div className="pipe mt-7 flex flex-col items-stretch lg:flex-row">
          {P.steps.map((step, i) => (
            <Fragment key={step.word}>
              <div
                className={
                  i === P.steps.length - 1
                    ? "pipe-node pipe-end relative flex min-w-0 flex-1 items-center gap-4 border border-blue bg-blue px-5 py-5 text-paper lg:h-44 lg:flex-col lg:items-start lg:gap-0 lg:pt-9"
                    : "pipe-node card relative flex min-w-0 flex-1 items-center gap-4 px-5 py-5 lg:h-44 lg:flex-col lg:items-start lg:gap-0 lg:pt-9"
                }
              >
                <b className="bn">{i + 1}</b>
                <h3 className="min-w-0 flex-1 pl-10 lg:w-full lg:flex-none lg:pl-0">
                  <Fit
                    value={step.word}
                    max={32}
                    chars={WORD_CHARS}
                    numClassName="font-bold tracking-[-0.025em]"
                  />
                </h3>
                {step.tool ? (
                  <span className="ml-auto max-w-[45%] text-right font-mono text-[11px] leading-snug font-medium text-blue lg:mt-auto lg:ml-0 lg:max-w-none lg:text-left lg:text-xs">
                    {step.tool}
                  </span>
                ) : null}
              </div>
              {i < P.steps.length - 1 ? (
                <i aria-hidden className="pipe-arrow" />
              ) : null}
            </Fragment>
          ))}
        </div>

        <div className="pipe-detail mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <div className="pipe-box card px-6 py-6 lg:px-7">
            <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-blue uppercase">
              Detail A
            </span>
            <ol className="tl mt-9 grid gap-y-7 border-ink sm:grid-cols-3 sm:border-t">
              {P.detail.map((point) => (
                <li
                  key={point.text}
                  className={point.bad ? "tl-point tl-bad" : "tl-point"}
                >
                  {point.text}
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="pipe-box card flex flex-col justify-center p-5">
              <StatBlock
                value={P.stat.value}
                label={P.stat.label}
                max={56}
                numClassName="text-blue"
              />
            </div>
            <Needs>day 2 cause and fix</Needs>
          </div>
        </div>
      </div>
      <Fig label="02.1" />
    </section>
  )
}
