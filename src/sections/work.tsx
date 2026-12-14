"use client"

import Link from "next/link"

import { Fit, Fig, SectionHeader } from "@/src/components/blueprint"
import { Logo } from "@/src/components/media"
import { WORK } from "@/src/config/constants"
import { JOBS, workHref } from "@/src/config/work"
import { revealScene, useScene } from "@/src/lib/motion"
import { WorkBlocks } from "@/src/sections/work-blocks"

/**
 * 02. Work is jobs. The timeline has one row per job; under it each job is
 * told inline, one story per row, with a link to its detail page.
 */
export const Work = () => {
  const ref = useScene(revealScene)

  return (
    <section
      ref={ref}
      id="work"
      data-nav="#work"
      className="relative scroll-mt-16 border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader index="02" title={WORK.title} subtitle={WORK.subtitle} />

        <ol data-reveal className="work-tl mt-9 lg:mt-16">
          {JOBS.map((job) => (
            <li key={job.slug}>
              <Link
                href={workHref(job)}
                className={
                  job.dates.endsWith("now")
                    ? "work-row rv card"
                    : "work-row work-past rv card"
                }
              >
                <span className="work-when">{job.dates}</span>
                <span className="flex min-w-0 items-center gap-4">
                  {job.logo ? (
                    <Logo
                      src={job.logo}
                      round={job.logoRound}
                      className="size-11 xl:size-[52px]"
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <Fit
                      value={job.name}
                      max={36}
                      maxMobile={32}
                      group="work-names"
                      numClassName="font-extrabold tracking-[-0.035em]"
                    />
                    <span className="mt-2 block font-mono text-[13px] font-medium text-ink/70">
                      {job.role}
                    </span>
                  </span>
                </span>
                <span className="work-what">{job.line}</span>
                {job.tileStat ? (
                  <span className="work-stat">
                    <Fit
                      value={job.tileStat.value}
                      max={46}
                      maxMobile={36}
                      group="work-stats"
                      numClassName="font-extrabold tracking-[-0.04em] text-blue"
                    />
                    <span className="mt-2 block font-mono text-xs font-medium tracking-[0.06em] text-ink/70 uppercase">
                      {job.tileStat.label}
                    </span>
                  </span>
                ) : (
                  <span className="work-stat" />
                )}
                <span aria-hidden className="work-go">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>

        {JOBS.map((job) => (
          <div key={job.slug} className="mt-14 lg:mt-24">
            <h3 className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink">
              {job.name}: {WORK.storiesLabel}
            </h3>
            <div className="mt-10 lg:mt-16">
              <WorkBlocks blocks={job.blocks} reveal />
            </div>
            <Link href={workHref(job)} className="btn mt-12 lg:mt-20">
              {WORK.more} {job.name} →
            </Link>
          </div>
        ))}
      </div>
      <Fig label="02" />
    </section>
  )
}
