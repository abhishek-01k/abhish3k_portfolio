import { cn } from "@/src/lib/utils"

const LINES = {
  cap: "M2 9l10-5 10 5-10 5-10-5z M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5 M22 9v6",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2",
  trophy:
    "M8 4h8v5a4 4 0 0 1-8 0V4z M8 6H5v1a3 3 0 0 0 3 3 M16 6h3v1a3 3 0 0 1-3 3 M12 13v4 M8 20h8",
  pin: "M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10z M12 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
} as const

export type LineName = keyof typeof LINES

/** Thin blueprint line icon for the fact cards. */
export const LineIcon = ({
  name,
  className,
}: {
  name: LineName
  className?: string
}) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    className={cn("size-[26px]", className)}
    fill="none"
    stroke="var(--color-blue)"
    strokeWidth="1.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    <path d={LINES[name]} />
  </svg>
)
