import type { ComponentType, ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * One empty state for every list screen: an icon, one short line that says
 * what is empty, an optional hint, and exactly one action. Pass the action
 * as a single <Button> (or a Link styled with buttonVariants) so each empty
 * screen has one clear next step.
 */
function EmptyState({
  icon: Icon,
  title,
  hint,
  action,
  className,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  hint?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center justify-center px-6 py-12 text-center",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon className="size-6" aria-hidden />
      </div>
      <p className="mt-4 text-[15px] font-semibold text-foreground">{title}</p>
      {hint && (
        <p className="mt-1 max-w-xs text-sm leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export { EmptyState }
