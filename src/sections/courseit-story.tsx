"use client"

import { Dimension, Fig, Fit, StatBlock } from "@/src/components/blueprint"
import { CaseHeader, Shot } from "@/src/components/media"
import { Needs } from "@/src/components/needs"
import { COURSEIT } from "@/src/config/constants"
import {
  BAR,
  boxIn,
  DESKTOP,
  gsap,
  MOBILE,
  useScene,
  type Scene,
} from "@/src/lib/motion"

const ROWS = ["52%", "64%", "41%", "58%"]
const STAT_CHARS = Math.max(...COURSEIT.stats.map((s) => s.value.length))
const fmt = (v: number) =>
  `${Math.round(v).toLocaleString("en-US")}${COURSEIT.counter.suffix}`

const build = (root: HTMLElement, desktop: boolean) => {
  const q = gsap.utils.selector(root)
  const pin = q(".story-pin")[0]
  const stage = q(".story-stage")[0]
  const input = q(".story-input")[0]
  const count = q(".story-count")[0]
  root.dataset.pinned = ""

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pin,
      start: `top ${BAR}`,
      end: "+=320%",
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  })

  // a: the link types itself into the centred input
  tl.fromTo(
    q(".story-url"),
    { clipPath: "inset(0 100% 0 0)" },
    { clipPath: "inset(0 0% 0 0)", ease: "steps(27)", duration: 1 },
    0
  )
  tl.from(
    input,
    {
      x: () => (desktop ? (stage.offsetWidth - input.offsetWidth) / 2 : 0),
      y: () => Math.round(stage.offsetHeight * 0.3),
      scale: desktop ? 1.2 : 1,
      ease: "steps(6)",
      duration: 0.8,
    },
    1.1
  )

  // b: lesson rows, outline then fill
  boxIn(tl, q(".story-row, .story-left .needs"), 2, 0.15)
  tl.from(
    q(".story-row > *"),
    { autoAlpha: 0, duration: 0.2, stagger: 0.04 },
    2.5
  )

  // c: quiz, daily plan, placement test
  if (!desktop) tl.to(q(".story-left"), { autoAlpha: 0, duration: 0.3 }, 3.4)
  boxIn(tl, q(".story-pane"), 3.7, 0.25)
  tl.from(
    q(".story-pane > *"),
    { autoAlpha: 0, duration: 0.25, stagger: 0.05 },
    4.1
  )

  // d: the product steps back, the counter lands
  const n = { v: 0 }
  tl.to(stage, { autoAlpha: 0, duration: 0.4 }, 5.2)
  tl.from(q(".story-ghost"), { autoAlpha: 0, duration: 0.4 }, 5.3)
  tl.from(
    q(".story-land"),
    { autoAlpha: 0, y: -32, ease: "steps(4)", duration: 0.35 },
    5.5
  )
  tl.to(
    n,
    {
      v: COURSEIT.counter.value,
      duration: 1,
      ease: "power2.out",
      onUpdate: () => {
        count.textContent = fmt(n.v)
      },
    },
    5.6
  )
  tl.from(
    q(".story-land .dim"),
    { clipPath: "inset(0 100% 0 0)", ease: "none", duration: 0.5 },
    6.1
  )
  tl.from(
    q(".story-stat"),
    { autoAlpha: 0, y: 16, duration: 0.3, stagger: 0.15 },
    6.4
  )
  tl.to({}, { duration: 0.6 })
  tl.fromTo(
    q(".story-rail b"),
    { scaleY: 0 },
    { scaleY: 1, ease: "none", duration: tl.duration() },
    0
  )

  return () => {
    delete root.dataset.pinned
    count.textContent = fmt(COURSEIT.counter.value)
  }
}

const scene: Scene = (mm, root) => {
  mm.add(DESKTOP, () => build(root, true))
  mm.add(MOBILE, () => build(root, false))
}

/** F2. Pinned story: a YouTube link becomes a course, then the counter lands. */
export const CourseItStory = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      id={COURSEIT.id}
      data-nav="#work"
      className="story relative scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] border-t border-ink px-5 pt-11 pb-10 lg:px-16 lg:pt-[72px] lg:pb-16">
        <CaseHeader {...COURSEIT} />
        <div className="mt-8 grid gap-5 lg:mt-11 lg:grid-cols-2">
          {COURSEIT.shots.map((shot) => (
            <Shot key={shot.src} {...shot} />
          ))}
        </div>
      </div>

      <div className="story-pin relative mx-auto flex max-w-[1440px] flex-col px-5 pt-8 pb-12 lg:px-16 lg:pt-10 lg:pb-14">
        <p className="font-mono text-[13px] font-medium tracking-[0.1em] text-blue uppercase">
          {COURSEIT.label} · {COURSEIT.name}
        </p>

        <div className="story-body relative mt-6 min-h-0 flex-1 lg:mt-8">
          <div className="story-stage relative grid h-full grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
            <div className="story-left flex min-h-0 flex-col gap-3.5">
              <div className="story-input card flex h-[60px] shrink-0 items-center gap-3 pr-2 pl-4 font-mono text-xs font-medium sm:text-base lg:h-[76px] lg:pr-2.5 lg:pl-5">
                <span className="yt" aria-hidden />
                <span
                  data-overflow-ok
                  className="story-url min-w-0 flex-1 truncate"
                >
                  {COURSEIT.url}
                </span>
                <span className="shrink-0 bg-blue px-3 py-3 font-sans text-sm font-semibold text-paper lg:px-[18px] lg:py-[15px] lg:text-base">
                  Build course
                </span>
              </div>
              {ROWS.map((w, i) => (
                <div
                  key={i}
                  aria-hidden
                  className="story-row flex items-center gap-3.5 border border-ink bg-paper px-4"
                >
                  <i className="plus" />
                  <b className="sk" style={{ width: w }} />
                </div>
              ))}
              <Needs className="self-start">course example</Needs>
            </div>

            <div className="story-right grid min-h-0 gap-6 lg:grid-rows-[1.25fr_1fr]">
              <div className="story-pane card flex min-h-[240px] flex-col p-5 lg:min-h-0 lg:p-6">
                <h3 className="pane-title">Quiz</h3>
                <span
                  aria-hidden
                  className="quiz-line sk mt-4 h-3.5 w-4/5 shrink-0"
                />
                <span
                  aria-hidden
                  className="quiz-line sk mt-3 h-3.5 w-[56%] shrink-0"
                />
                <div
                  aria-hidden
                  className="mt-auto grid grid-cols-2 gap-2.5 pt-5 font-mono text-sm font-medium lg:gap-3"
                >
                  {["A", "B", "C", "D"].map((o) => (
                    <div
                      key={o}
                      className={
                        o === "B"
                          ? "flex h-11 items-center gap-3 border border-blue bg-tint px-4 text-blue shadow-[inset_0_0_0_1px_var(--color-blue)] lg:h-[52px]"
                          : "flex h-11 items-center gap-3 border border-ink px-4 lg:h-[52px]"
                      }
                    >
                      {o}
                      <span
                        className={
                          o === "B" ? "sk flex-1 bg-blue" : "sk flex-1"
                        }
                      />
                      {o === "B" ? "✓" : null}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid min-h-0 gap-6 lg:grid-cols-[1.9fr_1fr]">
                <div className="story-pane card flex min-h-[190px] flex-col p-5 lg:min-h-0 lg:p-6">
                  <h3 className="pane-title">Daily plan</h3>
                  <div
                    aria-hidden
                    className="mt-4 grid min-h-0 flex-1 grid-cols-7 gap-2"
                  >
                    {[1, 1, 0.45, 0, 0, 0, 0].map((done, i) => (
                      <i
                        key={i}
                        className="border border-ink"
                        style={
                          done
                            ? {
                                borderColor: "var(--color-blue)",
                                background: `linear-gradient(to top, var(--color-blue) ${done * 100}%, transparent ${done * 100}%)`,
                              }
                            : undefined
                        }
                      />
                    ))}
                  </div>
                </div>
                <div className="story-pane card hidden min-h-0 flex-col p-6 lg:flex">
                  <h3 className="pane-title">Placement test</h3>
                  <div
                    aria-hidden
                    className="mt-4 flex min-h-0 flex-1 items-end gap-2"
                  >
                    {[38, 66, 100].map((h, i) => (
                      <i
                        key={h}
                        className={
                          i < 2
                            ? "flex-1 border border-blue bg-blue"
                            : "flex-1 border border-ink"
                        }
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden className="story-ghost">
            <i />
            <i />
          </div>

          <div className="story-land text-center">
            <Fit
              value={fmt(COURSEIT.counter.value)}
              max={262}
              cap="30svh"
              numClassName="story-count font-extrabold tracking-[-0.055em] text-blue tabular-nums"
            />
            <Dimension className="mx-auto mt-5 w-full max-w-[872px] lg:mt-6" />
            <p className="mt-3 font-serif text-4xl leading-none italic sm:text-5xl lg:text-[62px]">
              {COURSEIT.counter.label}
            </p>
            <div className="mx-auto mt-9 grid max-w-[900px] grid-cols-2 gap-x-5 gap-y-6 border-t border-ink pt-5 text-left sm:grid-cols-3 lg:mt-12">
              {COURSEIT.stats.map((s) => (
                <StatBlock
                  chars={STAT_CHARS}
                  key={s.label}
                  value={s.value}
                  label={s.label}
                  className="story-stat"
                />
              ))}
            </div>
          </div>
        </div>

        <div aria-hidden className="story-rail">
          <b />
        </div>
      </div>
      <Fig label="02.1" />
    </section>
  )
}
