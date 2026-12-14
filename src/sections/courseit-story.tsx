"use client"

import Image from "next/image"

import { Reveal } from "@/src/components/motion/reveal"
import { COURSEIT } from "@/src/config/constants"
import {
  BAR,
  gsap,
  MOTION,
  onEnter,
  useScene,
  type Scene,
} from "@/src/lib/motion"
import { cn, withBasePath } from "@/src/lib/utils"

const EX = COURSEIT.example
const TEST = EX.placement
const PLAN = EX.planView
const QUIZ = EX.quiz
const STEPS = COURSEIT.how
const META = `${EX.author} · ${EX.lessons} lessons · ${EX.length}`

const PAPER = "#f5f4ef"
const INK = "#0e1530"

/** One frame needs room: a desktop window, or a tablet held upright. */
const ROOM = {
  motion: MOTION,
  desktop: "(min-width: 1024px) and (min-height: 640px)",
  tablet:
    "(min-width: 768px) and (max-width: 1023.98px) and (min-height: 820px)",
}

/** Adds one scene's own motion to a timeline at `at`. Returns when it ends. */
const play = (tl: gsap.core.Timeline, win: Element, at: number) => {
  const all = (selector: string) => win.querySelectorAll<HTMLElement>(selector)
  let t = at

  // the link types itself, then the button is pressed
  all("[data-type]").forEach((el) => {
    tl.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: `steps(${Math.max(8, (el.textContent ?? "").length)})`,
        duration: 1,
      },
      t
    )
    t += 1.1
  })
  const press = all("[data-press]")
  if (press.length) {
    tl.to(press, { scale: 0.9, duration: 0.12, repeat: 1, yoyo: true }, t)
    t += 0.3
  }

  // parts build in one by one
  const parts = all("[data-play]")
  if (parts.length) {
    tl.fromTo(
      parts,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.14 },
      t
    )
    t += 0.3 + (parts.length - 1) * 0.14
  }

  // an option is picked, then things get ticked
  const picks = all("[data-pick]")
  if (picks.length) {
    tl.from(
      picks,
      { backgroundColor: PAPER, borderColor: INK, color: INK, duration: 0.25 },
      t + 0.25
    )
    t += 0.5
  }
  const ticks = all("[data-tick]")
  if (ticks.length) {
    tl.from(
      ticks,
      { autoAlpha: 0, scale: 0.4, duration: 0.2, stagger: 0.25 },
      t + 0.15
    )
    tl.from(
      all("[data-known]"),
      { opacity: 1, duration: 0.2, stagger: 0.25 },
      t + 0.15
    )
    t += 0.35 + (ticks.length - 1) * 0.25
  }
  return t
}

/** Room to pin: every scene plays in the same frame as you scroll. */
const pinned = (root: HTMLElement) => {
  const q = gsap.utils.selector(root)
  const wins: HTMLElement[] = q(".story-win")
  const caps: HTMLElement[] = q(".story-cap")
  const input: HTMLElement | undefined = q(".story-input")[0]
  root.dataset.pinned = ""

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: q(".story-pin")[0],
      start: `top ${BAR}`,
      end: "+=460%",
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  })

  let t = 0
  wins.forEach((win, i) => {
    if (i) {
      // the caption changes and the next screen comes up in the same frame
      tl.fromTo(
        caps[i - 1],
        { autoAlpha: 1, y: 0 },
        { autoAlpha: 0, y: -14, duration: 0.25, immediateRender: false },
        t
      )
      tl.fromTo(
        caps[i],
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.25 },
        t + 0.25
      )
      tl.fromTo(win, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, t + 0.1)
      tl.fromTo(
        wins[i - 1],
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.1, immediateRender: false },
        t + 0.4
      )
      t += 0.5
    }
    t = play(tl, win, t)
    if (!i && input) {
      // the input starts in the middle of the frame, then moves up to make room
      const screen = input.parentElement
      tl.fromTo(
        input,
        {
          y: () =>
            ((screen?.clientHeight ?? 0) - input.offsetHeight) / 2 -
            input.offsetTop,
        },
        { y: 0, duration: 0.5, ease: "power2.inOut" },
        t + 0.1
      )
      t += 0.6
    } else t += 0.7
  })
  tl.fromTo(
    q(".story-rail b"),
    { scaleX: 0 },
    { scaleX: 1, ease: "none", duration: t },
    0
  )

  return () => {
    delete root.dataset.pinned
  }
}

/** No room to pin: each scene has its own frame and plays as it scrolls in. */
const stacked = (root: HTMLElement) => {
  root.querySelectorAll<HTMLElement>(".story-scene").forEach((item) => {
    const win = item.querySelector(".story-win")
    if (!win) return
    const tl = onEnter(item, "top 78%")
    tl.from(item, { autoAlpha: 0, y: 32, duration: 0.5, ease: "power2.out" })
    play(tl, win, 0.35)
  })
}

const scene: Scene = (mm, root) => {
  mm.add(ROOM, (context) => {
    const { motion, desktop, tablet } = context.conditions ?? {}
    if (!motion) return
    return desktop || tablet ? pinned(root) : stacked(root)
  })
}

const OPTION =
  "flex min-h-11 items-center gap-3 border border-ink px-3 font-mono text-sm font-medium"
const PICKED = "border-blue bg-tint text-blue"
const QUESTION = "mt-2.5 text-[17px] leading-snug font-semibold xl:text-xl"

/** The link input. `echo` is the copy that stays on top once the course is built. */
const Input = ({ echo = false }: { echo?: boolean }) => (
  <div
    aria-hidden={echo || undefined}
    className={cn(
      "h-[52px] shrink-0 items-center gap-3 border border-ink bg-paper pr-1.5 pl-3 font-mono text-xs font-medium lg:h-[60px] lg:text-sm",
      echo ? "story-echo mb-3" : "story-input flex"
    )}
  >
    <span className="yt" aria-hidden />
    <span
      data-overflow-ok
      data-type={echo ? undefined : ""}
      className="min-w-0 flex-1 truncate"
    >
      {EX.source}
    </span>
    <span
      data-press={echo ? undefined : ""}
      className="shrink-0 bg-blue px-3 py-2.5 font-sans text-sm font-semibold text-paper"
    >
      Build course
    </span>
  </div>
)

const Head = ({ title, side }: { title: string; side?: string }) => (
  <div className="mb-3 flex shrink-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink pb-2.5">
    <b className="pane-title">{title}</b>
    {side ? (
      <span className="font-mono text-[11px] text-ink/70">{side}</span>
    ) : null}
  </div>
)

/** One lesson row. `known` ticks it off; `note` is the line under the title. */
const Lesson = ({
  index,
  build = false,
  known = false,
  note,
}: {
  index: number
  build?: boolean
  known?: boolean
  note?: string
}) => {
  const lesson = EX.firstLessons[index]
  return (
    <li
      data-play={build ? "" : undefined}
      className={cn(
        "story-row flex items-center gap-3 border border-ink px-3",
        note && "story-row-tall"
      )}
    >
      <span className="relative grid size-6 shrink-0 place-items-center border border-blue font-mono text-xs font-medium text-blue">
        {index + 1}
        {known ? (
          <span
            data-tick
            aria-hidden
            className="absolute -inset-px grid place-items-center bg-blue text-paper"
          >
            ✓
          </span>
        ) : null}
      </span>
      <span
        data-known={known ? "" : undefined}
        className={cn("min-w-0 flex-1", known && "opacity-60")}
      >
        <b
          data-overflow-ok
          className="story-row-title block text-[15px] leading-snug font-medium lg:text-[17px]"
        >
          {lesson.title}
        </b>
        {note ? (
          <span className="block font-mono text-[11px] text-ink/70">
            {note}
          </span>
        ) : null}
      </span>
      <span className="shrink-0 font-mono text-xs text-ink/70">
        {lesson.length}
      </span>
    </li>
  )
}

/** Scene 1: the link is typed into the input and "Build course" is pressed. */
const Paste = <Input />

/** Scene 2: the real video shows up as a course. */
const Course = (
  <>
    <Input echo />
    <figure className="flex min-h-0 flex-col border border-ink">
      <div data-play className="relative aspect-video min-h-0">
        <Image
          src={withBasePath(EX.thumbnail)}
          alt={`YouTube thumbnail of ${EX.author}'s video: ${EX.title}`}
          fill
          sizes="(min-width: 1024px) 800px, 92vw"
          className="object-cover"
        />
      </div>
      <figcaption className="shrink-0 border-t border-ink px-3 py-2.5">
        <b
          data-play
          className="block text-sm leading-snug font-semibold lg:text-base"
        >
          {EX.title}
        </b>
        <span
          data-play
          className="mt-1 block font-mono text-[11px] text-ink/70"
        >
          {META}
        </span>
      </figcaption>
    </figure>
  </>
)

/** Scene 3: the lessons build in, one row at a time. */
const Lessons = (
  <>
    <div
      aria-hidden
      className="story-echo mb-3 shrink-0 items-center gap-3 border border-ink p-2"
    >
      <span className="relative aspect-video w-24 shrink-0">
        <Image
          src={withBasePath(EX.thumbnail)}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
        />
      </span>
      <span className="min-w-0">
        <b className="line-clamp-2 text-sm leading-snug font-semibold">
          {EX.title}
        </b>
        <span
          data-overflow-ok
          className="mt-0.5 block truncate font-mono text-[11px] text-ink/70"
        >
          {META}
        </span>
      </span>
    </div>
    <ol className="story-rows">
      {EX.firstLessons.map((lesson, i) => (
        <Lesson key={lesson.title} index={i} build />
      ))}
    </ol>
    <p
      data-play
      className="mt-2.5 shrink-0 font-mono text-[11px] font-medium text-ink/70"
    >
      + {EX.lessons - EX.firstLessons.length} more lessons
    </p>
  </>
)

/** Scene 4: question 1 of the placement test, then the known lessons tick off. */
const Placement = (
  <>
    <Head title={TEST.title} side={TEST.progress} />
    <span className="shrink-0 self-start border border-blue bg-tint px-2 py-1 font-mono text-[11px] leading-snug font-medium text-blue">
      {TEST.covers}
    </span>
    <p className={QUESTION}>{TEST.question}</p>
    <ul className="mt-3 grid shrink-0 grid-cols-3 gap-2">
      {TEST.options.map((option, i) => {
        const picked = option === TEST.picked
        return (
          <li
            key={option}
            data-pick={picked ? "" : undefined}
            className={cn(OPTION, picked && PICKED)}
          >
            <span className="text-blue">{"ABC"[i]}</span>
            {option}
          </li>
        )
      })}
    </ul>
    <p className="mt-2.5 shrink-0 font-mono text-xs font-medium text-ink/70 underline underline-offset-4">
      {TEST.skip}
    </p>
    <ol className="story-rows mt-3">
      {EX.firstLessons.slice(0, TEST.known + 1).map((lesson, i) => (
        <Lesson key={lesson.title} index={i} known={i < TEST.known} />
      ))}
    </ol>
  </>
)

/** Scene 5: the plan, Day 1 open, with the first four lessons. */
const Plan = (
  <>
    <Head title={PLAN.title} />
    <div className="flex shrink-0 flex-wrap gap-2 font-mono text-xs">
      {PLAN.tabs.map((tab, i) => (
        <span
          key={tab}
          className={
            i
              ? "border border-ink px-3 py-2 font-medium"
              : "border border-blue bg-blue px-3 py-2 font-medium text-paper"
          }
        >
          {tab}
        </span>
      ))}
    </div>
    <p className="mt-2.5 shrink-0 font-mono text-xs font-medium text-ink/70">
      {PLAN.summary}
    </p>
    <ol className="story-rows mt-2.5">
      {EX.firstLessons.slice(0, 4).map((lesson, i) => (
        <Lesson key={lesson.title} index={i} build note={PLAN.rowNote} />
      ))}
    </ol>
  </>
)

/** Scene 6: a lesson quiz question, with the right answer picked. */
const Quiz = (
  <>
    <Head title={QUIZ.title} side={QUIZ.label} />
    <div className="story-mid flex flex-col">
      <p className="font-mono text-[11px] leading-snug text-ink/70">
        {QUIZ.note}
      </p>
      <p className={QUESTION}>{QUIZ.question}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {QUIZ.options.map((option) => {
          const right = option === QUIZ.correct
          return (
            <li
              key={option}
              data-pick={right ? "" : undefined}
              className={cn(OPTION, "gap-2", right && PICKED)}
            >
              {option}
              {right ? (
                <span data-tick className="ml-auto whitespace-nowrap">
                  ✓ {QUIZ.correctLabel}
                </span>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  </>
)

const SCREENS = [Paste, Course, Lessons, Placement, Plan, Quiz]

/**
 * How CourseIt works, as one story with the real data of one real course.
 * With room and motion, one browser frame is pinned and plays every scene as
 * you scroll, with a caption beside it. On a phone each scene has its own
 * small frame and plays as it scrolls in. With reduced motion every scene is
 * shown in its final state, one under another.
 */
export const CourseItStory = () => {
  const ref = useScene(scene)

  return (
    <section ref={ref} className="story relative border-t border-ink">
      <div className="story-pin mx-auto flex max-w-[1440px] flex-col px-5 py-12 lg:px-16 lg:py-20">
        <Reveal
          as="h2"
          className="flex shrink-0 items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink"
        >
          How it works
        </Reveal>

        <ol className="story-scenes mt-8 lg:mt-12">
          {STEPS.map((step, i) => (
            <li key={step.title} className="story-scene">
              <div className="story-cap">
                <span className="font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase">
                  Step 0{i + 1} / 0{STEPS.length}
                </span>
                <h3 className="mt-2 text-[30px] leading-none font-extrabold tracking-[-0.035em] lg:text-[36px] xl:text-[44px]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[460px] text-base leading-snug text-ink/70 lg:text-xl">
                  {step.line}
                </p>
              </div>
              <div className="story-win card flex flex-col">
                <div
                  aria-hidden
                  className="flex h-9 shrink-0 items-center gap-1.5 border-b border-ink px-3"
                >
                  <i className="size-2 border border-ink" />
                  <i className="size-2 border border-ink" />
                  <i className="size-2 border border-ink" />
                  <span className="ml-2 border border-ink px-2 py-0.5 font-mono text-[11px] leading-snug text-ink/70">
                    {COURSEIT.site}
                  </span>
                </div>
                <div className="story-screen relative flex min-h-0 flex-1 flex-col p-4 lg:p-5">
                  {SCREENS[i]}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div aria-hidden className="story-rail">
          <b />
        </div>
      </div>
    </section>
  )
}
