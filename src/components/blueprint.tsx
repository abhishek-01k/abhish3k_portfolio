import { cn } from "@/src/lib/utils"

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
  <header className="flex flex-wrap items-baseline gap-x-6 gap-y-1.5">
    <span className="self-center bg-blue px-[9px] py-[5px] font-mono text-[15px] font-medium tracking-[0.06em] text-paper">
      {index}
    </span>
    <h2 className="text-[52px] leading-[0.92] font-extrabold tracking-[-0.045em] lg:text-[88px]">
      {title}
    </h2>
    {subtitle ? (
      <p className="basis-full font-serif text-2xl leading-tight text-ink/70 italic sm:basis-auto lg:text-[38px]">
        {subtitle}
      </p>
    ) : null}
    {children}
  </header>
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
  <div
    className={cn(
      "flex flex-col gap-x-7 gap-y-1",
      !stacked && "lg:flex-row lg:items-baseline",
      className
    )}
  >
    <h2 className="text-[13.5vw] leading-[0.9] font-extrabold tracking-[-0.045em] sm:text-7xl lg:text-[92px]">
      {title}
    </h2>
    {children ? (
      <p className="font-serif text-2xl leading-tight text-ink/70 italic sm:text-3xl lg:text-[40px]">
        {children}
      </p>
    ) : null}
  </div>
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

/** Average glyph width of the display face, in em. Slightly generous so text never touches the edge. */
const GLYPH = 0.78

/**
 * Big text that always fits its box. The wrapper is a size container and the
 * text is sized in container units from its character count, capped at `max`,
 * so it shrinks with the box and a number never wraps or spills.
 * Pass `chars` to give a group of siblings one shared size.
 * With `wrap`, words may break onto lines and the longest word sets the size.
 */
export const Fit = ({
  value,
  max,
  min = 16,
  chars,
  cap,
  wrap = false,
  className,
  numClassName,
}: {
  value: string
  max: number
  min?: number
  chars?: number
  /** Extra upper bound, for example "30svh". */
  cap?: string
  wrap?: boolean
  className?: string
  numClassName?: string
}) => {
  const longest =
    chars ??
    (wrap
      ? Math.max(...value.split(" ").map((word) => word.length))
      : value.length)
  const fit = `${Math.floor(1000 / (longest * GLYPH)) / 10}cqi`
  return (
    <span className={cn("fit-box", className)}>
      <b
        className={cn("fit", wrap && "fit-wrap", numClassName)}
        style={
          {
            "--fit": cap ? `min(${fit}, ${cap})` : fit,
            "--fit-min": `${min}px`,
            "--fit-max": `${max}px`,
          } as React.CSSProperties
        }
      >
        {value}
      </b>
    </span>
  )
}

/** A number plus a short label. */
export const StatBlock = ({
  value,
  label,
  chars,
  max = 46,
  className,
  numClassName,
}: {
  value: string
  label: string
  chars?: number
  max?: number
  className?: string
  numClassName?: string
}) => (
  <div className={cn("min-w-0", className)}>
    <Fit
      value={value}
      max={max}
      chars={chars}
      numClassName={cn("font-bold tracking-[-0.03em]", numClassName)}
    />
    <span className="mt-2 block font-mono text-[11px] text-ink/70 sm:text-[13px]">
      {label}
    </span>
  </div>
)
