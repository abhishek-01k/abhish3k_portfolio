import { Fragment } from "react"

import {
  Dimension,
  Fit,
  SectionTitle,
  StatBlock,
} from "@/src/components/blueprint"
import { Reveal } from "@/src/components/motion/reveal"
import { Needs } from "@/src/components/needs"
import { COURSEIT } from "@/src/config/constants"

const P = COURSEIT.pipeline

/** F3. The CourseIt pipeline as a technical diagram, plus Detail A. */
export const Pipeline = () => (
  <section className="relative border-t border-ink">
    <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-16 lg:py-32">
      <SectionTitle title={P.title}>
        {P.line[0]} <span className="text-blue">{P.line[1]}</span>
      </SectionTitle>

      <Reveal className="mt-12 lg:mt-16">
        <Dimension label={P.dimension} />
      </Reveal>
      <div className="mt-7 flex flex-col items-stretch lg:flex-row">
        {P.steps.map((step, i) => (
          <Fragment key={step.word}>
            <Reveal
              className={
                i === P.steps.length - 1
                  ? "relative flex min-w-0 flex-1 items-center gap-4 border border-blue bg-blue px-5 py-5 text-paper lg:h-44 lg:flex-col lg:items-start lg:gap-0 lg:pt-9"
                  : "card relative flex min-w-0 flex-1 items-center gap-4 px-5 py-5 lg:h-44 lg:flex-col lg:items-start lg:gap-0 lg:pt-9"
              }
            >
              <b className="bn">{i + 1}</b>
              <h3 className="min-w-0 flex-1 pl-10 lg:w-full lg:flex-none lg:pl-0">
                <Fit
                  value={step.word}
                  max={32}
                  maxMobile={24}
                  group="pipe"
                  numClassName="font-bold tracking-[-0.025em]"
                />
              </h3>
              {step.tool ? (
                <span className="ml-auto max-w-[45%] text-right font-mono text-[11px] leading-snug font-medium text-blue lg:mt-auto lg:ml-0 lg:max-w-none lg:text-left lg:text-xs">
                  {step.tool}
                </span>
              ) : null}
            </Reveal>
            {i < P.steps.length - 1 ? (
              <Reveal as="i" aria-hidden className="pipe-arrow" />
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
        <Reveal className="card px-6 py-6 lg:px-7">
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
        </Reveal>
        <div className="grid grid-cols-2 gap-3">
          <Reveal className="card flex flex-col justify-center p-5">
            <StatBlock
              value={P.stat.value}
              label={P.stat.label}
              max={56}
              numClassName="text-blue"
            />
          </Reveal>
          <Needs>day 2 cause and fix</Needs>
        </div>
      </div>
    </div>
  </section>
)
