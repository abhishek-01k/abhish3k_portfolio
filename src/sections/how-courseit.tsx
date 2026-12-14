import Image from "next/image"

import { COURSEIT } from "@/src/config/constants"
import { withBasePath } from "@/src/lib/utils"
import { HowItWorks } from "@/src/sections/how-it-works"

const EX = COURSEIT.example
const TEST = EX.placement
const PLAN = EX.planView
const QUIZ = EX.quiz

const SCREEN = "mx-auto max-w-[560px] border border-ink bg-paper text-left"
const HEAD =
  "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink px-4 py-3"
const OPTION =
  "flex min-h-11 items-center gap-3 border border-ink px-3 font-mono text-sm font-medium"

/** Step 1: the real video, and its link pasted into the input. */
const Paste = (
  <div className="mx-auto max-w-[560px] text-left">
    <figure data-play className="border border-ink bg-paper">
      <div className="relative aspect-video">
        <Image
          src={withBasePath(EX.thumbnail)}
          alt={`YouTube thumbnail of ${EX.author}'s video: ${EX.title}`}
          fill
          sizes="(min-width: 640px) 560px, 88vw"
          className="object-cover"
        />
      </div>
      <figcaption className="border-t border-ink px-3 py-2.5">
        <b className="block text-sm leading-snug font-semibold lg:text-base">
          {EX.title}
        </b>
        <span className="mt-1 block font-mono text-[11px] text-ink/70">
          {EX.author} · {EX.length}
        </span>
      </figcaption>
    </figure>
    <div
      data-play
      className="mt-3 flex h-[52px] items-center gap-3 border border-ink bg-paper pr-1.5 pl-3 font-mono text-xs font-medium lg:h-[60px] lg:text-sm"
    >
      <span className="yt" aria-hidden />
      <span data-overflow-ok data-type className="min-w-0 flex-1 truncate">
        {EX.source}
      </span>
      <span className="shrink-0 bg-blue px-3 py-2.5 font-sans text-sm font-semibold text-paper">
        Build course
      </span>
    </div>
  </div>
)

/** Step 2: question 1 of the placement test, with nothing answered. */
const Placement = (
  <div className={SCREEN}>
    <div className={HEAD}>
      <b className="pane-title">{TEST.title}</b>
      <span className="font-mono text-[11px] text-ink/70">{TEST.progress}</span>
    </div>
    <div className="px-4 py-4">
      <span
        data-play
        className="inline-block border border-blue bg-tint px-2 py-1 font-mono text-[11px] leading-snug font-medium text-blue"
      >
        {TEST.covers}
      </span>
      <p
        data-play
        className="mt-3 text-[17px] leading-snug font-semibold lg:text-xl"
      >
        {TEST.question}
      </p>
      <ul className="mt-4 grid gap-2">
        {TEST.options.map((option, i) => (
          <li key={option} data-play className={OPTION}>
            <span className="text-blue">{"ABC"[i]}</span>
            {option}
          </li>
        ))}
      </ul>
      <p
        data-play
        className="mt-3 font-mono text-xs font-medium text-ink/70 underline underline-offset-4"
      >
        {TEST.skip}
      </p>
    </div>
    <p className="border-t border-ink px-4 py-2.5 font-mono text-[11px] text-ink/70">
      {TEST.footer}
    </p>
  </div>
)

/** Step 3: the plan, Day 1 open, with the first four lessons. */
const Plan = (
  <div className={SCREEN}>
    <div className={HEAD}>
      <b className="pane-title">{PLAN.title}</b>
    </div>
    <div className="px-4 py-4">
      <div data-play className="flex flex-wrap gap-2 font-mono text-xs">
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
      <p data-play className="mt-3 font-mono text-xs font-medium text-ink/70">
        {PLAN.summary}
      </p>
      <ol className="mt-3 grid gap-2">
        {EX.firstLessons.map((lesson, i) => (
          <li
            key={lesson.title}
            data-play
            className="flex items-center gap-3 border border-ink px-3 py-2.5"
          >
            <span className="grid size-6 shrink-0 place-items-center border border-blue font-mono text-xs font-medium text-blue">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <b className="block text-[15px] leading-snug font-medium lg:text-[17px]">
                {lesson.title}
              </b>
              <span className="mt-0.5 block font-mono text-[11px] text-ink/70">
                {PLAN.rowNote}
              </span>
            </span>
            <span className="shrink-0 font-mono text-xs text-ink/70">
              {lesson.length}
            </span>
          </li>
        ))}
      </ol>
    </div>
  </div>
)

/** Step 4: a lesson quiz question, with the right answer picked. */
const Quiz = (
  <div className={SCREEN}>
    <div className={HEAD}>
      <b className="pane-title">{QUIZ.title}</b>
      <span className="font-mono text-[11px] text-ink/70">{QUIZ.label}</span>
    </div>
    <div className="px-4 py-4">
      <p data-play className="font-mono text-[11px] leading-snug text-ink/70">
        {QUIZ.note}
      </p>
      <p
        data-play
        className="mt-3 text-[17px] leading-snug font-semibold lg:text-xl"
      >
        {QUIZ.question}
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {QUIZ.options.map((option) => {
          const right = option === QUIZ.correct
          return (
            <li key={option} data-play className="min-w-0">
              <span
                data-pick={right ? "" : undefined}
                className={
                  right
                    ? "flex min-h-11 items-center gap-2 border border-blue bg-tint px-3 font-mono text-sm font-medium text-blue"
                    : OPTION
                }
              >
                {option}
                {right ? (
                  <span data-tick className="ml-auto whitespace-nowrap">
                    ✓ {QUIZ.correctLabel}
                  </span>
                ) : null}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  </div>
)

const VISUALS = [Paste, Placement, Plan, Quiz]

/** CourseIt, step by step, with the real screens of one real course. */
export const CourseItHow = () => (
  <HowItWorks
    steps={COURSEIT.how.map((step, i) => ({ ...step, visual: VISUALS[i] }))}
  />
)
