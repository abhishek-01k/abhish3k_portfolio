import { cn } from "@/src/lib/utils"

/** The site mark: the 3 from abhish3k on a tile. Same shapes as src/app/icon.svg. */
export const MARK = {
  tile: "M0 0h32v32H0z",
  three:
    "M8.5 6.5H17a4.75 4.75 0 0 1 0 9.5h-4.5M17 16a4.75 4.75 0 0 1 0 9.5H8.5",
}

/** The mark in the site colours: a paper 3 on a blue tile. 28px unless sized. */
export const Mark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox="0 0 32 32"
    className={cn("size-7 shrink-0", className)}
  >
    <path d={MARK.tile} className="fill-blue" />
    <path d={MARK.three} strokeWidth="4" className="fill-none stroke-paper" />
  </svg>
)
