import type { HowScreen, HowStep } from "@/src/config/work"
import { HowItWorks } from "@/src/sections/how-it-works"

const Sk = ({ w, on = false }: { w: string; on?: boolean }) => (
  <i className={on ? "sk bg-blue" : "sk"} style={{ width: w }} />
)

const Avatar = () => (
  <i className="size-7 shrink-0 rounded-full border border-ink bg-grid" />
)

/** Skeleton screens, one per step. They carry no copy, so nothing in them can be wrong. */
const SCREENS: Record<HowScreen, React.ReactNode> = {
  prompt: (
    <div data-play className="flex items-center gap-3 border border-ink p-3">
      <Sk w="58%" />
      <i className="h-5 w-px bg-blue" />
      <i className="ml-auto grid size-9 shrink-0 place-items-center bg-blue font-sans text-base text-paper not-italic">
        →
      </i>
    </div>
  ),
  code: (
    <div className="grid gap-2.5 border border-ink p-4">
      {[
        ["0%", "46%"],
        ["6%", "64%"],
        ["12%", "52%"],
        ["12%", "38%"],
        ["6%", "30%"],
      ].map(([indent, w], i) => (
        <span
          key={i}
          data-play
          className="block"
          style={{ paddingLeft: indent }}
        >
          <Sk w={w} on={i === 1} />
        </span>
      ))}
    </div>
  ),
  preview: (
    <div data-play className="border border-ink">
      <div className="flex items-center gap-1.5 border-b border-ink px-3 py-2.5">
        <i className="size-2 rounded-full bg-ink" />
        <i className="size-2 rounded-full border border-ink" />
        <i className="size-2 rounded-full border border-ink" />
        <span className="ml-3 block flex-1">
          <Sk w="60%" />
        </span>
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-3 p-4">
        <i className="h-20 border border-blue bg-tint" />
        <span className="grid content-start gap-2.5">
          <Sk w="80%" on />
          <Sk w="100%" />
          <Sk w="64%" />
        </span>
      </div>
    </div>
  ),
  plan: (
    <div className="grid gap-2">
      {["72%", "56%", "64%"].map((w, i) => (
        <div
          key={w}
          data-play
          className={
            i
              ? "flex items-center gap-3 border border-ink px-3 py-3"
              : "flex items-center gap-3 border border-blue bg-tint px-3 py-3"
          }
        >
          <span className="grid size-6 shrink-0 place-items-center border border-blue font-mono text-xs font-medium text-blue">
            {i + 1}
          </span>
          <Sk w={w} on={!i} />
        </div>
      ))}
    </div>
  ),
  lesson: (
    <div
      data-play
      className="grid grid-cols-[2fr_1fr] gap-3 border border-ink p-4"
    >
      <span className="grid content-start gap-2.5">
        <Sk w="50%" on />
        <Sk w="100%" />
        <Sk w="92%" />
        <Sk w="70%" />
      </span>
      <i className="min-h-20 border border-blue bg-tint" />
    </div>
  ),
  quiz: (
    <div className="border border-ink p-4">
      <span data-play className="grid gap-2.5">
        <Sk w="84%" />
        <Sk w="52%" />
      </span>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} data-play className="block min-w-0">
            <span
              data-pick={i === 1 ? "" : undefined}
              className={
                i === 1
                  ? "flex h-10 items-center gap-2 border border-blue bg-tint px-3 font-mono text-sm text-blue"
                  : "flex h-10 items-center gap-2 border border-ink px-3"
              }
            >
              <Sk w="55%" on={i === 1} />
              {i === 1 ? (
                <span data-tick className="ml-auto">
                  ✓
                </span>
              ) : null}
            </span>
          </span>
        ))}
      </div>
    </div>
  ),
  feed: (
    <div className="grid gap-2">
      {[0, 1].map((i) => (
        <div
          key={i}
          data-play
          className="flex items-start gap-3 border border-ink p-3"
        >
          <Avatar />
          <span className="grid min-w-0 flex-1 gap-2.5">
            <Sk w="40%" />
            <Sk w={i ? "70%" : "90%"} />
            {i ? null : <i className="h-14 border border-blue bg-tint" />}
          </span>
        </div>
      ))}
    </div>
  ),
  product: (
    <div
      data-play
      className="grid grid-cols-[1fr_1.4fr] gap-4 border border-ink p-4"
    >
      <i className="min-h-24 border border-blue bg-tint" />
      <span className="grid content-center gap-2.5">
        <Sk w="80%" on />
        <Sk w="45%" />
        <i className="mt-2 h-9 border border-ink" />
      </span>
    </div>
  ),
  buy: (
    <div className="grid gap-3 border border-ink p-4">
      <span data-play className="flex items-center gap-3">
        <i className="size-10 shrink-0 border border-blue bg-tint" />
        <span className="grid flex-1 gap-2.5">
          <Sk w="60%" />
          <Sk w="35%" />
        </span>
      </span>
      <span
        data-play
        className="flex h-11 items-center justify-center bg-blue font-mono text-sm text-paper"
      >
        <span data-tick>✓</span>
      </span>
    </div>
  ),
}

/** How it works for the smaller projects: a few plain steps, each with a skeleton screen. */
export const SimpleHow = ({ steps }: { steps: HowStep[] }) => (
  <HowItWorks
    steps={steps.map((step) => ({
      title: step.title,
      line: step.line,
      visual: (
        <div aria-hidden className="mx-auto max-w-[440px]">
          {SCREENS[step.screen]}
        </div>
      ),
    }))}
  />
)
