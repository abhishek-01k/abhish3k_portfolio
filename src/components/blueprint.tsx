import { cn } from "@/src/lib/utils"

/** Small drawing annotation in the corner of a section: FIG. 0N. */
export const Fig = ({ n }: { n: number }) => (
  <span
    aria-hidden
    className="pointer-events-none absolute right-5 bottom-4 font-mono text-[10px] font-medium tracking-[0.1em] text-ink/70 lg:right-16"
  >
    FIG. {String(n).padStart(2, "0")}
  </span>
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

/** A number plus a short label. */
export const StatBlock = ({
  value,
  label,
  className,
}: {
  value: string
  label: string
  className?: string
}) => (
  <div className={className}>
    <b className="block text-3xl leading-none font-bold tracking-[-0.03em] sm:text-[46px]">
      {value}
    </b>
    <span className="mt-2 block font-mono text-[11px] text-ink/70 sm:text-[13px]">
      {label}
    </span>
  </div>
)
