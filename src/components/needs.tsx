import { cn } from "@/src/lib/utils"

/**
 * Placeholder for a CONFIRM item or a missing asset.
 * Renders a small dashed box in development and nothing in production.
 */
export const Needs = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  if (process.env.NODE_ENV !== "development") return null
  return (
    <div className={cn("needs", className)}>
      <span>NEEDS: {children}</span>
    </div>
  )
}
