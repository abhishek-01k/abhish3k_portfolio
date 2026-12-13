import Link from "next/link"

import { Fit } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { CaseHeader, Shot } from "@/src/components/media"
import { WORKS, workHref, type Work } from "@/src/config/work"

const Label = ({ children }: { children: React.ReactNode }) => (
  <h2 className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink">
    {children}
  </h2>
)

const WRAP = "mx-auto max-w-[1440px] px-5 lg:px-16"

/**
 * The one template every project page uses: hero, headline numbers,
 * "What I built", stack, and links to the next project.
 * `before` and `after` are where a project's animations go.
 */
export const WorkPage = ({
  work,
  before,
  after,
}: {
  work: Work
  before?: React.ReactNode
  after?: React.ReactNode
}) => {
  const index = WORKS.findIndex((w) => w.slug === work.slug)
  const prev = WORKS[(index - 1 + WORKS.length) % WORKS.length]
  const next = WORKS[(index + 1) % WORKS.length]
  const group = `work-numbers-${work.slug}`

  return (
    <article>
      <header className={`${WRAP} pt-8 pb-12 lg:pt-12 lg:pb-20`}>
        <Link
          href="/#work"
          className="inline-flex min-h-11 items-center font-mono text-[13px] font-medium text-ink/70 hover:text-deep"
        >
          ← All work
        </Link>
        <div className="mt-4 lg:mt-8">
          <CaseHeader
            label={`Work / 0${index + 1}`}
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
        <Shot
          {...work.hero}
          position={work.thumbPosition}
          priority
          className="mt-8 lg:mt-12"
        />
      </header>

      {work.numbers.length ? (
        <section className="border-t border-ink">
          <div className={`${WRAP} py-12 lg:py-20`}>
            <Label>In numbers</Label>
            <dl className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
              {work.numbers.slice(0, 4).map((stat) => (
                <div
                  key={stat.label}
                  className="card px-4 py-4 lg:px-[22px] lg:py-6"
                >
                  <dd>
                    <Fit
                      value={stat.value}
                      max={64}
                      maxMobile={34}
                      group={group}
                      numClassName="font-extrabold tracking-[-0.045em] text-blue"
                    />
                  </dd>
                  <dt className="mt-2.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
            {work.more.length ? (
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink pt-5">
                {work.more.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2.5">
                    <dd className="text-2xl leading-none font-bold tracking-[-0.03em] whitespace-nowrap lg:text-[28px]">
                      {stat.value}
                    </dd>
                    <dt className="font-mono text-[11px] text-ink/70 lg:text-[13px]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </section>
      ) : null}

      {before}

      <section className="border-t border-ink">
        <div className={`${WRAP} py-12 lg:py-20`}>
          <Label>What I built</Label>
          <div className="mt-8 grid gap-12 lg:mt-12 lg:gap-20">
            {work.blocks.slice(0, 6).map((block, i) => (
              <div
                key={block.title}
                className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-2 lg:gap-16"
              >
                <div
                  className={
                    i % 2 && block.shot ? "min-w-0 lg:order-2" : "min-w-0"
                  }
                >
                  <span className="font-mono text-[13px] font-medium text-blue">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-[32px] leading-none font-extrabold tracking-[-0.035em] lg:text-[52px]">
                    {block.title}
                  </h3>
                  <p className="mt-4 max-w-[560px] text-lg leading-snug text-ink/70 lg:mt-5 lg:text-[22px]">
                    {block.body}
                  </p>
                  {block.stat ? (
                    <div className="mt-6">
                      <Fit
                        value={block.stat.value}
                        max={64}
                        maxMobile={40}
                        numClassName="font-extrabold tracking-[-0.045em] text-blue"
                      />
                      <span className="mt-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
                        {block.stat.label}
                      </span>
                    </div>
                  ) : null}
                </div>
                {block.shot ? <Shot {...block.shot} /> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {after}

      {work.stack.length ? (
        <section className="border-t border-ink">
          <div className={`${WRAP} py-12 lg:py-16`}>
            <Label>Stack</Label>
            <ul className="mt-6 flex flex-wrap gap-2.5 font-mono text-[13px] font-medium lg:text-sm">
              {work.stack.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex min-h-10 items-center gap-2 border border-ink bg-paper px-3"
                >
                  {item.icon ? (
                    <BrandIcon name={item.icon} colored className="text-base" />
                  ) : null}
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav aria-label="More work" className="border-t border-ink">
        <div
          className={`${WRAP} grid gap-[18px] py-12 sm:grid-cols-2 lg:py-16`}
        >
          {[
            { work: prev, label: "← Previous" },
            { work: next, label: "Next →" },
          ].map(({ work: other, label }) => (
            <Link
              key={label}
              href={workHref(other.slug)}
              className="work-nav card flex min-h-24 flex-col justify-between gap-3 p-5 lg:p-[26px]"
            >
              <span className="font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase">
                {label}
              </span>
              <b className="text-[28px] leading-none font-extrabold tracking-[-0.035em] lg:text-[40px]">
                {other.name}
              </b>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  )
}
