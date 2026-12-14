import { Fit } from "@/src/components/fit"
import {
  Reveal,
  RevealGroup,
  RevealWords,
} from "@/src/components/motion/reveal"
import { cn } from "@/src/lib/utils"

export { Fit }

/** Small drawing annotation in the corner of a section, for example FIG. 02. */
export const Fig = ({ label }: { label: string }) => (
  <span
    aria-hidden
    className="pointer-events-none absolute right-5 bottom-4 font-mono text-[10px] font-medium tracking-[0.1em] text-ink/70 lg:right-16"
  >
    FIG. {label}
  </span>
)

/** The one header every top-level section uses: mono index, name, optional italic subtitle. */
export const SectionHeader = ({
  index,
  title,
  subtitle,
  children,
}: {
  index: string
  title: string
  subtitle?: string
  children?: React.ReactNode
}) => (
  <RevealGroup
    as="header"
    className="flex flex-wrap items-baseline gap-x-6 gap-y-1.5"
  >
    <Reveal
      as="span"
      className="self-center bg-blue px-[9px] py-[5px] font-mono text-[15px] font-medium tracking-[0.06em] text-paper"
    >
      {index}
    </Reveal>
    <RevealWords
      as="h2"
      text={title}
      className="text-[52px] leading-[0.92] font-extrabold tracking-[-0.045em] lg:text-[88px]"
    />
    {subtitle ? (
      <Reveal
        as="p"
        blur
        className="basis-full font-serif text-2xl leading-tight text-ink/70 italic sm:basis-auto lg:text-[38px]"
      >
        {subtitle}
      </Reveal>
    ) : null}
    {children}
  </RevealGroup>
)

/** Dimension line with end ticks, arrows and an optional label. */
export const Dimension = ({
  label,
  className,
}: {
  label?: string
  className?: string
}) => (
  <div className={cn("dim", className)} data-dim>
    <i />
    <i />
    {label ? <span>{label}</span> : null}
  </div>
)

/** Section title: big grotesk plus one italic serif line. */
export const SectionTitle = ({
  title,
  children,
  stacked = false,
  className,
}: {
  title: string
  children?: React.ReactNode
  stacked?: boolean
  className?: string
}) => (
  <RevealGroup
    className={cn(
      "flex flex-col gap-x-7 gap-y-1",
      !stacked && "lg:flex-row lg:items-baseline",
      className
    )}
  >
    <RevealWords
      as="h2"
      text={title}
      className="text-[13.5vw] leading-[0.9] font-extrabold tracking-[-0.045em] sm:text-7xl lg:text-[92px]"
    />
    {children ? (
      <Reveal
        as="p"
        blur
        className="font-serif text-2xl leading-tight text-ink/70 italic sm:text-3xl lg:text-[40px]"
      >
        {children}
      </Reveal>
    ) : null}
  </RevealGroup>
)

/** Roles pill. Hero and contact only. */
export const RolesPill = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 rounded-full border border-blue bg-paper px-3.5 py-2 font-mono text-[11px] font-medium text-blue sm:text-[13px]",
      className
    )}
  >
    <i className="size-[7px] bg-blue" />
    {children}
  </span>
)

/** A number plus a short label. */
export const StatBlock = ({
  value,
  label,
  group,
  max = 46,
  maxMobile = 30,
  className,
  numClassName,
}: {
  value: string
  label: string
  /** Stats in one row share a size. */
  group?: string
  max?: number
  maxMobile?: number
  className?: string
  numClassName?: string
}) => (
  <div className={cn("min-w-0", className)}>
    <Fit
      value={value}
      max={max}
      maxMobile={maxMobile}
      group={group}
      numClassName={cn("font-bold tracking-[-0.03em]", numClassName)}
    />
    <span className="mt-2 block font-mono text-[11px] text-ink/70 sm:text-[13px]">
      {label}
    </span>
  </div>
)
