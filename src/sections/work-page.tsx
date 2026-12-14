import Link from "next/link"

import { Fit } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { CaseHeader, Shot } from "@/src/components/media"
import { Reveal, RevealGroup } from "@/src/components/motion/reveal"
import { groupOf, GROUPS, workHref, type Work } from "@/src/config/work"
import { cn } from "@/src/lib/utils"
import { WorkBlocks } from "@/src/sections/work-blocks"

const Label = ({ children }: { children: React.ReactNode }) => (
  <Reveal
    as="h2"
    className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink"
  >
    {children}
  </Reveal>
)

const WRAP = "mx-auto max-w-[1440px] px-5 lg:px-16"

/**
 * The one template every job and project page uses: hero, headline numbers,
 * "What I built", stack, and links to the next one in the same group.
 * `lead`, `before` and `after` are where a project's animations go.
 */
export const WorkPage = ({
  work,
  lead,
  before,
  after,
}: {
  work: Work
  /** Shows the first headline number its own way, above the others. */
  lead?: React.ReactNode
  before?: React.ReactNode
  after?: React.ReactNode
}) => {
  const meta = GROUPS[work.kind]
  // previous and next stay inside the group: jobs with jobs, projects with projects
  const group = groupOf(work)
  const index = group.findIndex((w) => w.slug === work.slug)
  const prev = group[(index - 1 + group.length) % group.length]
  const next = group[(index + 1) % group.length]
  const others = [
    ...(group.length > 2 ? [{ work: prev, label: "← Previous" }] : []),
    ...(group.length > 1 ? [{ work: next, label: "Next →" }] : []),
  ]
  const fitGroup = `work-numbers-${work.slug}`
  const numbers = work.numbers.slice(lead ? 1 : 0, 4)

  return (
    <article>
      <header className={`${WRAP} pt-8 pb-12 lg:pt-12 lg:pb-20`}>
        <Link
          href={meta.anchor}
          className="inline-flex min-h-11 items-center font-mono text-[13px] font-medium text-ink/70 hover:text-deep"
        >
          ← {meta.all}
        </Link>
        <div className="mt-4 lg:mt-8">
          <CaseHeader
            label={`${meta.label} / 0${index + 1}`}
            name={work.name}
            logo={work.logo}
            logoRound={work.logoRound}
            logoFit={work.logoFit}
            logoPosition={work.logoPosition}
            line={work.line}
            role={work.role}
            dates={work.dates}
            href={work.href}
            site={work.site}
          />
        </div>
        <Reveal className="mt-8 lg:mt-12">
          <Shot {...work.hero} position={work.thumbPosition} priority />
        </Reveal>
      </header>

      {work.numbers.length ? (
        <section className="border-t border-ink">
          <div className={`${WRAP} py-12 lg:py-20`}>
            <Label>In numbers</Label>
            {lead ? <div className="mt-6">{lead}</div> : null}
            <dl
              className={cn(
                "grid gap-2.5 lg:gap-4",
                lead
                  ? "mt-2.5 grid-cols-1 sm:grid-cols-3 lg:mt-4"
                  : "mt-6 grid-cols-2 lg:grid-cols-4"
              )}
            >
              {numbers.map((stat) => (
                <Reveal
                  key={stat.label}
                  className="card px-4 py-4 lg:px-[22px] lg:py-6"
                >
                  <dd>
                    <Fit
                      value={stat.value}
                      max={64}
                      maxMobile={34}
                      group={fitGroup}
                      numClassName="font-extrabold tracking-[-0.045em] text-blue"
                    />
                  </dd>
                  <dt className="mt-2.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
                    {stat.label}
                  </dt>
                </Reveal>
              ))}
            </dl>
            {work.more.length ? (
              <RevealGroup
                as="dl"
                className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink pt-5"
              >
                {work.more.map((stat) => (
                  <Reveal
                    key={stat.label}
                    className="flex items-baseline gap-2.5"
                  >
                    <dd className="text-2xl leading-none font-bold tracking-[-0.03em] whitespace-nowrap lg:text-[28px]">
                      {stat.value}
                    </dd>
                    <dt className="font-mono text-[11px] text-ink/70 lg:text-[13px]">
                      {stat.label}
                    </dt>
                  </Reveal>
                ))}
              </RevealGroup>
            ) : null}
          </div>
        </section>
      ) : null}

      {before}

      <section className="border-t border-ink">
        <div className={`${WRAP} py-12 lg:py-20`}>
          <Label>What I built</Label>
          <div className="mt-8 lg:mt-12">
            <WorkBlocks blocks={work.blocks} />
          </div>
        </div>
      </section>

      {after}

      {work.stack.length ? (
        <section className="border-t border-ink">
          <div className={`${WRAP} py-12 lg:py-16`}>
            <Label>Stack</Label>
            <RevealGroup
              as="ul"
              className="mt-6 flex flex-wrap gap-2.5 font-mono text-[13px] font-medium lg:text-sm"
            >
              {work.stack.map((item) => (
                <Reveal
                  as="li"
                  key={item.label}
                  className="inline-flex min-h-10 items-center gap-2 border border-ink bg-paper px-3"
                >
                  {item.icon ? (
                    <BrandIcon name={item.icon} colored className="text-base" />
                  ) : null}
                  {item.label}
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      {others.length ? (
        <nav
          aria-label={`More ${meta.label.toLowerCase()}`}
          className="border-t border-ink"
        >
          <div
            className={`${WRAP} grid gap-[18px] py-12 sm:grid-cols-2 lg:py-16`}
          >
            {others.map(({ work: other, label }) => (
              <Reveal key={label} className="flex min-w-0">
                <Link
                  href={workHref(other)}
                  className="work-nav card flex min-h-24 flex-1 flex-col justify-between gap-3 p-5 lg:p-[26px]"
                >
                  <span className="font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase">
                    {label}
                  </span>
                  <b className="text-[28px] leading-none font-extrabold tracking-[-0.035em] lg:text-[40px]">
                    {other.name}
                  </b>
                </Link>
              </Reveal>
            ))}
          </div>
        </nav>
      ) : null}
    </article>
  )
}
