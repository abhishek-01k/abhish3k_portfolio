"use client"

import { Fit, Fig, SectionHeader } from "@/src/components/blueprint"
import { Logo } from "@/src/components/media"
import { WORK } from "@/src/config/constants"
import { revealScene, useScene } from "@/src/lib/motion"

/** 02. The experience timeline. Each row jumps to its case study. */
export const WorkIntro = () => {
  const ref = useScene(revealScene)

  return (
    <section
      ref={ref}
      id="work"
      data-nav="#work"
      className="relative scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-14 lg:px-16 lg:pt-28 lg:pb-24">
        <SectionHeader index="02" title={WORK.title} subtitle={WORK.subtitle} />

        <ol data-reveal className="work-tl mt-9 lg:mt-16">
          {WORK.rows.map((row) => (
            <li key={row.id}>
              <a
                href={`#${row.id}`}
                className={
                  row.current
                    ? "work-row rv card"
                    : "work-row work-past rv card"
                }
              >
                <span className="work-when">{row.dates}</span>
                <span className="flex min-w-0 items-center gap-4">
                  <Logo
                    src={row.logo}
                    round={row.logoRound}
                    className="size-11 xl:size-[52px]"
                  />
                  <span className="min-w-0 flex-1">
                    <Fit
                      value={row.name}
                      max={36}
                      maxMobile={32}
                      group="work-names"
                      numClassName="font-extrabold tracking-[-0.035em]"
                    />
                    <span className="mt-2 block font-mono text-[13px] font-medium text-ink/70">
                      {row.role}
                    </span>
                  </span>
                </span>
                <span className="work-what">{row.what}</span>
                {row.stat ? (
                  <span className="work-stat">
                    <Fit
                      value={row.stat.value}
                      max={46}
                      maxMobile={36}
                      group="work-stats"
                      numClassName="font-extrabold tracking-[-0.04em] text-blue"
                    />
                    <span className="mt-2 block font-mono text-xs font-medium tracking-[0.06em] text-ink/70 uppercase">
                      {row.stat.label}
                    </span>
                  </span>
                ) : (
                  <span className="work-stat flex flex-wrap gap-1.5">
                    {row.chips.map((chip) => (
                      <span
                        key={chip}
                        className="border border-ink bg-paper px-2 py-1 font-mono text-xs font-medium"
                      >
                        {chip}
                      </span>
                    ))}
                  </span>
                )}
                <span aria-hidden className="work-go">
                  ↓
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <Fig label="02" />
    </section>
  )
}
