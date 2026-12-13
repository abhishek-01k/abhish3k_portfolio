"use client"

import { Fragment } from "react"

import { Fig, Fit, StatBlock } from "@/src/components/blueprint"
import { CaseHeader, Shot } from "@/src/components/media"
import { Needs } from "@/src/components/needs"
import { TRIGGERFY } from "@/src/config/constants"
import {
  boxIn,
  DESKTOP,
  MOBILE,
  onEnter,
  useScene,
  type Scene,
} from "@/src/lib/motion"

const STEP_CHARS = Math.max(...TRIGGERFY.steps.map((s) => s.length))

const Avatar = ({ on = false }: { on?: boolean }) => (
  <span
    className={
      on
        ? "size-6 shrink-0 rounded-full border border-blue bg-blue lg:size-[30px]"
        : "size-6 shrink-0 rounded-full border border-ink bg-grid lg:size-[30px]"
    }
  />
)

/** Skeleton mini screens, one per funnel step. No copy, so nothing here can be wrong. */
const SCREENS = [
  <>
    <div className="flex items-center gap-2.5">
      <Avatar />
      <span className="sk flex-1" />
    </div>
    <span className="sk w-3/4" />
    <div className="mt-auto flex items-center gap-2.5">
      <Avatar on />
      <span className="sk w-2/5" />
    </div>
  </>,
  <>
    <div className="w-[70%] border border-ink p-3">
      <span className="sk" />
    </div>
    <div className="w-[70%] self-end border border-blue bg-blue p-3">
      <span className="sk bg-paper/60" />
      <span className="sk mt-2 w-1/2 bg-paper/60" />
    </div>
  </>,
  <>
    <span className="sk w-3/5" />
    <div className="my-auto border border-blue bg-tint py-2 text-center text-xl text-blue">
      ↗
    </div>
    <span className="sk w-[44%]" />
  </>,
  <>
    {[0, 1, 2, 3].map((i) => (
      <div
        key={i}
        className={
          i === 3
            ? "hidden items-center gap-2.5 lg:flex"
            : "flex items-center gap-2.5"
        }
      >
        <Avatar />
        <span className="sk flex-1" />
      </div>
    ))}
  </>,
]

const scene: Scene = (mm, root) => {
  const run = (desktop: boolean) => {
    const funnel = root.querySelector(".funnel")
    if (!funnel) return
    const steps = Array.from(root.querySelectorAll(".funnel-step"))
    const links = Array.from(root.querySelectorAll(".funnel-link"))
    const tl = onEnter(funnel)

    steps.forEach((step, i) => {
      const t = i * 0.7
      boxIn(tl, step, t)
      tl.from(
        step.querySelectorAll(".funnel-ui > *"),
        { autoAlpha: 0, duration: 0.2, stagger: 0.08 },
        t + 0.3
      )
      const link = links[i]
      if (!desktop || !link) return
      const packet = link.querySelector("b")
      tl.from(
        link,
        { scaleX: 0, transformOrigin: "0 50%", ease: "none", duration: 0.25 },
        t + 0.45
      )
      tl.fromTo(
        packet,
        { left: "0%", autoAlpha: 1 },
        { left: "100%", ease: "steps(5)", duration: 0.3 },
        t + 0.45
      )
      if (i < links.length - 1) tl.set(packet, { autoAlpha: 0 })
    })
    tl.from(
      ".funnel-foot > *",
      { autoAlpha: 0, y: 16, duration: 0.3, stagger: 0.1 },
      ">"
    )
  }
  mm.add(DESKTOP, () => run(true))
  mm.add(MOBILE, () => run(false))
}

/** F5. Triggerfy funnel: comment, DM, click, CRM. */
export const Triggerfy = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      id={TRIGGERFY.id}
      data-nav="#work"
      className="relative scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] border-t border-ink px-5 pt-11 pb-24 lg:px-16 lg:pt-[72px] lg:pb-32">
        <CaseHeader {...TRIGGERFY} />
        <div className="mt-8 grid gap-5 lg:mt-11 lg:grid-cols-2">
          {TRIGGERFY.shots.map((shot) => (
            <Shot key={shot.src} {...shot} />
          ))}
        </div>

        <div className="funnel mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:flex lg:gap-0">
          {TRIGGERFY.steps.map((step, i) => (
            <Fragment key={step}>
              <div className="funnel-step card flex h-[220px] min-w-0 flex-col p-4 lg:h-[400px] lg:flex-1 lg:p-[22px]">
                <h3>
                  <Fit
                    value={step}
                    max={40}
                    chars={STEP_CHARS}
                    numClassName="font-bold tracking-[-0.03em]"
                  />
                </h3>
                <div
                  aria-hidden
                  className="funnel-ui mt-4 flex min-h-0 flex-1 flex-col gap-3 border border-ink p-3 lg:mt-6 lg:p-4"
                >
                  {SCREENS[i]}
                </div>
              </div>
              {i < TRIGGERFY.steps.length - 1 ? (
                <i aria-hidden className="funnel-link">
                  <b />
                </i>
              ) : null}
            </Fragment>
          ))}
        </div>

        {TRIGGERFY.stats.length ? (
          <div className="funnel-foot mt-10 grid grid-cols-2 gap-5 border-t border-ink pt-5 sm:grid-cols-3">
            {TRIGGERFY.stats.slice(0, 3).map((s) => (
              <StatBlock key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        ) : null}

        <div className="funnel-foot mt-10 flex flex-wrap items-center justify-between gap-5">
          <ul className="flex flex-wrap gap-2.5">
            {TRIGGERFY.stack.slice(0, 4).map((chip, i) => (
              <li
                key={chip}
                className={
                  i === 3
                    ? "border border-blue bg-paper px-3.5 py-2 font-mono text-[13px] font-medium text-blue"
                    : "border border-ink bg-paper px-3.5 py-2 font-mono text-[13px] font-medium"
                }
              >
                {chip}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            {TRIGGERFY.stats.length ? null : (
              <Needs>usage numbers: confirm they can be public</Needs>
            )}
          </div>
        </div>
      </div>
      <Fig label="02.2" />
    </section>
  )
}
