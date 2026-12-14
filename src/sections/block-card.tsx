import { Fragment } from "react"
import Image from "next/image"

import { Fit } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { Frame } from "@/src/components/media"
import type { BlockCard as Card } from "@/src/config/work"
import { cn, withBasePath } from "@/src/lib/utils"

const Lines = ({ widths }: { widths: string[] }) => (
  <span aria-hidden className="mt-3 grid gap-2">
    {widths.map((w, i) => (
      <i key={i} className="sk" style={{ width: w }} />
    ))}
  </span>
)

const body = (card: Card) => {
  switch (card.kind) {
    case "flow":
      return (
        <>
          <ol className="flex flex-col gap-2 @[440px]:flex-row @[440px]:items-stretch">
            {card.steps.map((step, i) => (
              <Fragment key={step.title}>
                {i ? (
                  <li
                    aria-hidden
                    className="grid place-items-center font-mono text-sm text-blue"
                  >
                    <span className="@[440px]:hidden">↓</span>
                    <span className="hidden @[440px]:inline">→</span>
                  </li>
                ) : null}
                <li
                  className={cn(
                    "min-w-0 flex-1 border px-3 py-2.5",
                    i === card.steps.length - 1
                      ? "border-blue bg-tint"
                      : "border-ink"
                  )}
                >
                  <span className="font-mono text-[11px] font-medium text-blue">
                    0{i + 1}
                  </span>
                  <b className="mt-1 block text-lg leading-tight font-bold tracking-[-0.02em]">
                    {step.title}
                  </b>
                  {step.note ? (
                    <span className="mt-1 block font-mono text-[11px] leading-snug text-ink/70">
                      {step.note}
                    </span>
                  ) : null}
                </li>
              </Fragment>
            ))}
          </ol>
          {card.foot ? (
            <p className="mt-3 font-mono text-[11px] font-medium text-ink/70">
              {card.foot}
            </p>
          ) : null}
        </>
      )
    case "list":
      return (
        <div className="flex items-stretch gap-4">
          {card.image ? (
            <span className="relative block aspect-[9/16] w-[30%] max-w-[150px] shrink-0 self-center overflow-hidden border border-ink">
              <Image
                src={withBasePath(card.image.src)}
                alt={card.image.alt}
                fill
                sizes="150px"
                className="object-cover"
              />
            </span>
          ) : null}
          <ul className="flex min-w-0 flex-1 flex-col justify-center">
            {card.rows.map((row) => (
              <li
                key={row.title}
                className="flex items-start gap-3 border-t border-grid py-2.5 first:border-t-0"
              >
                <span
                  aria-hidden
                  className="mt-0.5 grid size-5 shrink-0 place-items-center border border-blue font-mono text-[11px] text-blue"
                >
                  {row.icon ? <BrandIcon name={row.icon} colored /> : "✓"}
                </span>
                <span className="min-w-0">
                  <b className="block text-base leading-tight font-semibold tracking-[-0.01em] lg:text-lg">
                    {row.title}
                  </b>
                  {row.note ? (
                    <span className="mt-1 block font-mono text-[11px] leading-snug text-ink/70">
                      {row.note}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )
    case "panes":
      return (
        <ul className="grid gap-2 @[440px]:auto-cols-fr @[440px]:grid-flow-col">
          {card.panes.map((pane, i) => (
            <li
              key={pane.title}
              className={cn(
                "min-w-0 border px-3 py-3",
                pane.on ? "border-blue bg-tint" : "border-ink"
              )}
            >
              <b className="block font-mono text-[11px] font-medium tracking-[0.06em] text-blue uppercase">
                {pane.title}
              </b>
              <Lines
                widths={i % 2 ? ["70%", "100%", "55%"] : ["100%", "80%", "60%"]}
              />
            </li>
          ))}
        </ul>
      )
    case "bars":
      return (
        <>
          <ul className="grid gap-4">
            {card.bars.map((bar) => (
              <li key={bar.label}>
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink/70 uppercase">
                    {bar.label}
                  </span>
                  <b className="text-lg leading-none font-bold tracking-[-0.02em] lg:text-xl">
                    {bar.value}
                  </b>
                </span>
                <span aria-hidden className="mt-2 block h-4 border border-blue">
                  <i
                    className="block h-full bg-blue"
                    style={{ width: `${bar.share}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
          {card.foot ? (
            <p className="mt-4 font-mono text-[11px] font-medium text-blue">
              {card.foot}
            </p>
          ) : null}
        </>
      )
    case "stats":
      return (
        <dl className="grid grid-cols-2 gap-2">
          {card.stats.map((stat) => (
            <div key={stat.label} className="min-w-0 border border-ink p-3">
              <dd>
                <Fit
                  value={stat.value}
                  max={40}
                  maxMobile={28}
                  group={`card-${card.caption}`}
                  numClassName="font-extrabold tracking-[-0.04em] text-blue"
                />
              </dd>
              <dt className="mt-2 font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      )
    case "contacts":
      return (
        <>
          <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <b className="font-mono text-[11px] font-medium tracking-[0.06em] text-blue uppercase">
              {card.title}
            </b>
            <span className="flex items-baseline gap-2">
              <b className="text-2xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-blue lg:text-[32px]">
                {card.stat.value}
              </b>
              <span className="font-mono text-[11px] text-ink/70">
                {card.stat.label}
              </span>
            </span>
          </span>
          <ul aria-hidden className="mt-3">
            {["62%", "48%", "70%", "54%"].map((w) => (
              <li
                key={w}
                className="flex items-center gap-3 border-t border-grid py-2.5"
              >
                <i className="size-6 shrink-0 rounded-full border border-ink bg-grid" />
                <i className="sk" style={{ width: w }} />
                <i className="ml-auto h-4 w-10 shrink-0 border border-blue" />
              </li>
            ))}
          </ul>
        </>
      )
  }
}

/**
 * A block's picture when there is no screenshot: a small UI card rebuilt in
 * the Blueprint look, in the same frame a screenshot gets.
 */
export const BlockCard = ({
  card,
  className,
}: {
  card: Card
  className?: string
}) => (
  <Frame caption={card.caption} source="rebuilt" free className={className}>
    <div className="@container px-4 py-5 lg:px-6 lg:py-7">{body(card)}</div>
  </Frame>
)
